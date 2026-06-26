document.addEventListener('DOMContentLoaded', () => {
    // Enable scroll reveal animations
    document.body.classList.add('js-enabled');

    // ==========================================
    // 1. Theme Switcher (Dark/Light Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ==========================================
    // 2. Mobile Navigation Toggle
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const hamburgerSvg = document.getElementById('hamburger-svg');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Dynamic SVG Icon Change (Hamburger <-> Close)
        if (navMenu.classList.contains('active')) {
            hamburgerSvg.innerHTML = `
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            `;
        } else {
            hamburgerSvg.innerHTML = `
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
            `;
        }
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburgerSvg.innerHTML = `
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
            `;
        });
    });

    // ==========================================
    // 3. Typewriter Animation (Hero Section)
    // ==========================================
    const typewriterElement = document.getElementById('typewriter');
    const words = ["Software Development Engineer", "Computer Science Student"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete characters
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Type characters
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Standard typing speed
        }

        // Handle word completions
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length; // Move to next word
            typingSpeed = 500; // Pause before starting new word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typing if typewriter element exists
    if (typewriterElement) {
        setTimeout(typeEffect, 1000);
    }

    // ==========================================
    // 4. Scroll-Spy (Highlight active nav link)
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    function scrollSpy() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            // 110px accounts for header height and offset padding
            const sectionTop = section.offsetTop - 110; 
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingLink.classList.add('active');
                } else {
                    correspondingLink.classList.remove('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', scrollSpy);

    // ==========================================
    // 5. Scroll Reveal Animation
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.02,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 6. Projects Filtering System
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all filters and add to clicked
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'block';
                    // Quick entry transition
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.4s ease';
                        card.style.opacity = '1';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // 7. Interactive Contact Form Handler
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-button');
    const btnText = document.getElementById('btn-text');
    const toastMsg = document.getElementById('toast-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic Form Validation
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                showToast('Please fill in all fields.', true);
                return;
            }

            // Spinner Loading Animation
            submitBtn.disabled = true;
            btnText.innerHTML = `<span style="display:inline-block; animation: rotate 1s linear infinite;">⏳</span> Sending...`;

            // Simulate server network request delay
            setTimeout(() => {
                // Reset button status
                submitBtn.disabled = false;
                btnText.textContent = "Send Message";
                
                // Show success message toast
                showToast('Thank you! Your message has been sent successfully.', false);
                
                // Clear form inputs
                contactForm.reset();
            }, 1800);
        });
    }

    function showToast(message, isError) {
        const toastText = document.getElementById('toast-text');
        const toastIcon = toastMsg.querySelector('.toast-icon');
        
        toastText.textContent = message;
        
        if (isError) {
            toastMsg.style.borderColor = '#ef4444';
            toastIcon.textContent = '✗';
            toastIcon.style.color = '#ef4444';
        } else {
            toastMsg.style.borderColor = 'var(--accent-color)';
            toastIcon.textContent = '✓';
            toastIcon.style.color = 'var(--accent-color)';
        }

        toastMsg.classList.add('show');
        
        // Hide toast alert after 4 seconds
        setTimeout(() => {
            toastMsg.classList.remove('show');
        }, 4000);
    }

    // ==========================================
    // 8. Scroll to Top Behavior
    // ==========================================
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
