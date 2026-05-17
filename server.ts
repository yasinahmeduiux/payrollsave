import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Subdomain to HTML file mapping
const subdomainMap: Record<string, string> = {
  // Main
  "home": "dashboard-summary.html",
  "dashboard": "dashboard-summary.html",

  // Profile
  "profile": "user-profile.html",

  // Payroll / Payslips
  "payroll": "payslips-combined.html",
  "payslips": "payslips-combined.html",
  "payslips-monthly": "payslips-monthly.html",
  "payslips-bonus": "payslips-bonus.html",
  "payslips-deductions": "payslips-deductions.html",

  // Tax Management
  "tax": "tax.html",
  "tax-current": "tax-current.html",
  "tax-previous": "tax-previous.html",
  "tax-ait": "tax-ait.html",
  "tax-ack": "tax-ack.html",

  // Investment
  "investment": "investment.html",

  // Retiral Benefits
  "retiral": "retiral.html",
  "retiral-pf": "retiral-pf.html",
  "retiral-gf": "retiral-gf.html",

  // Loan
  "loan": "loan-current.html",
  "loan-current": "loan-current.html",
  "loan-apply": "loan-apply.html",
  "loan-topup": "loan-topup.html",
  "loan-settlement": "loan-settlement.html",

  // Offers & Benefits
  "offers": "offers-benefits.html",
  "benefits": "offers-benefits.html",

  // Salary Insights
  "salary": "salaryinsights.html",
  "insights": "salaryinsights.html",

  // Upload
  "upload": "upload.html",

  // Approval
  "approval": "approval.html",
};

// Serve static files from the root directory
app.use(express.static(__dirname));

// Subdomain detection middleware
app.use((req, res, next) => {
  const host = req.headers.host || "";

  // Extract subdomain (e.g., "tax.localhost:3000" -> "tax")
  const parts = host.split(".");

  // Check if we have a subdomain (more than just domain:port)
  let subdomain: string | null = null;

  if (parts.length >= 2) {
    // Handle cases like: tax.localhost:3000, tax.127.0.0.1:3000
    const possibleSubdomain = parts[0];
    // Exclude www and empty
    if (possibleSubdomain && possibleSubdomain !== "www" && possibleSubdomain !== "localhost" && !possibleSubdomain.includes(":")) {
      subdomain = possibleSubdomain;
    }
  }

  // Attach subdomain info to request for later use
  (req as any).subdomain = subdomain;
  next();
});

// Handle subdomain routing
app.get("/", (req, res, next) => {
  const subdomain = (req as any).subdomain;

  if (subdomain && subdomainMap[subdomain]) {
    // Serve the mapped HTML file for this subdomain
    const filePath = path.join(__dirname, subdomainMap[subdomain]);
    res.sendFile(filePath, (err) => {
      if (err) {
        console.error(`Error serving ${subdomain}:`, err);
        next();
      }
    });
  } else {
    // No subdomain or unknown subdomain - serve main app
    next();
  }
});

// Fallback to index.html for SPA-like behavior
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Payroll App Server running on http://localhost:${PORT}`);
  console.log(`📁 Subdomain mappings available:`);
  Object.entries(subdomainMap).forEach(([sub, file]) => {
    console.log(`   http://${sub}.localhost:${PORT} → ${file}`);
  });
  console.log(`\n💡 To test subdomains locally, add to your /etc/hosts:`);
  console.log(`   127.0.0.1 home.localhost tax.localhost payroll.localhost`);
  console.log(`   127.0.0.1 loan.localhost retiral.localhost offers.localhost`);
  console.log(`   127.0.0.1 profile.localhost upload.localhost approval.localhost`);
});
