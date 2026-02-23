/**
 * DocSign - Animations
 * Initializes AOS (Animate On Scroll) and custom animations
 */

// ============================================
// Initialize AOS
// ============================================
function initAOS() {
    // Check if AOS is loaded
    if (typeof AOS === 'undefined') {
        console.warn('AOS library not loaded. Animations will be disabled.');
        return;
    }

    AOS.init({
        // Global settings
        duration: 1000,
        easing: 'ease-out-quart',
        once: true,
        offset: 50,
        delay: 0,

        // Mobile settings
        disable: function () {
            // Disable on mobile if user prefers reduced motion
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            return prefersReducedMotion;
        },

        // Advanced settings
        anchorPlacement: 'top-bottom',
    });
}

// ============================================
// Custom Scroll Animations
// ============================================
function initCustomScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                // Add stagger effect to children if they have the class
                const staggerChildren = entry.target.querySelectorAll('.stagger-item');
                staggerChildren.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('is-visible');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe elements with custom animation classes
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // Custom Observer for How It Works Section
    const processSection = document.querySelector('#how-it-works');
    if (processSection) {
        const processObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateProcessFlow();
                    processObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        processObserver.observe(processSection);
    }
}

function animateProcessFlow() {
    const line = document.querySelector('.process-line-overlay');
    const steps = document.querySelectorAll('.how-it-works-step');

    if (line) {
        line.style.width = '100%';
    }

    steps.forEach((step, index) => {
        setTimeout(() => {
            step.classList.add('animated');
        }, 400 + (index * 400)); // Stagger reveal
    });
}

// ============================================
// Number Counter Animation
// ============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };

    updateCounter();
}

// ============================================
// Parallax Effect (Optional)
// ============================================
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');

    if (parallaxElements.length === 0) return;

    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    window.addEventListener('scroll', throttle(() => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach(element => {
            const speed = element.getAttribute('data-speed') || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }, 10));
}

// ============================================
// Hover Tilt Effect for Cards
// ============================================
function initCardTilt() {
    const cards = document.querySelectorAll('.card-tilt');

    cards.forEach(card => {
        card.addEventListener('mousemove', handleTilt);
        card.addEventListener('mouseleave', resetTilt);
    });
}

function handleTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
}

function resetTilt(e) {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
}

// ============================================
// Throttle Utility
// ============================================
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// Initialize All Animations
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for AOS library to load
    setTimeout(() => {
        initAOS();
        initCustomScrollAnimations();
        initCounterAnimation();
        initParallax();
        initCardTilt();
    }, 100);
});

// Refresh AOS on dynamic content load
window.addEventListener('load', () => {
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
});
