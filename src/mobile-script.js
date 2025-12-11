// Mobile App JavaScript - FIXED VERSION
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const menuBtn = document.getElementById('menuBtn');
    const closeMenu = document.getElementById('closeMenu');
    const sideMenu = document.getElementById('sideMenu');
    const searchBtn = document.getElementById('searchBtn');
    const closeSearch = document.getElementById('closeSearch');
    const searchOverlay = document.getElementById('searchOverlay');
    const notificationBtn = document.getElementById('notificationBtn');
    const closeNotifications = document.getElementById('closeNotifications');
    const notificationCenter = document.getElementById('notificationCenter');
    const menuItems = document.querySelectorAll('.menu-item');
    const navItems = document.querySelectorAll('.nav-item');
    const classCards = document.querySelectorAll('.class-card');
    const courseCards = document.querySelectorAll('.course-card');
    const actionCards = document.querySelectorAll('.action-card');

    // Menu Toggle
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sideMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeMenu.addEventListener('click', () => {
        sideMenu.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Search Toggle - FIXED
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        const searchInput = document.querySelector('.search-input');
        searchInput.focus();
        document.body.style.overflow = 'hidden';
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Notification Toggle
    notificationBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notificationCenter.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeNotifications.addEventListener('click', () => {
        notificationCenter.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close menus when clicking outside - IMPROVED
    document.addEventListener('click', (e) => {
        // Close side menu
        if (sideMenu.classList.contains('active') && 
            !sideMenu.contains(e.target) && 
            !menuBtn.contains(e.target)) {
            sideMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Close notification center
        if (notificationCenter.classList.contains('active') && 
            !notificationCenter.contains(e.target) && 
            !notificationBtn.contains(e.target)) {
            notificationCenter.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Close search overlay
        if (searchOverlay.classList.contains('active') && 
            !searchOverlay.contains(e.target) && 
            !searchBtn.contains(e.target)) {
            searchOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Stop propagation for overlay elements
    [sideMenu, notificationCenter, searchOverlay].forEach(element => {
        element.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });

    // Menu item selection
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Remove active class from all menu items
            menuItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Close menu
            sideMenu.classList.remove('active');
            document.body.style.overflow = '';
            
            // Get the page name
            const content = this.querySelector('span').textContent;
            
            // Show toast notification
            showToast(`Navigating to ${content}...`);
            
            // Update bottom nav if corresponding item exists
            updateBottomNav(content.toLowerCase());
        });
    });

    // Bottom nav selection
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Remove active class from all nav items
            navItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get the page name
            const page = this.querySelector('span').textContent;
            
            // Show toast notification
            showToast(`Opening ${page} page...`);
            
            // Update side menu if corresponding item exists
            updateSideMenu(page.toLowerCase());
        });
    });

    // Helper function to update bottom nav based on side menu selection
    function updateBottomNav(pageName) {
        const navMap = {
            'home': 'home',
            'my courses': 'courses',
            'schedule': 'schedule',
            'progress': 'more',
            'assignments': 'more',
            'discussions': 'chat',
            'resources': 'more',
            'profile': 'more',
            'settings': 'more'
        };
        
        const targetPage = navMap[pageName.toLowerCase()];
        if (targetPage) {
            navItems.forEach(item => {
                const navPage = item.querySelector('span').textContent.toLowerCase();
                item.classList.toggle('active', navPage === targetPage);
            });
        }
    }

    // Helper function to update side menu based on bottom nav selection
    function updateSideMenu(pageName) {
        const menuMap = {
            'home': 'home',
            'courses': 'my courses',
            'schedule': 'schedule',
            'chat': 'discussions',
            'more': 'settings'
        };
        
        const targetMenu = menuMap[pageName.toLowerCase()];
        if (targetMenu) {
            menuItems.forEach(item => {
                const menuText = item.querySelector('span').textContent.toLowerCase();
                item.classList.toggle('active', menuText === targetMenu);
            });
        }
    }

    // Course card click
    courseCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.stopPropagation();
            const courseName = this.querySelector('h3').textContent;
            showToast(`Opening ${courseName} course...`);
            
            // Add visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // Class card buttons - FIXED
    classCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on the button itself
            if (e.target.classList.contains('join-btn') || e.target.classList.contains('watch-btn')) {
                return;
            }
            
            const className = this.querySelector('h4').textContent;
            showToast(`Viewing ${className} details...`);
            
            // Add visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });

        // Handle button clicks separately
        const joinBtn = card.querySelector('.join-btn');
        const watchBtn = card.querySelector('.watch-btn');
        
        if (joinBtn) {
            joinBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const className = card.querySelector('h4').textContent;
                showToast(`Joining ${className}...`);
                
                // Button feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            });
        }
        
        if (watchBtn) {
            watchBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const className = card.querySelector('h4').textContent;
                showToast(`Opening ${className} recording...`);
                
                // Button feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            });
        }
    });

    // Action cards
    actionCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const action = this.querySelector('span').textContent;
            showToast(`Opening ${action}...`);
        });
    });

    // Search tags
    const searchTags = document.querySelectorAll('.search-tag');
    searchTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const searchTerm = this.textContent;
            const searchInput = document.querySelector('.search-input');
            searchInput.value = searchTerm;
            showToast(`Searching for ${searchTerm}...`);
            
            // Auto-search after selecting tag
            setTimeout(() => {
                if (searchTerm) {
                    searchOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                    searchInput.value = '';
                    
                    // Simulate search results
                    simulateSearch(searchTerm);
                }
            }, 1000);
        });
    });

    // Search functionality - FIXED
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                showToast(`Searching for "${query}"...`);
                
                // Close search overlay after a delay
                setTimeout(() => {
                    searchOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                    this.value = '';
                    
                    // Simulate search results
                    simulateSearch(query);
                }, 1500);
            }
        }
    });

    // Simulate search results
    function simulateSearch(query) {
        console.log(`Searching for: ${query}`);
        // In a real app, you would make an API call here
        // For now, just show a toast with the results count
        setTimeout(() => {
            showToast(`Found 15 courses matching "${query}"`);
        }, 500);
    }

    // Toast notification function - IMPROVED
    function showToast(message) {
        // Remove existing toast
        const existingToast = document.querySelector('.custom-toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create toast container if it doesn't exist
        let toastContainer = document.querySelector('.toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.className = 'toast-container';
            toastContainer.style.cssText = `
                position: fixed;
                bottom: 80px;
                left: 0;
                right: 0;
                display: flex;
                justify-content: center;
                z-index: 2000;
                pointer-events: none;
            `;
            document.body.appendChild(toastContainer);
        }

        // Create toast
        const toast = document.createElement('div');
        toast.className = 'custom-toast';
        toast.innerHTML = `
            <div class="toast-content">
                <i class="bi bi-info-circle"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles
        toast.style.cssText = `
            background: var(--card-bg);
            color: var(--text-primary);
            padding: 12px 20px;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-heavy);
            font-size: 14px;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;
            max-width: 90%;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
            pointer-events: auto;
        `;

        toastContainer.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        }, 10);

        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 300);
        }, 3000);
    }

    // Add pull-to-refresh effect - IMPROVED
    let startY = 0;
    let isRefreshing = false;
    const main = document.querySelector('.app-main');
    const refreshThreshold = 100;

    main.addEventListener('touchstart', (e) => {
        if (main.scrollTop === 0 && !isRefreshing) {
            startY = e.touches[0].clientY;
        }
    });

    main.addEventListener('touchmove', (e) => {
        if (main.scrollTop === 0 && startY && !isRefreshing) {
            const currentY = e.touches[0].clientY;
            const diff = currentY - startY;
            
            if (diff > 0) {
                e.preventDefault();
                const pullDistance = Math.min(diff, refreshThreshold);
                main.style.transform = `translateY(${pullDistance}px)`;
            }
        }
    });

    main.addEventListener('touchend', (e) => {
        if (main.scrollTop === 0 && startY && !isRefreshing) {
            const currentY = e.changedTouches[0].clientY;
            const diff = currentY - startY;
            
            if (diff > refreshThreshold) {
                isRefreshing = true;
                showToast('Refreshing content...');
                
                // Simulate refresh with timeout
                setTimeout(() => {
                    // Reset transform
                    main.style.transform = '';
                    
                    // Show completion message
                    showToast('Content refreshed!');
                    
                    // Reset refreshing state
                    setTimeout(() => {
                        isRefreshing = false;
                    }, 1000);
                }, 1500);
            } else {
                // Return to original position
                main.style.transform = '';
            }
            
            startY = 0;
        }
    });

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .course-card, .class-card, .stat-card {
            animation: fadeIn 0.5s ease;
        }
        
        /* Add smooth transitions for overlays */
        .side-menu, .notification-center, .search-overlay {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
    `;
    document.head.appendChild(style);

    // Initialize with a welcome message
    setTimeout(() => {
        showToast('Welcome to Naresh i Technologies App!');
    }, 1000);

    // Logout button functionality
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            showToast('Logging out...');
            
            // Simulate logout process
            setTimeout(() => {
                // In a real app, this would redirect to login page
                showToast('Successfully logged out!');
                
                // Reset active states
                menuItems.forEach(item => item.classList.remove('active'));
                navItems.forEach(item => item.classList.remove('active'));
                
                // Set home as active
                menuItems[0].classList.add('active');
                navItems[0].classList.add('active');
                
                // Close menu if open
                sideMenu.classList.remove('active');
            }, 1500);
        });
    }
});

// Add service worker for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then(registration => {
            console.log('SW registered: ', registration);
        }).catch(registrationError => {
            console.log('SW registration failed: ', registrationError);
        });
    });
}