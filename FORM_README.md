# Newsletter Form Component

A reusable newsletter subscription form component based on the [Figma design](https://www.figma.com/design/S9Y7ktprRwFRWD8BM0G6BK/NFT-Marketplace-Template--Community-?node-id=1647-17907&p=f&t=kMCMNzSaegXAmwuL-0).

## Features

- ✅ **Responsive Design** - Works on desktop and mobile devices
- ✅ **Email Validation** - Real-time email format validation
- ✅ **User Feedback** - Success and error messages
- ✅ **Reusable Component** - Easy to integrate into any project
- ✅ **Modern Styling** - Matches the NFT Marketplace design system
- ✅ **Accessibility** - Proper form labels and keyboard navigation

## Usage

### Basic Implementation

```html
<!-- Include the form component -->
<div class="section section-newsletter">
    <div class="container">
        <div class="newsletter-content">
            <div class="newsletter-info">
                <h2 class="newsletter-title">Join Our Weekly Digest</h2>
                <p class="newsletter-subtitle">Get exclusive promotions & updates straight to your inbox.</p>
            </div>
            
            <form class="newsletter-form" id="newsletterForm">
                <div class="form-group">
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        class="form-input" 
                        placeholder="Enter your email here"
                        required
                    >
                    <button type="submit" class="btn btn-primary newsletter-btn">
                        <span class="btn-icon">
                            <img src="./img/icon_rocket.png" alt="Subscribe">
                        </span>
                        <span class="btn-text">Subscribe</span>
                    </button>
                </div>
                <div class="form-message" id="formMessage"></div>
            </form>
        </div>
    </div>
</div>

<!-- Include the JavaScript -->
<script src="./form-component.js"></script>
```

### Advanced Configuration

```javascript
// Initialize with custom options
const newsletterForm = new NewsletterForm({
    formId: 'newsletterForm',
    messageId: 'formMessage',
    emailId: 'email',
    submitEndpoint: '/api/newsletter/subscribe',
    successMessage: 'Thank you for subscribing!',
    errorMessage: 'Please enter a valid email address.',
    emptyMessage: 'Please enter your email address.'
});
```

## API Integration

To connect with your backend API, update the `submitEndpoint` option:

```javascript
new NewsletterForm({
    submitEndpoint: 'https://your-api.com/newsletter/subscribe'
});
```

The component will send a POST request with the email data:

```json
{
    "email": "user@example.com"
}
```

## Styling

The form uses CSS custom properties for easy theming:

```css
:root {
    --primary-color: #a259ff;
    --white-color: #fff;
    --gray-color-300: #858584;
    --gray-color-400: #2b2b2b;
    --gray-color-500: #3b3b3b;
}
```

## Responsive Breakpoints

- **Desktop**: Full horizontal layout
- **Mobile** (≤768px): Stacked vertical layout

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Figma Design Reference

This component is based on the NFT Marketplace design from Figma:
[View Design](https://www.figma.com/design/S9Y7ktprRwFRWD8BM0G6BK/NFT-Marketplace-Template--Community-?node-id=1647-17907&p=f&t=kMCMNzSaegXAmwuL-0)
