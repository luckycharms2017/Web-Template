// DOM Elements
const clickMeButton = document.getElementById('clickMe');
const messageElement = document.getElementById('message');

// Security Configuration
const SECURITY_CONFIG = {
    maxMessageLength: 100,
    allowedHtmlTags: ['b', 'i', 'em', 'strong', 'br', 'span', 'div', 'p'],
};

/**
 * Sanitize HTML input to prevent XSS attacks
 * @param {string} str - The string to sanitize
 * @returns {string} Sanitized string
 */
function sanitizeInput(str) {
    if (typeof str !== 'string') return '';

    // Create a temporary div element
    const temp = document.createElement('div');
    // Set its text content, which gets automatically escaped
    temp.textContent = str;
    // Return the sanitized HTML
    return temp.innerHTML;
}

/**
 * Validate input length
 * @param {string} input - The input to validate
 * @param {number} maxLength - Maximum allowed length
 * @returns {boolean} True if valid, false otherwise
 */
function isValidLength(input, maxLength) {
    return (
        typeof input === 'string' &&
        input.length <= maxLength &&
        input.length > 0
    );
}

/**
 * Toggle dark mode
 */
function toggleDarkMode() {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    console.log('App initialized');
    
    // Initialize dark mode
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    // Example event listener for the click me button
    clickMeButton?.addEventListener('click', (event) => {
        try {
            const message = 'Button clicked! ';
            if (messageElement) {
                messageElement.textContent = message;
                messageElement.classList.add('animate-bounce');
                setTimeout(() => {
                    messageElement.classList.remove('animate-bounce');
                }, 1000);
            }
        } catch (error) {
            console.error('Error handling click:', error);
        }
    });

    // Initialize service worker in production
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').then(
                (registration) => {
                    console.log('ServiceWorker registration successful');
                },
                (err) => {
                    console.error('ServiceWorker registration failed: ', err);
                }
            );
        });
    }
});

// Export functions for testing
if (import.meta.vitest) {
    const { describe, it, expect } = import.meta.vitest;

    describe('Security Functions', () => {
        it('should sanitize input', () => {
            expect(sanitizeInput('<script>alert(1)</script>')).not.toContain('<script>');
        });

        it('should validate length', () => {
            expect(isValidLength('test', 10)).toBe(true);
            expect(isValidLength('this is too long', 5)).toBe(false);
        });
    });
}

// Add security-related event listeners
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // In production, you might want to log this to a security monitoring service
});
