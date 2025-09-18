/**
 * Reusable Newsletter Form Component
 * Based on Figma design: https://www.figma.com/design/S9Y7ktprRwFRWD8BM0G6BK/NFT-Marketplace-Template--Community-?node-id=1647-17907&p=f&t=kMCMNzSaegXAmwuL-0
 */

class NewsletterForm {
    constructor(options = {}) {
        this.options = {
            formId: 'newsletterForm',
            messageId: 'formMessage',
            emailId: 'email',
            submitEndpoint: '/api/newsletter/subscribe',
            successMessage: 'Thank you for subscribing! You will receive our weekly digest soon.',
            errorMessage: 'Please enter a valid email address.',
            emptyMessage: 'Please enter your email address.',
            ...options
        };
        
        this.init();
    }

    init() {
        this.form = document.getElementById(this.options.formId);
        this.formMessage = document.getElementById(this.options.messageId);
        this.emailInput = document.getElementById(this.options.emailId);
        
        if (!this.form || !this.formMessage || !this.emailInput) {
            console.error('Newsletter form elements not found');
            return;
        }
        
        this.bindEvents();
    }

    bindEvents() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        this.emailInput.addEventListener('blur', () => this.validateEmail());
        this.emailInput.addEventListener('input', () => this.clearMessage());
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showMessage(message, type) {
        this.formMessage.textContent = message;
        this.formMessage.className = `form-message ${type}`;
        this.formMessage.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            this.formMessage.style.display = 'none';
        }, 5000);
    }

    clearMessage() {
        if (this.formMessage.style.display === 'block') {
            this.formMessage.style.display = 'none';
        }
    }

    validateEmail() {
        const email = this.emailInput.value.trim();
        if (email && !this.isValidEmail(email)) {
            this.showMessage(this.options.errorMessage, 'error');
            return false;
        } else if (email && this.isValidEmail(email)) {
            this.clearMessage();
            return true;
        }
        return false;
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const email = this.emailInput.value.trim();
        
        // Clear previous messages
        this.clearMessage();
        
        // Validate email
        if (!email) {
            this.showMessage(this.options.emptyMessage, 'error');
            this.emailInput.focus();
            return;
        }
        
        if (!this.isValidEmail(email)) {
            this.showMessage(this.options.errorMessage, 'error');
            this.emailInput.focus();
            return;
        }
        
        try {
            // Show loading state
            this.setLoadingState(true);
            
            // Submit form data
            await this.submitForm(email);
            
            // Show success message
            this.showMessage(this.options.successMessage, 'success');
            
            // Reset form
            this.form.reset();
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showMessage('Something went wrong. Please try again.', 'error');
        } finally {
            this.setLoadingState(false);
        }
    }

    setLoadingState(loading) {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = loading;
            submitBtn.textContent = loading ? 'Subscribing...' : 'Subscribe';
        }
    }

    async submitForm(email) {
        // If no endpoint is provided, just log the data
        if (!this.options.submitEndpoint) {
            console.log('Newsletter subscription:', email);
            return Promise.resolve();
        }
        
        // Make API call
        const response = await fetch(this.options.submitEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email })
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        return response.json();
    }
}

// Auto-initialize if DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize main newsletter form
    new NewsletterForm({
        formId: 'newsletterForm',
        messageId: 'formMessage',
        emailId: 'email',
        // Uncomment and set your actual API endpoint
        // submitEndpoint: '/api/newsletter/subscribe'
    });
    
    // Initialize footer newsletter form
    new NewsletterForm({
        formId: 'footerNewsletterForm',
        messageId: 'footerFormMessage',
        emailId: 'footerEmail',
        successMessage: 'Thank you for subscribing!',
        errorMessage: 'Please enter a valid email address.',
        emptyMessage: 'Please enter your email address.',
        // Uncomment and set your actual API endpoint
        // submitEndpoint: '/api/newsletter/subscribe'
    });
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NewsletterForm;
}
