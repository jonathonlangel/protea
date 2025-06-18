// =============== MAIN APPLICATION ===============
class JunkRemovalApp {
    constructor() {
        this.navigation = null;
        this.formHandler = null;
        this.scrollAnimations = null;
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
        } else {
            this.initializeComponents();
        }
    }

    initializeComponents() {
        // Initialize all components
        this.navigation = new Navigation();
        this.formHandler = new FormHandler();
        this.scrollAnimations = new ScrollAnimations();
        
        // Initialize utility functions
        initScrollTop();
        initPhoneFormatting();
        initKeyboardNavigation();
        
        console.log('Junk Removal App initialized');
    }
}

// =============== NAVIGATION CLASS ===============
class Navigation {
    constructor() {
        this.header = document.getElementById('header');
        this.navMenu = document.getElementById('nav-menu');
        this.navToggle = document.getElementById('nav-toggle');
        this.navClose = document.getElementById('nav-close');
        this.navLinks = document.querySelectorAll('.nav__link');
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateActiveLink();
    }

    bindEvents() {
        // Mobile menu toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => this.showMenu());
        }

        if (this.navClose) {
            this.navClose.addEventListener('click', () => this.hideMenu());
        }

        // Close menu when clicking on nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                this.smoothScroll(targetId);
                this.hideMenu();
            });
        });

        // Header scroll effect
        window.addEventListener('scroll', Utils.throttle(() => {
            this.handleHeaderScroll();
            this.updateActiveLink();
        }, 100));

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navMenu.contains(e.target) && !this.navToggle.contains(e.target)) {
                this.hideMenu();
            }
        });
    }

    showMenu() {
        this.navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    }

    hideMenu() {
        this.navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    }

    smoothScroll(targetId) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = this.header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    setActiveLink(activeLink) {
        this.navLinks.forEach(link => {
            link.classList.remove('active-link');
        });
        activeLink.classList.add('active-link');
    }

    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + this.header.offsetHeight + 50;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                if (correspondingLink) {
                    this.setActiveLink(correspondingLink);
                }
            }
        });
    }

    handleHeaderScroll() {
        if (window.scrollY >= 50) {
            this.header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            this.header.style.backdropFilter = 'blur(10px)';
        } else {
            this.header.style.backgroundColor = '#ffffff';
            this.header.style.backdropFilter = 'none';
        }
    }
}

