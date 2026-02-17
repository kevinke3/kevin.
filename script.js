// Ultra-minimal micro-interactions for Kevin Kipkosgei · fullstack portfolio

document.addEventListener('DOMContentLoaded', () => {
    // Update current year in footer
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 1. CTA button / link enhanced hover (scale + glow)
    const cta = document.querySelector('.featured-cta');
    if (cta) {
        cta.addEventListener('mouseenter', (e) => {
            cta.style.transform = 'scale(1.02)';
            cta.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1.1)';
            cta.style.textShadow = '0 0 12px rgba(0,0,0,0.08)';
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
            item.style.transition = 'transform 0.2s ease, background 0.15s, box-shadow 0.2s';
            item.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.02)';
        });
        item.addEventListener('mouseleave', (e) => {
            item.style.boxShadow = 'none';
        });
    });

    // 3. footer email hover glow
    const emailLink = document.querySelector('.footer-email');
    if (emailLink) {
        emailLink.addEventListener('mouseenter', () => {
            emailLink.style.transition = 'opacity 0.2s, text-shadow 0.2s';
            emailLink.style.textShadow = '0 0 12px rgba(0,0,0,0.18)';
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
            div.style.transition = 'opacity 0.3s, box-shadow 0.2s';
            div.style.opacity = '0.4';
            div.style.boxShadow = '0 0 15px rgba(0,0,0,0.05)';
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

    // 8. form submission (prevent default and show success)
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulate form submission
            contactForm.style.display = 'none';
            if (formSuccess) {
                formSuccess.style.display = 'block';
                
                // Reset form after 5 seconds (for demo purposes)
                setTimeout(() => {
                    contactForm.style.display = 'flex';
                    formSuccess.style.display = 'none';
                    contactForm.reset();
                }, 5000);
            }
            
            console.log('Form submitted - Kevin Kipkosgei portfolio');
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

    console.log('· kevin kipkosgei · fullstack · 2030 · portfolio ready');
});