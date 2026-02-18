// Ultra-minimal micro-interactions for Kevin Kipkosgei · fullstack portfolio

document.addEventListener('DOMContentLoaded', () => {
    // Update current year in footer
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Get computed styles for current theme
    function getThemeColors() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        return {
            shadowColor: isDark ? '255, 255, 255' : '0, 0, 0',
            opacity: isDark ? '0.15' : '0.08'
        };
    }

    // Helper to update shadow colors based on theme
    function updateShadowForTheme(element, baseOpacity = '0.08') {
        const colors = getThemeColors();
        return `0 0 12px rgba(${colors.shadowColor}, ${baseOpacity})`;
    }

    // 1. CTA button / link enhanced hover (scale + glow)
    const cta = document.querySelector('.featured-cta');
    if (cta) {
        cta.addEventListener('mouseenter', (e) => {
            const colors = getThemeColors();
            cta.style.transform = 'scale(1.02)';
            cta.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1.1)';
            cta.style.textShadow = `0 0 12px rgba(${colors.shadowColor}, 0.08)`;
        });
        cta.addEventListener('mouseleave', (e) => {
            cta.style.transform = 'scale(1)';
            cta.style.textShadow = 'none';
        });
    }

    // 2. index items: smooth scale + background transition + glow
    const indexItems = document.querySelectorAll('.index-item');
    indexItems.forEach(item => {
        item.addEventListener('mouseenter', (e) => {
            const colors = getThemeColors();
            item.style.transition = 'transform 0.2s ease, background 0.15s, box-shadow 0.2s';
            item.style.boxShadow = `0 4px 14px rgba(${colors.shadowColor}, 0.02)`;
        });
        item.addEventListener('mouseleave', (e) => {
            item.style.boxShadow = 'none';
        });
    });

    // 3. footer email hover glow
    const emailLink = document.querySelector('.footer-email');
    if (emailLink) {
        emailLink.addEventListener('mouseenter', () => {
            const colors = getThemeColors();
            emailLink.style.transition = 'opacity 0.2s, text-shadow 0.2s';
            emailLink.style.textShadow = `0 0 12px rgba(${colors.shadowColor}, 0.18)`;
        });
        emailLink.addEventListener('mouseleave', () => {
            emailLink.style.textShadow = 'none';
        });
    }

    // 4. nav items extra glow + scale
    const navItems = document.querySelectorAll('.nav-right .nav-item');
    navItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transition = 'transform 0.15s ease';
            item.style.transform = 'scale(1.02)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
        });
    });

    // 5. dividers subtle glow
    const dividers = document.querySelectorAll('.divider-long, .divider-short');
    dividers.forEach(div => {
        div.addEventListener('mouseenter', () => {
            const colors = getThemeColors();
            div.style.transition = 'opacity 0.3s, box-shadow 0.2s';
            div.style.opacity = '0.4';
            div.style.boxShadow = `0 0 15px rgba(${colors.shadowColor}, 0.05)`;
        });
        div.addEventListener('mouseleave', () => {
            div.style.opacity = '0.2';
            div.style.boxShadow = 'none';
        });
    });

    // 6. work items hover effect
    const workItems = document.querySelectorAll('.work-item');
    workItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const number = item.querySelector('.work-number');
            if (number) {
                number.style.opacity = '0.8';
                number.style.transition = 'opacity 0.2s';
            }
        });
        item.addEventListener('mouseleave', () => {
            const number = item.querySelector('.work-number');
            if (number) {
                number.style.opacity = '0.3';
            }
        });
    });

    // 7. insight items hover
    const insightItems = document.querySelectorAll('.insight-item');
    insightItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transition = 'transform 0.2s ease, opacity 0.2s';
            item.style.transform = 'translateX(8px)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateX(0)';
        });
    });

    // 8. Formspree form handling
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // Disable button and show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="btn-text">sending...</span><span class="btn-arrow">⋯</span>';
            
            try {
                const formData = new FormData(contactForm);
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Success - hide form, show success message
                    contactForm.style.display = 'none';
                    if (formSuccess) {
                        formSuccess.style.display = 'block';
                        
                        // Reset after 5 seconds
                        setTimeout(() => {
                            contactForm.style.display = 'flex';
                            formSuccess.style.display = 'none';
                            contactForm.reset();
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = originalText;
                        }, 5000);
                    }
                } else {
                    // Error handling
                    const data = await response.json();
                    throw new Error(data.error || 'Form submission failed');
                }
            } catch (error) {
                console.error('Form error:', error);
                
                // Show error message
                const errorDiv = document.createElement('div');
                errorDiv.className = 'form-error';
                errorDiv.innerHTML = '<p class="error-message">something went wrong · please try again or email directly</p>';
                
                // Remove any existing error
                const existingError = contactForm.querySelector('.form-error');
                if (existingError) {
                    existingError.remove();
                }
                
                contactForm.appendChild(errorDiv);
                
                // Reset button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Remove error after 5 seconds
                setTimeout(() => {
                    const error = contactForm.querySelector('.form-error');
                    if (error) {
                        error.remove();
                    }
                }, 5000);
            }
        });
    }

    // 9. smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 10. Response items hover effect
    const responseItems = document.querySelectorAll('.response-item');
    responseItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const icon = item.querySelector('.response-icon');
            if (icon) {
                icon.style.transition = 'opacity 0.3s, transform 0.3s';
                icon.style.transform = 'scale(1.1)';
            }
        });
        item.addEventListener('mouseleave', () => {
            const icon = item.querySelector('.response-icon');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });

    console.log('· kevin kipkosgei · fullstack · 2030 · portfolio ready');
});

// Dark Mode Toggle - Separate module for better organization
(function() {
    // Get elements
    const themeToggle = document.getElementById('themeToggle');
    
    // Check if toggle exists
    if (!themeToggle) {
        console.log('Theme toggle not found');
        return;
    }
    
    // Get current theme from localStorage
    function getCurrentTheme() {
        return localStorage.getItem('theme') || 'light';
    }
    
    // Apply theme to document
    function applyTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
        }
        localStorage.setItem('theme', theme);
        
        // Dispatch a custom event for other scripts to react to theme change
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
        
        console.log('Theme applied:', theme);
    }
    
    // Initialize theme
    applyTheme(getCurrentTheme());
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        
        // Button animation
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
    
    // Listen for system preference changes
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    prefersDarkScheme.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            // Only follow system preference if user hasn't manually set a theme
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });
    
    // Log that dark mode is initialized
    console.log('Dark mode initialized');
})();

// Listen for theme changes to update dynamic shadows
window.addEventListener('themeChanged', function(e) {
    // Update any elements that might need dynamic shadow recalculation
    const isDark = e.detail.theme === 'dark';
    const shadowColor = isDark ? '255, 255, 255' : '0, 0, 0';
    
    // Update hover effects that might be currently active
    // This ensures shadows look correct if theme changes while hovering
    document.querySelectorAll('.featured-cta:hover, .index-item:hover, .footer-email:hover').forEach(el => {
        if (el.classList.contains('featured-cta')) {
            el.style.textShadow = `0 0 12px rgba(${shadowColor}, 0.08)`;
        }
        if (el.classList.contains('index-item')) {
            el.style.boxShadow = `0 4px 14px rgba(${shadowColor}, 0.02)`;
        }
        if (el.classList.contains('footer-email')) {
            el.style.textShadow = `0 0 12px rgba(${shadowColor}, 0.18)`;
        }
    });
});