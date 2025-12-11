// Mobile App JavaScript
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
    menuBtn.addEventListener('click', () => {
        sideMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeMenu.addEventListener('click', () => {
        sideMenu.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Search Toggle
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        document.getElementById('searchInput').focus();
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
    });

    // Notification Toggle
    notificationBtn.addEventListener('click', () => {
        notificationCenter.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeNotifications.addEventListener('click', () => {
        notificationCenter.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close menus when clicking outside
    document.addEventListener('click', (e) => {
        if (!sideMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            sideMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        if (!notificationCenter.contains(e.target) && !notificationBtn.contains(e.target)) {
            notificationCenter.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Menu item selection
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' || e.target.tagName === 'I' || e.target.tagName === 'SPAN') {
                e.preventDefault();
                menuItems.forEach(i => i.classList.remove('active'));
                this.classList.add('active');
                sideMenu.classList.remove('active');
                document.body.style.overflow = '';
                
                // Add loading effect
                const content = this.querySelector('span').textContent;
                showToast(`Navigating to ${content}...`);
            }
        });
    });

    // Bottom nav selection
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const page = this.querySelector('span').textContent;
            showToast(`Opening ${page} page...`);
        });
    });

    // Course card click
    courseCards.forEach(card => {
        card.addEventListener('click', function() {
            const courseName = this.querySelector('h3').textContent;
            showToast(`Opening ${courseName} course...`);
            
            // Add visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // Class card buttons
    classCards.forEach(card => {
        const joinBtn = card.querySelector('.join-btn, .watch-btn');
        if (joinBtn) {
            joinBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const action = this.classList.contains('join-btn') ? 'joining' : 'opening';
                const className = card.querySelector('h4').textContent;
                showToast(`${action} ${className}...`);
                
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
            const action = this.querySelector('span').textContent;
            showToast(`Opening ${action}...`);
        });
    });

    // Search tags
    const searchTags = document.querySelectorAll('.search-tag');
    searchTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const searchTerm = this.textContent;
            document.querySelector('.search-input').value = searchTerm;
            showToast(`Searching for ${searchTerm}...`);
        });
    });

    // Search functionality
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                showToast(`Searching for "${query}"...`);
                searchOverlay.classList.remove('active');
                this.value = '';
            }
        }
    });

    // Toast notification function
    function showToast(message) {
        // Remove existing toast
        const existingToast = document.querySelector('.custom-toast');
        if (existingToast) {
            existingToast.remove();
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
            position: fixed;
            bottom: 80px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--card-bg);
            color: var(--text-primary);
            padding: 12px 24px;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-heavy);
            z-index: 2000;
            font-size: 14px;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;
            opacity: 0;
            animation: slideUp 0.3s ease forwards;
        `;

        // Add keyframe animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateX(-50%) translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(toast);

        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideDown 0.3s ease forwards';
            
            const slideDownStyle = document.createElement('style');
            slideDownStyle.textContent = `
                @keyframes slideDown {
                    from {
                        opacity: 1;
                        transform: translateX(-50%) translateY(0);
                    }
                    to {
                        opacity: 0;
                        transform: translateX(-50%) translateY(20px);
                    }
                }
            `;
            document.head.appendChild(slideDownStyle);

            setTimeout(() => {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 300);
        }, 3000);
    }

    // Add pull-to-refresh effect
    let startY;
    const main = document.querySelector('.app-main');

    main.addEventListener('touchstart', (e) => {
        if (main.scrollTop === 0) {
            startY = e.touches[0].clientY;
        }
    });

    main.addEventListener('touchmove', (e) => {
        if (main.scrollTop === 0 && startY) {
            const currentY = e.touches[0].clientY;
            const diff = currentY - startY;
            
            if (diff > 0) {
                e.preventDefault();
                main.style.transform = `translateY(${diff}px)`;
            }
        }
    });

    main.addEventListener('touchend', (e) => {
        if (main.scrollTop === 0 && startY) {
            const currentY = e.changedTouches[0].clientY;
            const diff = currentY - startY;
            
            if (diff > 100) {
                showToast('Refreshing...');
                setTimeout(() => {
                    // Simulate refresh
                    courseCards.forEach(card => {
                        card.style.animation = 'none';
                        setTimeout(() => {
                            card.style.animation = 'fadeIn 0.5s ease';
                        }, 10);
                    });
                }, 500);
            }
            
            main.style.transform = '';
            startY = null;
        }
    });

    // Add fade-in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0.5; }
            to { opacity: 1; }
        }
        
        .course-card, .class-card, .stat-card {
            animation: fadeIn 0.5s ease;
        }
    `;
    document.head.appendChild(style);

    // Initialize with a welcome message
    setTimeout(() => {
        showToast('Welcome to Naresh i Technologies App!');
    }, 1000);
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