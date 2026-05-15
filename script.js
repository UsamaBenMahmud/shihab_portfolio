/* ==================== 
   SHIHAB AHMED EMON - PORTFOLIO
   Main JavaScript File
   ==================== */

// Wait for DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initTypingEffect();
    initNavigation();
    initScrollReveal();
    initSkillBars();
    initPortfolioFilter();
    initContactForm();
    initBackToTop();
    initCounterAnimation();
});

/* ==================== TYPING EFFECT ==================== */
function initTypingEffect() {
    const typingElement = document.getElementById('typingText');
    
    // Array of titles to cycle through
    const titles = [
        'Graphic Designer',
        'B.Sc. in CSE Student',
        'Brand Identity Designer',
        'Social Media Designer',
        'UI/UX Enthusiast',
        'Creative Thinker',
        'Photo & Videographer'
    ];
    
    let titleIndex = 0;    // Current title index
    let charIndex = 0;     // Current character index
    let isDeleting = false; // Whether we're deleting characters
    let typingSpeed = 80;   // Typing speed in ms
    
    function type() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            // Remove characters
            typingElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40; // Faster when deleting
        } else {
            // Add characters
            typingElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80; // Normal speed when typing
        }
        
        // Check if word is complete
        if (!isDeleting && charIndex === currentTitle.length) {
            // Pause at the end of the word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Move to next title
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 300; // Small pause before next word
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing after a short delay
    setTimeout(type, 1000);
}

/* ==================== NAVIGATION ==================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // --- Sticky navbar on scroll ---
    function handleNavScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleNavScroll);
    
    // --- Mobile hamburger toggle ---
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // --- Close mobile menu when a link is clicked ---
    navLinkItems.forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // --- Active nav link highlight on scroll ---
    function highlightActiveLink() {
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinkItems.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveLink);
    
    // --- Close menu on outside click ---
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* ==================== SCROLL REVEAL ANIMATIONS ==================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                // Add a staggered delay for multiple elements
                const delay = entry.target.dataset.delay || 0;
                setTimeout(function() {
                    entry.target.classList.add('revealed');
                }, delay);
                
                // Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add stagger delay to grouped elements
    const groups = document.querySelectorAll('.portfolio-grid .reveal-up, .education-grid .reveal-up');
    groups.forEach(function(el, index) {
        el.dataset.delay = index * 100;
    });
    
    // Observe all reveal elements
    revealElements.forEach(function(element) {
        observer.observe(element);
    });
}

/* ==================== SKILL BARS ANIMATION ==================== */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                // Small delay for a nice effect
                setTimeout(function() {
                    entry.target.style.width = width + '%';
                }, 200);
                skillObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(function(bar) {
        skillObserver.observe(bar);
    });
}

/* ==================== COUNTER ANIMATION ==================== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(function(counter) {
        counterObserver.observe(counter);
    });
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        function updateCounter() {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
}

/* ==================== PORTFOLIO FILTER ==================== */
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            portfolioItems.forEach(function(item) {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    // Show item
                    item.classList.remove('hidden');
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    item.style.position = 'relative';
                    item.style.pointerEvents = 'auto';
                    
                    // Animate in
                    setTimeout(function() {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Hide item
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    
                    setTimeout(function() {
                        item.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
}

/* ==================== CONTACT FORM ==================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('formSuccess');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            shakeButton(form.querySelector('.btn-submit'));
            return;
        }
        
        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            shakeButton(form.querySelector('.btn-submit'));
            return;
        }
        
        // Simulate form submission
        const submitBtn = form.querySelector('.btn-submit');
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;
        
        // Simulate API call with timeout
        setTimeout(function() {
            // Hide form, show success message
            form.style.display = 'none';
            successMessage.classList.add('show');
            
            // Reset form
            form.reset();
            submitBtn.innerHTML = originalContent;
            submitBtn.disabled = false;
            
            // Show form again after 5 seconds
            setTimeout(function() {
                successMessage.classList.remove('show');
                form.style.display = 'flex';
            }, 5000);
        }, 1500);
    });
    
    // Shake animation for validation error
    function shakeButton(button) {
        button.style.animation = 'shake 0.5s ease';
        setTimeout(function() {
            button.style.animation = '';
        }, 500);
    }
    
    // Add shake keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-8px); }
            40% { transform: translateX(8px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(4px); }
        }
    `;
    document.head.appendChild(style);
}

/* ==================== BACK TO TOP BUTTON ==================== */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Smooth scroll to top
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==================== SMOOTH SCROLL FOR ALL ANCHOR LINKS ==================== */
// This enhances the native smooth scroll for older browsers
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ==================== PARALLAX EFFECT FOR HERO SHAPES ==================== */
window.addEventListener('scroll', function() {
    const scrolled = window.scrollY;
    const shapes = document.querySelectorAll('.shape');
    
    // Only apply parallax in hero section
    if (scrolled < window.innerHeight) {
        shapes.forEach(function(shape, index) {
            const speed = 0.2 + (index * 0.1);
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

/* ==================== TILT EFFECT ON PORTFOLIO CARDS ==================== */
// Subtle tilt effect on desktop hover
const portfolioCards = document.querySelectorAll('.portfolio-card');

portfolioCards.forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

/* ==================== CONSOLE EASTER EGG ==================== */
console.log(
    '%c✨ Designed & Developed by Shihab Ahmed Emon ✨',
    'background: linear-gradient(135deg, #6366f1, #a855f7); color: white; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: bold;'
);