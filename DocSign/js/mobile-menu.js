/**
 * DocSign - Mobile Menu
 * Handles mobile navigation toggle and interactions
 */

// ============================================
// Mobile Menu Toggle
// ============================================
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');
    const navbarLinks = document.querySelectorAll('.navbar-link');
    const body = document.body;

    if (!menuToggle || !navbarMenu) return;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'mobile-menu-overlay';
    overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background: rgba(0, 0, 0, 0.5);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease-in-out;
    z-index: 999;
  `;
    body.appendChild(overlay);

    // Toggle menu function
    function toggleMenu() {
        const isActive = menuToggle.classList.contains('active');

        if (isActive) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    function openMenu() {
        menuToggle.classList.add('active');
        navbarMenu.classList.add('active');
        overlay.style.opacity = '1';
        overlay.style.visibility = 'visible';
        body.style.overflow = 'hidden';

        // Focus trap
        const firstLink = navbarMenu.querySelector('a');
        if (firstLink) firstLink.focus();
    }

    function closeMenu() {
        menuToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';
        body.style.overflow = '';
    }

    // Event listeners
    menuToggle.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', closeMenu);

    // Close menu when clicking on a link
    navbarLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Close menu on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuToggle.classList.contains('active')) {
            closeMenu();
        }
    });

    // Close menu on window resize (if switching to desktop)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 768 && menuToggle.classList.contains('active')) {
                closeMenu();
            }
        }, 250);
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initMobileMenu);
