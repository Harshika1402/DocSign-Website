/**
 * DocSign - Main JavaScript
 * Handles core functionality and interactions
 */

// ============================================
// Navbar Scroll Behavior
// ============================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');

  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      // Skip if href is just "#"
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
        const targetPosition = target.offsetTop - navbarHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// Active Navigation Link
// ============================================
function initActiveNavLink() {
  const navLinks = document.querySelectorAll('.navbar-link');
  const currentPath = window.location.pathname;

  navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;

    if (linkPath === currentPath ||
      (currentPath === '/' && linkPath.includes('index.html')) ||
      (currentPath.includes('index.html') && linkPath === '/')) {
      link.classList.add('active');
    }
  });
}

// ============================================
// Form Validation (Contact Page)
// ============================================
function initFormValidation() {
  const contactForm = document.getElementById('contact-form');

  if (!contactForm) return;

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form fields
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const company = document.getElementById('company');
    const message = document.getElementById('message');

    // Simple validation
    let isValid = true;

    if (!name.value.trim()) {
      showError(name, 'Name is required');
      isValid = false;
    } else {
      clearError(name);
    }

    if (!email.value.trim() || !isValidEmail(email.value)) {
      showError(email, 'Valid email is required');
      isValid = false;
    } else {
      clearError(email);
    }

    if (!message.value.trim()) {
      showError(message, 'Message is required');
      isValid = false;
    } else {
      clearError(message);
    }

    if (isValid) {
      // Show success message
      showSuccessMessage();
      contactForm.reset();
    }
  });
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showError(input, message) {
  const formGroup = input.parentElement;
  const errorElement = formGroup.querySelector('.error-message') || createErrorElement();

  errorElement.textContent = message;
  input.classList.add('error');

  if (!formGroup.querySelector('.error-message')) {
    formGroup.appendChild(errorElement);
  }
}

function clearError(input) {
  const formGroup = input.parentElement;
  const errorElement = formGroup.querySelector('.error-message');

  input.classList.remove('error');
  if (errorElement) {
    errorElement.remove();
  }
}

function createErrorElement() {
  const errorElement = document.createElement('span');
  errorElement.className = 'error-message';
  errorElement.style.color = 'var(--error)';
  errorElement.style.fontSize = '0.875rem';
  errorElement.style.marginTop = '0.25rem';
  errorElement.style.display = 'block';
  return errorElement;
}

function showSuccessMessage() {
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.innerHTML = `
    <div style="
      background: var(--success);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: var(--radius-lg);
      margin-top: 1rem;
      text-align: center;
      animation: fadeIn 0.3s ease-out;
    ">
      ✓ Thank you! Your message has been sent successfully.
    </div>
  `;

  const form = document.getElementById('contact-form');
  form.appendChild(successDiv);

  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}

// ============================================
// FAQ Accordion (Pricing Page)
// ============================================
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ============================================
// Pricing Toggle (Monthly/Annual)
// ============================================
function initPricingToggle() {
  const toggle = document.getElementById('pricing-toggle');

  if (!toggle) return;

  toggle.addEventListener('change', function () {
    const isAnnual = this.checked;
    const priceElements = document.querySelectorAll('[data-monthly-price]');

    priceElements.forEach(element => {
      const monthlyPrice = element.getAttribute('data-monthly-price');
      const annualPrice = element.getAttribute('data-annual-price');

      element.textContent = isAnnual ? annualPrice : monthlyPrice;
    });

    // Toggle savings badge visibility
    const savingsBadges = document.querySelectorAll('.savings-badge');
    savingsBadges.forEach(badge => {
      badge.style.display = isAnnual ? 'block' : 'none';
    });
  });
}

// ============================================
// Testimonial Carousel (Optional)
// ============================================
function initTestimonialCarousel() {
  const carousel = document.querySelector('.testimonial-carousel');

  if (!carousel) return;

  const items = carousel.querySelectorAll('.testimonial-item');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');

  if (items.length === 0) return;

  let currentIndex = 0;

  function showSlide(index) {
    items.forEach((item, i) => {
      item.style.display = i === index ? 'block' : 'none';
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      showSlide(currentIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % items.length;
      showSlide(currentIndex);
    });
  }

  // Auto-advance every 5 seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % items.length;
    showSlide(currentIndex);
  }, 5000);

  showSlide(currentIndex);
}

// ============================================
// Mouse Parallax Effect
// ============================================
function initParallax() {
  const layers = document.querySelectorAll('.parallax-layer');

  if (layers.length === 0) return;

  window.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 25;
    const y = (window.innerHeight / 2 - e.pageY) / 25;

    layers.forEach(layer => {
      const factor = parseFloat(layer.getAttribute('data-parallax-factor')) || 1;
      layer.style.setProperty('--x', x * factor * 10);
      layer.style.setProperty('--y', y * factor * 10);
    });
  });
}

// ============================================
// Lazy Loading Images
// ============================================
function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

// ============================================
// Initialize All Functions
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSmoothScroll();
  initActiveNavLink();
  initFormValidation();
  initFAQAccordion();
  initPricingToggle();
  initTestimonialCarousel();
  initLazyLoading();
  initParallax();

  console.log('DocSign initialized successfully! 🚀');
});

// ============================================
// Utility Functions
// ============================================

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for scroll events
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
