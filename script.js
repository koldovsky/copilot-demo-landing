// JavaScript for ELISA Landing Page Interactions

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeComponents();
    setupEventListeners();
    startAnimations();
});

// Initialize all components
function initializeComponents() {
    setupSmoothScrolling();
    setupMobileMenu();
    setupScrollEffects();
    setupFormHandling();
    setupPerformanceOptimizations();
}

// Smooth Scrolling for Navigation Links
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 70; // Account for fixed header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// Mobile Menu Functionality
function setupMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            toggleMobileMenu();
        });
        
        // Close menu when clicking on a link
        const mobileNavLinks = navMenu.querySelectorAll('.nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                closeMobileMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    
    navMenu.classList.toggle('mobile-menu-open');
    mobileMenuToggle.classList.toggle('active');
}

function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    
    navMenu.classList.remove('mobile-menu-open');
    mobileMenuToggle.classList.remove('active');
}

// Scroll Effects and Animations
function setupScrollEffects() {
    // Header background opacity on scroll
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.feature-card, .step, .testimonial-card, .pricing-card'
    );
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Form Handling and CTA Interactions
function setupFormHandling() {
    // Handle CTA button clicks
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // If it's a demo or trial button, show modal or redirect
            if (href === '#' || href === '') {
                e.preventDefault();
                handleCTAClick(this);
            }
        });
    });
}

function handleCTAClick(button) {
    const buttonText = button.textContent.trim();
    
    if (buttonText.includes('Free Trial') || buttonText.includes('Get Started')) {
        // Track conversion event (placeholder for analytics)
        trackEvent('cta_click', {
            button_text: buttonText,
            location: getButtonLocation(button)
        });
        
        // Show success message or redirect to signup
        showTrialModal();
    } else if (buttonText.includes('Demo')) {
        trackEvent('demo_request', {
            button_text: buttonText,
            location: getButtonLocation(button)
        });
        
        showDemoModal();
    }
}

function getButtonLocation(button) {
    const section = button.closest('section');
    return section ? section.className.split(' ')[0] : 'unknown';
}

// Modal Functions
function showTrialModal() {
    // Create and show trial signup modal
    const modal = createModal({
        title: 'Start Your Free Trial',
        content: `
            <p>Ready to transform how you travel? Get started with ELISA today!</p>
            <form class="trial-form">
                <input type="email" placeholder="Enter your email" required>
                <button type="submit" class="btn btn-primary btn-full">Start Free Trial</button>
            </form>
            <p class="modal-note">No credit card required • Cancel anytime</p>
        `,
        onSubmit: handleTrialSubmit
    });
    
    showModal(modal);
}

function showDemoModal() {
    const modal = createModal({
        title: 'Schedule Your Demo',
        content: `
            <p>See ELISA in action with a personalized demo!</p>
            <form class="demo-form">
                <input type="text" placeholder="Your name" required>
                <input type="email" placeholder="Your email" required>
                <input type="tel" placeholder="Phone number">
                <button type="submit" class="btn btn-primary btn-full">Schedule Demo</button>
            </form>
        `,
        onSubmit: handleDemoSubmit
    });
    
    showModal(modal);
}

