/**
 * Protea Hair Salon - Main JavaScript File
 * Handles navigation, form validation, smooth scrolling, and interactive features
 */

// DOM Elements
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const header = document.getElementById('header');
const scrollTopBtn = document.getElementById('scroll-top');
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

// Navigation functionality
class Navigation {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateActiveLink();
    }

    bindEvents() {
        // Mobile menu toggle
        if (navToggle) {
            navToggle.addEventListener('click', () => this.showMenu());
        }

        if (navClose) {
            navClose.addEventListener('click', () => this.hideMenu());
        }

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                this.hideMenu();
                this.smoothScroll(targetId);
                this.setActiveLink(link);
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                this.hideMenu();
            }
        });

        // Smooth scroll for all internal links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                if (targetId !== '#') {
                    this.smoothScroll(targetId);
                }
            });
        });

        // Update active link on scroll
        window.addEventListener('scroll', () => {
            this.updateActiveLink();
            this.handleHeaderScroll();
            this.handleScrollTop();
        });
    }

    showMenu() {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    }

    hideMenu() {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    }

    smoothScroll(targetId) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    setActiveLink(activeLink) {
        navLinks.forEach(link => link.classList.remove('active-link'));
        activeLink.classList.add('active-link');
    }

    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        const headerHeight = header.offsetHeight;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - headerHeight - 50;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active-link'));
                if (correspondingLink) {
                    correspondingLink.classList.add('active-link');
                }
            }
        });
    }

    handleHeaderScroll() {
        if (window.scrollY > 80) {
            header.classList.add('scroll-header');
        } else {
            header.classList.remove('scroll-header');
        }
    }

    handleScrollTop() {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    }
}

// Form validation and handling
class FormHandler {
    constructor() {
        this.init();
    }

    init() {
        if (contactForm) {
            this.bindEvents();
        }
    }

    bindEvents() {
        contactForm.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        if (!this.validateForm()) {
            return;
        }

        const submitBtn = contactForm.querySelector('.form__button');
        const btnText = submitBtn.querySelector('.button__text');
        const btnIcon = submitBtn.querySelector('.button__icon');
        
        // Show loading state
        this.setLoadingState(submitBtn, btnText, btnIcon, true);
        
        try {
            // Simulate form submission (replace with actual API call)
            await this.submitForm();
            this.showSuccess();
            contactForm.reset();
        } catch (error) {
            this.showError('Failed to send message. Please try again.');
        } finally {
            this.setLoadingState(submitBtn, btnText, btnIcon, false);
        }
    }

    validateForm() {
        const requiredFields = contactForm.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        // Validate email format
        const emailField = contactForm.querySelector('input[type="email"]');
        if (emailField && !this.validateEmail(emailField.value)) {
            this.showFieldError(emailField, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate phone format (optional)
        const phoneField = contactForm.querySelector('input[type="tel"]');
        if (phoneField && phoneField.value && !this.validatePhone(phoneField.value)) {
            this.showFieldError(phoneField, 'Please enter a valid phone number');
            isValid = false;
        }

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        
        if (field.hasAttribute('required') && !value) {
            this.showFieldError(field, `${this.getFieldLabel(field)} is required`);
            return false;
        }

        if (field.type === 'email' && value && !this.validateEmail(value)) {
            this.showFieldError(field, 'Please enter a valid email address');
            return false;
        }

        if (field.type === 'tel' && value && !this.validatePhone(value)) {
            this.showFieldError(field, 'Please enter a valid phone number');
            return false;
        }

        this.clearError(field);
        return true;
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validatePhone(phone) {
        const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    }

    getFieldLabel(field) {
        const label = contactForm.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : field.name;
    }

    showFieldError(field, message) {
        const errorElement = document.getElementById(`${field.id}-error`);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
        field.style.borderColor = 'var(--color-error)';
    }

    clearError(field) {
        const errorElement = document.getElementById(`${field.id}-error`);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
        field.style.borderColor = '';
    }

    showSuccess() {
        formSuccess.classList.add('show');
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 5000);
    }

    showError(message) {
        // Create temporary error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form__error show';
        errorDiv.style.cssText = `
            background-color: var(--color-error);
            color: white;
            padding: var(--spacing-md);
            border-radius: var(--border-radius);
            margin-top: var(--spacing-md);
            text-align: center;
        `;
        errorDiv.textContent = message;
        
        contactForm.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }

    setLoadingState(button, textElement, iconElement, isLoading) {
        if (isLoading) {
            button.disabled = true;
            textElement.textContent = 'Sending...';
            iconElement.className = 'fas fa-spinner fa-spin';
        } else {
            button.disabled = false;
            textElement.textContent = 'Send Message';
            iconElement.className = 'fas fa-paper-plane button__icon';
        }
    }

    async submitForm() {
        // Simulate API call delay
        return new Promise((resolve) => {
            setTimeout(resolve, 2000);
        });
    }
}

// Scroll animations
class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.observeElements();
    }

    observeElements() {
        const animateElements = document.querySelectorAll('.service__card, .value, .team__member, .contact__item');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateElement(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            animateElements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                observer.observe(element);
            });
        }
    }

    animateElement(element) {
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }
}

// Utility functions
class Utils {
    static debounce(func, wait) {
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

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Scroll to top functionality
function initScrollTop() {
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Phone number formatting
function initPhoneFormatting() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{3})(\d{3})/, '($1) $2');
            }
            e.target.value = value;
        });
    }
}

// Keyboard navigation enhancement
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Close mobile menu with Escape key
        if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
            navMenu.classList.remove('show-menu');
            document.body.style.overflow = '';
        }

        // Navigate between form fields with Enter key
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON') {
            const formElements = Array.from(contactForm?.querySelectorAll('input, select, textarea, button') || []);
            const currentIndex = formElements.indexOf(e.target);
            const nextElement = formElements[currentIndex + 1];
            
            if (nextElement) {
                e.preventDefault();
                nextElement.focus();
            }
        }
    });
}

// Performance optimization for scroll events
const optimizedScrollHandler = Utils.throttle(() => {
    if (window.navigation) {
        window.navigation.updateActiveLink();
        window.navigation.handleHeaderScroll();
        window.navigation.handleScrollTop();
    }
}, 16); // ~60fps

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main functionality
    window.navigation = new Navigation();
    window.formHandler = new FormHandler();
    window.scrollAnimations = new ScrollAnimations();
    
    // Initialize additional features
    initScrollTop();
    initPhoneFormatting();
    initKeyboardNavigation();
    
    // Replace default scroll handler with optimized version
    window.removeEventListener('scroll', window.navigation.handleScroll);
    window.addEventListener('scroll', optimizedScrollHandler);
    
    // Add loading class removal after everything is loaded
    document.body.classList.add('loaded');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, pause any animations or heavy operations
        document.body.classList.add('page-hidden');
    } else {
        // Page is visible again
        document.body.classList.remove('page-hidden');
    }
});

// Error handling for uncaught errors
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
    // You could send this to an error tracking service
});

// Service Worker registration for future PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration can be added here in the future
        console.log('Ready for service worker registration');
    });
}

// Export for testing purposes (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Navigation,
        FormHandler,
        ScrollAnimations,
        Utils
    };
}
