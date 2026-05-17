# Payroll App - Subdomain Routing Setup

## 🚀 New Features Added

### 1. Loading Preview / Spinner
- **Full-page loader overlay** with animated spinner when navigating between pages
- **Skeleton screens** shown while content is loading (shimmer effect)
- **Smooth fade transitions** between loading and content states
- **File name display** on loader showing which page is being loaded
- **Error state handling** with retry button if page fails to load

### 2. Subdomain-Based Routing
Access any page directly via subdomain:

| Subdomain | Page | URL |
|-----------|------|-----|
| `home.localhost:3000` | Dashboard | http://home.localhost:3000 |
| `profile.localhost:3000` | User Profile | http://profile.localhost:3000 |
| `payroll.localhost:3000` | Payroll Records | http://payroll.localhost:3000 |
| `tax.localhost:3000` | Tax Management | http://tax.localhost:3000 |
| `loan.localhost:3000` | Current Loan | http://loan.localhost:3000 |
| `retiral.localhost:3000` | Retiral Benefits | http://retiral.localhost:3000 |
| `offers.localhost:3000` | Offers & Benefits | http://offers.localhost:3000 |
| `salary.localhost:3000` | Salary Insights | http://salary.localhost:3000 |
| `upload.localhost:3000` | Upload Management | http://upload.localhost:3000 |
| `approval.localhost:3000` | Approval Management | http://approval.localhost:3000 |

### 3. Additional Features
- **Toast notifications** for user actions (switch user, downloads, etc.)
- **Browser history support** (back/forward buttons work)
- **Subdomain badge indicator** showing current subdomain
- **URL parameter routing** (`?page=dashboard-summary`)
- **Active nav highlighting** based on current page

## 📁 Files Modified/Created

| File | Description |
|------|-------------|
| `server.ts` | Express server with subdomain detection and routing |
| `index.html` | Updated with loader overlay and subdomain badge |
| `app-controller.js` | Enhanced with loading states, subdomain detection, toasts |
| `hosts.txt` | Host entries for local subdomain testing |

## 🔧 Setup Instructions

### Step 1: Update Hosts File

**Mac/Linux:**
```bash
sudo nano /etc/hosts
```

**Windows:**
Open `C:\Windows\System32\drivers\etc\hosts` as Administrator

**Add these lines:**
```
127.0.0.1 home.localhost
127.0.0.1 profile.localhost
127.0.0.1 payroll.localhost
127.0.0.1 tax.localhost
127.0.0.1 loan.localhost
127.0.0.1 retiral.localhost
127.0.0.1 offers.localhost
127.0.0.1 salary.localhost
127.0.0.1 upload.localhost
127.0.0.1 approval.localhost
```

### Step 2: Start the Server
```bash
npm install
npm run dev
```

### Step 3: Access via Subdomain
Open browser and go to:
- http://tax.localhost:3000 → Tax Management
- http://loan.localhost:3000 → Loan Dashboard
- http://payroll.localhost:3000 → Payroll Records

## 🎨 Loading States

The app now shows:
1. **Spinner overlay** immediately on navigation
2. **Skeleton placeholders** while fetching content
3. **Smooth content reveal** with fade-in animation
4. **Error fallback** if page fails to load

## 🔄 Navigation

- Sidebar navigation triggers loading states
- Browser back/forward buttons work with history API
- Direct subdomain access loads specific pages
- URL parameters (`?page=`) also supported
