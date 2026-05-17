document.addEventListener('DOMContentLoaded', () => {

    const mainView = document.getElementById('main-view');
    const pageTitle = document.getElementById('page-header-title');
    const pageLoader = document.getElementById('page-loader');
    const loaderFilename = document.getElementById('loader-filename');
    const subdomainIndicator = document.getElementById('subdomain-indicator');
    const subdomainName = document.getElementById('subdomain-name');

    // Subdomain configuration mapping
    const subdomainConfig = {
        'home': { file: 'dashboard-summary.html', title: 'Financial Dashboard' },
        'dashboard': { file: 'dashboard-summary.html', title: 'Financial Dashboard' },
        'profile': { file: 'user-profile.html', title: 'User Profile' },
        'payroll': { file: 'payslips-combined.html', title: 'Payroll Records' },
        'payslips': { file: 'payslips-combined.html', title: 'Payroll Records' },
        'payslips-monthly': { file: 'payslips-monthly.html', title: 'Monthly Payslips' },
        'payslips-bonus': { file: 'payslips-bonus.html', title: 'Bonus Records' },
        'payslips-deductions': { file: 'payslips-deductions.html', title: 'Deductions Overview' },
        'tax': { file: 'tax.html', title: 'Tax Management' },
        'tax-current': { file: 'tax-current.html', title: 'Current Year Tax' },
        'tax-previous': { file: 'tax-previous.html', title: 'Previous Year Tax' },
        'tax-ait': { file: 'tax-ait.html', title: 'AIT Declaration' },
        'tax-ack': { file: 'tax-ack.html', title: 'Tax Acknowledgement' },
        'investment': { file: 'investment.html', title: 'Investment Declaration' },
        'retiral': { file: 'retiral.html', title: 'Retiral Benefits' },
        'retiral-pf': { file: 'retiral-pf.html', title: 'Provident Fund' },
        'retiral-gf': { file: 'retiral-gf.html', title: 'Gratuity Fund' },
        'loan': { file: 'loan-current.html', title: 'Current Loan' },
        'loan-current': { file: 'loan-current.html', title: 'Current Loan' },
        'loan-apply': { file: 'loan-apply.html', title: 'Apply for Loan' },
        'loan-topup': { file: 'loan-topup.html', title: 'Loan Top Up' },
        'loan-settlement': { file: 'loan-settlement.html', title: 'Loan Settlement' },
        'offers': { file: 'offers-benefits.html', title: 'Offers & Benefits' },
        'benefits': { file: 'offers-benefits.html', title: 'Offers & Benefits' },
        'salary': { file: 'salaryinsights.html', title: 'Salary Insights' },
        'insights': { file: 'salaryinsights.html', title: 'Salary Insights' },
        'upload': { file: 'upload.html', title: 'Upload Management' },
        'approval': { file: 'approval.html', title: 'Approval Management' }
    };

    // Detect subdomain from hostname
    function detectSubdomain() {
        const hostname = window.location.hostname;
        const parts = hostname.split('.');

        // Check if we have a subdomain (e.g., tax.localhost, payroll.127.0.0.1)
        if (parts.length >= 2) {
            const possibleSubdomain = parts[0];
            // Exclude localhost, www, and IP addresses
            if (possibleSubdomain && 
                possibleSubdomain !== 'www' && 
                possibleSubdomain !== 'localhost' &&
                !/^\d+$/.test(possibleSubdomain.split('-')[0])) {
                return possibleSubdomain;
            }
        }
        return null;
    }

    // Show loading spinner
    function showLoader(filename) {
        if (pageLoader) {
            pageLoader.classList.remove('hidden-loader');
            if (loaderFilename && filename) {
                loaderFilename.textContent = filename;
            }
        }
    }

    // Hide loading spinner
    function hideLoader() {
        if (pageLoader) {
            setTimeout(() => {
                pageLoader.classList.add('hidden-loader');
            }, 400); // Small delay for smooth transition
        }
    }

    // Show skeleton loading placeholders
    function showSkeleton() {
        if (!mainView) return;

        const skeletonHTML = `
            <div class="space-y-8 animate-pulse">
                <!-- Hero skeleton -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div class="lg:col-span-2 h-64 skeleton-loader"></div>
                    <div class="h-64 skeleton-loader"></div>
                </div>
                <!-- Cards skeleton -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="h-40 skeleton-loader"></div>
                    <div class="h-40 skeleton-loader"></div>
                    <div class="h-40 skeleton-loader"></div>
                </div>
                <!-- Table skeleton -->
                <div class="h-80 skeleton-loader"></div>
            </div>
        `;

        mainView.innerHTML = skeletonHTML;
    }

    // Select all navigation links including the user profile link
    function getNavLinks() {
        return document.querySelectorAll('.nav-link, [data-title="User Profile"]');
    }

    // Update active nav state
    function updateActiveNav(url) {
        getNavLinks().forEach(link => {
            link.classList.remove('active');
            const linkUrl = link.getAttribute('href');
            if (linkUrl && url.includes(linkUrl.replace('.html', ''))) {
                link.classList.add('active');
            }
        });
    }

    // Load Page Function with loading states
    async function navigate(url, title, element, pushState = true) {
        if (!url || url === '#') return;

        // Show loader
        showLoader(url);

        // Show skeleton while loading
        showSkeleton();

        // Update active state
        if (element) {
            getNavLinks().forEach(link => link.classList.remove('active'));
            element.classList.add('active');
        }

        // Update page title immediately
        if (pageTitle && title) {
            pageTitle.innerHTML = title.replace(/ & /g, ' <span class="text-indigo-600">&</span> ');
        }

        // Push state for browser history (if not from popstate)
        if (pushState && window.history) {
            const state = { url: url, title: title };
            window.history.pushState(state, title, `?page=${url.replace('.html', '')}`);
        }

        try {
            // Simulate network delay for demo (remove in production)
            await new Promise(resolve => setTimeout(resolve, 600));

            const res = await fetch(url);
            if (!res.ok) throw new Error(`Failed to load: ${res.status}`);
            const data = await res.text();

            // Parse and inject content
            mainView.innerHTML = data;

            // Add page transition animation
            mainView.classList.add('page-transition-enter');
            requestAnimationFrame(() => {
                mainView.classList.add('page-transition-enter-active');
                setTimeout(() => {
                    mainView.classList.remove('page-transition-enter', 'page-transition-enter-active');
                }, 400);
            });

            // Apply user-specific logic for the current view
            updateViewForUser();

            // Re-initialize icons for the new content
            if (window.lucide) {
                window.lucide.createIcons();
            }

            mainView.scrollTop = 0;

            // Hide loader after content is rendered
            hideLoader();

        } catch (error) {
            console.error('Navigation error:', error);
            mainView.innerHTML = `
                <div class="flex flex-col items-center justify-center py-20 animate-in fade-in">
                    <div class="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
                        <i data-lucide="alert-triangle" class="w-10 h-10 text-red-400"></i>
                    </div>
                    <h2 class="text-2xl font-black text-slate-800 mb-2">Failed to Load Page</h2>
                    <p class="text-slate-500 text-sm mb-6">Could not fetch ${url}. The file may not exist.</p>
                    <button onclick="location.reload()" class="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black text-xs hover:bg-indigo-700 transition-all">
                        Retry Loading
                    </button>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();
            hideLoader();
        }
    }

    // Handle browser back/forward buttons
    window.addEventListener('popstate', (event) => {
        if (event.state && event.state.url) {
            navigate(event.state.url, event.state.title, null, false);
        }
    });

    // User Switching Logic
    const users = [
        { name: "Shihal Munim Hasan", id: "989800", initials: "SM", avatar: "https://i.pravatar.cc/300?u=989800" },
        { name: "Monahil Hossain", id: "989801", initials: "MH", avatar: "https://i.pravatar.cc/300?u=989801" },
        { name: "Khalid Mridha", id: "989802", initials: "KM", avatar: "https://i.pravatar.cc/300?u=989802" }
    ];

    let currentUserIndex = 0;

    const sidebarName = document.getElementById('sidebar-user-name');
    const sidebarId = document.getElementById('sidebar-user-id');
    const sidebarInitials = document.getElementById('sidebar-user-initials');
    const userDropdown = document.getElementById('user-switcher-dropdown');
    const userHeader = document.getElementById('user-profile-header');

    function updateViewForUser() {
        const user = users[currentUserIndex];

        // Update Sidebar
        if (sidebarName) sidebarName.innerText = user.name;
        if (sidebarId) sidebarId.innerText = "Telenor ID: " + user.id;
        if (sidebarInitials) {
            sidebarInitials.innerHTML = `<img src="${user.avatar}" class="w-full h-full object-cover rounded-xl" alt="${user.initials}">`;
            sidebarInitials.classList.remove('bg-emerald-500/10', 'text-emerald-400');
        }

        // Update Home Dashboard Elements (if currently on home)
        const homeName = document.getElementById('home-user-name');
        const homeId = document.getElementById('home-user-id');
        const homeAvatar = document.getElementById('home-user-avatar');

        if (homeName) homeName.innerText = user.name;
        if (homeId) homeId.innerText = "ID: " + user.id;
        if (homeAvatar) {
            homeAvatar.innerHTML = `<img src="${user.avatar}" class="w-full h-full object-cover rounded-[2rem]" alt="${user.initials}">`;
            homeAvatar.classList.remove('bg-indigo-600');
        }

        // Update Profile Page Elements
        const profileName = document.getElementById('profile-user-name');
        const profileId = document.getElementById('profile-user-id');
        const profileAvatar = document.getElementById('avatar-preview');
        if (profileName) profileName.innerText = user.name;
        if (profileId) profileId.innerText = user.id;
        if (profileAvatar) profileAvatar.src = user.avatar;

        // Special Logic: Approvals visibility (Only for Khalid Mridha)
        const approvalsCard = document.getElementById('approvals-card');
        const approvalsLink = document.getElementById('nav-link-approval');
        const isKhalid = user.name === "Khalid Mridha";

        if (approvalsCard) {
            isKhalid ? approvalsCard.classList.remove('hidden') : approvalsCard.classList.add('hidden');
        }
        if (approvalsLink) {
            isKhalid ? approvalsLink.classList.remove('hidden') : approvalsLink.classList.add('hidden');
        }

        // Special Logic: Uploads link visibility (Only for Monahil Hossain)
        const uploadLink = document.getElementById('nav-link-upload');
        if (uploadLink) {
            if (user.name === "Monahil Hossain") {
                uploadLink.classList.remove('hidden');
            } else {
                uploadLink.classList.add('hidden');
            }
        }
    }

    window.switchUser = function(index) {
        currentUserIndex = index;
        updateViewForUser();

        // Hide dropdown after selection
        if (userDropdown) userDropdown.classList.add('hidden');

        console.log("Switched to user:", users[index].name);

        // Show toast notification
        showToast(`Switched to ${users[index].name}`, 'User profile updated');
    };

    // Toast notification system
    function showToast(title, message, type = 'success') {
        const toast = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-emerald-500' : type === 'error' ? 'bg-red-500' : 'bg-indigo-600';
        const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-triangle' : 'info';

        toast.className = `fixed bottom-6 right-6 z-[100] ${bgColor} p-4 rounded-2xl shadow-2xl text-white flex items-center gap-4 animate-in slide-in-from-right duration-300 max-w-sm`;
        toast.innerHTML = `
            <div class="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <i data-lucide="${icon}" class="w-5 h-5"></i>
            </div>
            <div class="flex-1 min-w-0">
                <p class="text-sm font-black uppercase tracking-tighter">${title}</p>
                <p class="text-[10px] font-bold text-white/80">${message}</p>
            </div>
            <button onclick="this.parentElement.remove()" class="text-white/50 hover:text-white transition-colors">
                <i data-lucide="x" class="w-4 h-4"></i>
            </button>
        `;

        document.body.appendChild(toast);
        if (window.lucide) window.lucide.createIcons();

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Toggle User Switcher Dropdown
    if (userHeader) {
        userHeader.addEventListener('click', (e) => {
            e.stopPropagation();
            if (userDropdown) userDropdown.classList.toggle('hidden');
        });
    }

    // Close dropdown on outside click
    document.addEventListener('click', () => {
        if (userDropdown) userDropdown.classList.add('hidden');
    });

    // Submenu Toggle Logic
    const submenuToggles = document.querySelectorAll('[data-toggle="submenu"]');
    submenuToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const group = toggle.closest('.nav-group');
            const submenu = group.querySelector('.submenu');

            // Close other submenus
            document.querySelectorAll('.submenu').forEach(s => {
                if (s !== submenu) {
                    s.classList.add('hidden');
                    s.previousElementSibling.classList.remove('submenu-open');
                }
            });

            submenu.classList.toggle('hidden');
            toggle.classList.toggle('submenu-open');
        });
    });

    // Global function for payslip download
    window.downloadSlip = function(month) {
        showToast('Download Started', `Payslip for ${month} is being downloaded`, 'info');
        setTimeout(() => {
            alert("Downloading payslip for " + month);
        }, 500);
    };

    // Click Events
    function initNavEvents() {
        getNavLinks().forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                const title = link.getAttribute('data-title') || 'Page';
                navigate(href, title, link);
            });
        });
    }

    initNavEvents();

    // Detect subdomain and auto-navigate
    function handleSubdomain() {
        const subdomain = detectSubdomain();

        if (subdomain && subdomainConfig[subdomain]) {
            const config = subdomainConfig[subdomain];

            // Show subdomain indicator
            if (subdomainIndicator && subdomainName) {
                subdomainName.textContent = `${subdomain}.localhost`;
                subdomainIndicator.classList.remove('hidden');
            }

            // Auto-navigate to the subdomain's page
            console.log(`Subdomain detected: ${subdomain} -> ${config.file}`);
            navigate(config.file, config.title, null, false);

            // Update page title
            if (pageTitle) {
                pageTitle.innerHTML = config.title.replace(/ & /g, ' <span class="text-indigo-600">&</span> ');
            }

            // Update active nav
            updateActiveNav(config.file);

            return true;
        }

        return false;
    }

    // Check URL params for direct page loading
    function handleUrlParams() {
        const params = new URLSearchParams(window.location.search);
        const page = params.get('page');

        if (page) {
            const fileName = page + '.html';
            // Find matching config
            const match = Object.values(subdomainConfig).find(c => c.file === fileName);
            if (match) {
                navigate(fileName, match.title, null, false);
                updateActiveNav(fileName);
                return true;
            }
        }

        return false;
    }

    // Initialize
    const loadedFromSubdomain = handleSubdomain();
    const loadedFromParams = !loadedFromSubdomain && handleUrlParams();

    if (!loadedFromSubdomain && !loadedFromParams) {
        // Default Load
        navigate('dashboard-summary.html', 'Financial Dashboard', document.querySelector('.nav-link.active'), false);
    }

    // Init icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Expose toast for global use
    window.showAppToast = showToast;
});