// =============== FORM HANDLER CLASS ===============
class FormHandler {
    constructor() {
        this.quoteForm = document.getElementById('quote-form-element');
        this.contactForm = document.getElementById('contact-form');
        this.estimateDisplay = document.getElementById('estimate-display');
        this.estimatePrice = document.getElementById('estimate-price');
        
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        // Quote form submission
        if (this.quoteForm) {
            this.quoteForm.addEventListener('submit', (e) => this.handleSubmit(e, 'quote'));
            
            // Real-time estimate calculation
            const volumeSelect = document.getElementById('volume');
            if (volumeSelect) {
                volumeSelect.addEventListener('change', () => this.updateEstimate());
            }
        }

        // Contact form submission
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => this.handleSubmit(e, 'contact'));
        }

        // Form validation on input
        const formInputs = document.querySelectorAll('.form__input, .form__select, .form__textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearError(input));
        });
    }

    async handleSubmit(e, formType) {
        e.preventDefault();
        
        const form = e.target;
        const submitButton = form.querySelector('button[type="submit"]');
        const buttonText = submitButton.querySelector('.btn__text');
        const buttonLoading = submitButton.querySelector('.btn__loading');
        
        // Validate form
        if (!this.validateForm(form)) {
            return;
        }
        
        // Set loading state
        this.setLoadingState(submitButton, buttonText, buttonLoading, true);
        
        try {
            // Simulate form submission
            await this.submitForm(form, formType);
            this.showSuccess(formType);
            form.reset();
            
            // Hide estimate if quote form
            if (formType === 'quote' && this.estimateDisplay) {
                this.estimateDisplay.style.display = 'none';
            }
            
        } catch (error) {
            this.showError('There was an error submitting your form. Please try again or call us directly.');
        } finally {
            this.setLoadingState(submitButton, buttonText, buttonLoading, false);
        }
    }

    validateForm(form) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Clear previous errors
        this.clearError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            errorMessage = `${this.getFieldLabel(field)} is required.`;
            isValid = false;
        }
        // Email validation
        else if (field.type === 'email' && value && !this.validateEmail(value)) {
            errorMessage = 'Please enter a valid email address.';
            isValid = false;
        }
        // Phone validation
        else if (field.type === 'tel' && value && !this.validatePhone(value)) {
            errorMessage = 'Please enter a valid phone number.';
            isValid = false;
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    validatePhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '');
        return phoneRegex.test(cleanPhone) && cleanPhone.length >= 10;
    }

    getFieldLabel(field) {
        const label = document.querySelector(`label[for="${field.id}"]`);
        return label ? label.textContent.replace('*', '').trim() : 'This field';
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.form__error');
        if (existingError) {
            existingError.remove();
        }

        // Add new error message
        const errorElement = document.createElement('div');
        errorElement.className = 'form__error';
        errorElement.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        field.parentNode.appendChild(errorElement);
    }

    clearError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.form__error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    showSuccess(formType) {
        const message = formType === 'quote' 
            ? 'Thank you! We\'ve received your quote request and will contact you within 2 hours with your free estimate.'
            : 'Thank you! We\'ve received your message and will get back to you as soon as possible.';
        
        const successElement = document.createElement('div');
        successElement.className = 'form__success';
        successElement.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
        
        const form = formType === 'quote' ? this.quoteForm : this.contactForm;
        form.insertBefore(successElement, form.firstChild);
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successElement.remove();
        }, 5000);
        
        // Scroll to success message
        successElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    showError(message) {
        alert(message); // Simple alert for now, could be improved with a custom modal
    }

    setLoadingState(button, textElement, loadingElement, isLoading) {
        if (isLoading) {
            button.disabled = true;
            button.classList.add('btn--loading');
            if (textElement) textElement.style.display = 'none';
            if (loadingElement) loadingElement.style.display = 'inline-flex';
        } else {
            button.disabled = false;
            button.classList.remove('btn--loading');
            if (textElement) textElement.style.display = 'inline';
            if (loadingElement) loadingElement.style.display = 'none';
        }
    }

    updateEstimate() {
        const volumeSelect = document.getElementById('volume');
        if (!volumeSelect || !this.estimateDisplay || !this.estimatePrice) return;
        
        const volume = volumeSelect.value;
        let priceRange = '';
        
        switch (volume) {
            case 'small':
                priceRange = '$150 - $250';
                break;
            case 'medium':
                priceRange = '$300 - $450';
                break;
            case 'large':
                priceRange = '$500 - $700';
                break;
            case 'multiple':
                priceRange = '$700+';
                break;
            default:
                this.estimateDisplay.style.display = 'none';
                return;
        }
        
        this.estimatePrice.textContent = priceRange;
        this.estimateDisplay.style.display = 'block';
        this.estimateDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    async submitForm(form, formType) {
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log(`${formType} form submitted`, new FormData(form));
                resolve();
            }, 2000);
        });
    }
}

// =============== SCROLL ANIMATIONS CLASS ===============
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.observeElements();
        }
    }

    observeElements() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);

        // Observe elements that should animate
        const animateElements = document.querySelectorAll(`
            .service__card,
            .process__step,
            .pricing__card,
            .testimonial,
            .value,
            .stat,
            .contact__item
        `);

        animateElements.forEach(element => {
            this.observer.observe(element);
        });
    }

    animateElement(element) {
        element.classList.add('fade-in-up');
    }
}

// =============== UTILITY FUNCTIONS ===============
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

// =============== SCROLL TO TOP FUNCTIONALITY ===============
function initScrollTop() {
    const scrollTopButton = document.getElementById('scroll-top');
    
    if (scrollTopButton) {
        // Show/hide scroll top button
        window.addEventListener('scroll', Utils.throttle(() => {
            if (window.scrollY > 300) {
                scrollTopButton.classList.add('show');
            } else {
                scrollTopButton.classList.remove('show');
            }
        }, 100));

        // Scroll to top when clicked
        scrollTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// =============== PHONE NUMBER FORMATTING ===============
function initPhoneFormatting() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    
    phoneInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            let x = e.target.value.replace(/\D/g, '').match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
            e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
        });
    });
}

// =============== KEYBOARD NAVIGATION ===============
function initKeyboardNavigation() {
    // Handle escape key to close mobile menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const navMenu = document.getElementById('nav-menu');
            if (navMenu && navMenu.classList.contains('show-menu')) {
                navMenu.classList.remove('show-menu');
                document.body.style.overflow = '';
            }
        }
    });

    // Improve focus visibility
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
}

// =============== INITIALIZE APPLICATION ===============
const app = new JunkRemovalApp();

// Export for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        JunkRemovalApp,
        Navigation,
        FormHandler,
        ScrollAnimations,
        Utils
    };
}