function createModal({ title, content, onSubmit }) {
    const modalHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        </div>
    `;
    
    const modalElement = document.createElement('div');
    modalElement.innerHTML = modalHTML;
    modalElement.className = 'modal';
    
    // Add event listeners
    const closeBtn = modalElement.querySelector('.modal-close');
    const overlay = modalElement.querySelector('.modal-overlay');
    const form = modalElement.querySelector('form');
    
    closeBtn.addEventListener('click', () => hideModal(modalElement));
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) hideModal(modalElement);
    });
    
    if (form && onSubmit) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            onSubmit(form, modalElement);
        });
    }
    
    return modalElement;
}

function showModal(modal) {
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Animate in
    setTimeout(() => {
        modal.classList.add('modal-open');
    }, 10);
}

function hideModal(modal) {
    modal.classList.remove('modal-open');
    document.body.style.overflow = '';
    
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

function handleTrialSubmit(form, modal) {
    const email = form.querySelector('input[type="email"]').value;
    
    // Validate email
    if (!isValidEmail(email)) {
        showFormError(form, 'Please enter a valid email address');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Starting Trial...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        trackEvent('trial_signup', { email: email });
        
        // Show success message
        form.innerHTML = `
            <div class="success-message">
                <div class="checkmark">✓</div>
                <h4>Welcome to ELISA!</h4>
                <p>Check your email for login instructions and start planning your first trip!</p>
            </div>
        `;
        
        // Auto-close modal after delay
        setTimeout(() => {
            hideModal(modal);
        }, 3000);
    }, 2000);
}

function handleDemoSubmit(form, modal) {
    const formData = new FormData(form);
    const name = formData.get('name') || form.querySelector('input[type="text"]').value;
    const email = formData.get('email') || form.querySelector('input[type="email"]').value;
    
    if (!name || !isValidEmail(email)) {
        showFormError(form, 'Please fill in all required fields');
        return;
    }
    
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Scheduling...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        trackEvent('demo_request', { name: name, email: email });
        
        form.innerHTML = `
            <div class="success-message">
                <div class="checkmark">✓</div>
                <h4>Demo Scheduled!</h4>
                <p>We'll contact you within 24 hours to set up your personalized demo.</p>
            </div>
        `;
        
        setTimeout(() => {
            hideModal(modal);
        }, 3000);
    }, 2000);
}

function showFormError(form, message) {
    let errorDiv = form.querySelector('.form-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        form.insertBefore(errorDiv, form.firstChild);
    }
    errorDiv.textContent = message;
    
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.parentNode.removeChild(errorDiv);
        }
    }, 5000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Performance Optimizations
function setupPerformanceOptimizations() {
    // Lazy load images when they're implemented
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Preload critical resources
    preloadCriticalResources();
}

function preloadCriticalResources() {
    // Preload fonts if not using Google Fonts
    const fontPreloads = [
        // Add font preloads here if using custom fonts
    ];
    
    fontPreloads.forEach(font => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = font;
        link.as = 'font';
        link.type = 'font/woff2';
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
    });
}

// Animation Functions
function startAnimations() {
    // Add entrance animations to elements
    const animatedElements = document.querySelectorAll(
        '.hero-content, .hero-visual, .section-header'
    );
    
    animatedElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('fade-in-up');
    });
}

// Event Listeners Setup
function setupEventListeners() {
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.querySelector('.modal');
            if (modal) {
                hideModal(modal);
            }
            closeMobileMenu();
        }
    });
    
    // Window resize handler
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Handle responsive adjustments
            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
        }, 250);
    });
}

// Analytics and Tracking (placeholder functions)
function trackEvent(eventName, properties = {}) {
    // Placeholder for analytics tracking
    console.log('Track Event:', eventName, properties);
    
    // Example integration with Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
    
    // Example integration with other analytics
    if (typeof analytics !== 'undefined') {
        analytics.track(eventName, properties);
    }
}

// Utility Functions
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

function throttle(func, limit) {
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

// Add custom CSS for modal and animations
const additionalStyles = `
    .modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }
    
    .modal.modal-open {
        opacity: 1;
        visibility: visible;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
    }
    
    .modal-content {
        background: white;
        border-radius: 1rem;
        max-width: 500px;
        width: 100%;
        max-height: 90vh;
        overflow: auto;
        transform: translateY(50px);
        transition: transform 0.3s ease;
    }
    
    .modal.modal-open .modal-content {
        transform: translateY(0);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.5rem 1.5rem 1rem;
        border-bottom: 1px solid #e5e7eb;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #6b7280;
    }
    
    .modal-body {
        padding: 1.5rem;
    }
    
    .trial-form, .demo-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .trial-form input, .demo-form input {
        padding: 0.75rem;
        border: 1px solid #d1d5db;
        border-radius: 0.5rem;
        font-size: 1rem;
    }
    
    .modal-note {
        font-size: 0.875rem;
        color: #6b7280;
        text-align: center;
        margin-top: 1rem;
    }
    
    .success-message {
        text-align: center;
        padding: 2rem 0;
    }
    
    .success-message .checkmark {
        width: 4rem;
        height: 4rem;
        background: #059669;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        margin: 0 auto 1rem;
    }
    
    .form-error {
        background: #fef2f2;
        color: #dc2626;
        padding: 0.75rem;
        border-radius: 0.5rem;
        font-size: 0.875rem;
        border: 1px solid #fecaca;
    }
    
    .fade-in-up {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .header.scrolled {
        background: rgba(255, 255, 255, 0.98);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu.mobile-menu-open {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 1rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border-top: 1px solid #e5e7eb;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);