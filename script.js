// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navItems = document.querySelectorAll('.nav-item.has-submenu');

// Toggle mobile menu
mobileMenuToggle.addEventListener('click', function() {
    this.classList.toggle('active');
    mainNav.classList.toggle('active');
    
    // Close all submenus when closing mobile menu
    if (!mainNav.classList.contains('active')) {
        navItems.forEach(item => {
            item.classList.remove('active');
        });
    }
});

// Handle submenu toggle for mobile and desktop
navItems.forEach(item => {
    const link = item.querySelector('a');
    
    // For mobile: toggle submenu on click
    link.addEventListener('click', function(e) {
        if (window.innerWidth <= 992) {
            e.preventDefault();
            
            // Close other submenus
            navItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current submenu
            item.classList.toggle('active');
        }
    });
    
    // For desktop: hover effect (CSS handles this, but we add active class for consistency)
    item.addEventListener('mouseenter', function() {
        if (window.innerWidth > 992) {
            this.classList.add('active');
        }
    });
    
    item.addEventListener('mouseleave', function() {
        if (window.innerWidth > 992) {
            this.classList.remove('active');
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.header') && mainNav.classList.contains('active')) {
        mobileMenuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        navItems.forEach(item => {
            item.classList.remove('active');
        });
    }
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        if (window.innerWidth > 992) {
            // Reset mobile menu state on desktop
            mainNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            navItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    }, 250);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add active state to current page link (simulated)
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-item > a, .submenu a').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
        link.style.fontWeight = 'bold';
        link.style.textDecoration = 'underline';
    }
});

// Accessibility: Close submenu on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (mainNav.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            mainNav.classList.remove('active');
        }
        navItems.forEach(item => {
            item.classList.remove('active');
        });
    }
});

// Add scroll effect to header (optional)
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

console.log('COFARSUR Wireframe - JavaScript loaded successfully');
