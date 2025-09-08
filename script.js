// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initScrollAnimations();
    initSavingsTracker();
    initTestimonialsCarousel();
    initSmoothScrolling();
    initButtonEffects();
    initGoalProgress();
    initMobileOptimizations();
});

// Initialize goal progress
function initGoalProgress() {
    const circle = document.querySelector('.circle-progress');
    if (circle) {
        const percentage = circle.getAttribute('data-percentage');
        updateGoalProgress(percentage);
    }
}

// Mobile optimizations
function initMobileOptimizations() {
    // Handle mobile viewport height issues
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
        
        // Also set a backup CSS custom property
        document.documentElement.style.setProperty('--vh-fallback', `${window.innerHeight}px`);
    }
    
    // Set immediately
    setVH();
    
    // Set again after a short delay to handle browser UI changes
    setTimeout(setVH, 100);
    setTimeout(setVH, 500);
    
    // Listen for resize and orientation changes
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', function() {
        setTimeout(setVH, 100);
    });
    
    // Prevent zoom on input focus (iOS)
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
    
    // Improve touch scrolling
    document.body.style.webkitOverflowScrolling = 'touch';
    
    // Handle mobile keyboard appearance
    window.addEventListener('resize', function() {
        if (window.innerHeight < window.innerWidth) {
            // Landscape mode
            document.body.classList.add('landscape');
        } else {
            // Portrait mode
            document.body.classList.remove('landscape');
        }
    });
    
    // Additional mobile fixes
    if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
        // Force viewport height recalculation on mobile
        window.addEventListener('load', setVH);
        document.addEventListener('DOMContentLoaded', setVH);
    }
}


// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special handling for progress bars
                if (entry.target.classList.contains('progress-fill')) {
                    animateProgressBar(entry.target);
                }
                
                // Special handling for savings circle
                if (entry.target.classList.contains('circle-progress')) {
                    animateCircleProgress(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .savings-item, .testimonial-card, .progress-fill, .circle-progress');
    animatedElements.forEach(el => observer.observe(el));
}

// Animate progress bars
function animateProgressBar(progressBar) {
    const width = progressBar.getAttribute('data-width');
    progressBar.style.setProperty('--target-width', width + '%');
    progressBar.style.width = width + '%';
}

// Animate circle progress
function animateCircleProgress(circle) {
    const percentage = circle.getAttribute('data-percentage');
    const degrees = (percentage / 100) * 360;
    
    // Reset and animate
    circle.style.background = `conic-gradient(#E0E0E0 0deg, #E0E0E0 360deg)`;
    
    setTimeout(() => {
        circle.style.background = `conic-gradient(var(--gradient-success) 0deg, var(--gradient-success) ${degrees}deg, #E0E0E0 ${degrees}deg, #E0E0E0 360deg)`;
    }, 100);
    
    // Update goal progress text
    updateGoalProgress(percentage);
}

// Update goal progress text
function updateGoalProgress(percentage) {
    const currentAmount = 1250; // Current savings
    const goalAmount = 1667; // Goal amount
    const remaining = goalAmount - currentAmount;
    
    const progressText = document.querySelector('.savings-progress-text p');
    const remainingText = document.querySelector('.goal-remaining');
    
    if (progressText) {
        progressText.innerHTML = `You're <strong>${percentage}%</strong> of the way to your travel goal!`;
    }
    
    if (remainingText) {
        remainingText.textContent = `$${remaining} more to reach your target`;
    }
}

// Savings tracker functionality
function initSavingsTracker() {
    const savingsItems = document.querySelectorAll('.savings-item');
    
    savingsItems.forEach((item, index) => {
        // Add staggered animation delay
        item.style.animationDelay = `${index * 0.2}s`;
        
        // Add hover effects
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        });
    });
}

// Testimonials carousel
function initTestimonialsCarousel() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    function showSlide(index) {
        // Hide all cards
        testimonialCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current card
        testimonialCards[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % testimonialCards.length;
        showSlide(next);
    }

    function prevSlide() {
        const prev = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
        showSlide(prev);
    }

    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });

    // Auto-play carousel
    setInterval(nextSlide, 5000);

    // Pause auto-play on hover
    const carousel = document.querySelector('.testimonials-carousel');
    carousel.addEventListener('mouseenter', () => {
        clearInterval(window.carouselInterval);
    });
    
    carousel.addEventListener('mouseleave', () => {
        window.carouselInterval = setInterval(nextSlide, 5000);
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Enhanced button effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // Ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        // Enhanced hover effects (desktop only)
        if (window.innerWidth > 768) {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px) scale(1.02)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        }
        
        // Mobile touch feedback
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        const rate = scrolled * -0.5;
        heroBackground.style.transform = `translateY(${rate}px)`;
    }
});

// Counter animation for hero stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const suffix = counter.textContent.replace(/[\d]/g, '');
        let current = 0;
        const increment = target / 100;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + suffix;
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    // Scroll-based animations and effects
}, 16)); // ~60fps

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    
    // Arrow keys for carousel navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const carousel = document.querySelector('.testimonials-carousel');
        if (carousel && isElementInViewport(carousel)) {
            e.preventDefault();
            if (e.key === 'ArrowLeft') {
                document.querySelector('.prev-btn').click();
            } else {
                document.querySelector('.next-btn').click();
            }
        }
    }
});

// Helper function to check if element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initLazyLoading();

// Error handling for missing elements
function safeQuerySelector(selector) {
    try {
        return document.querySelector(selector);
    } catch (error) {
        console.warn(`Element not found: ${selector}`);
        return null;
    }
}

// Console welcome message
console.log(`
🌍 Welcome to sWeGo Travel! 
Built with modern web technologies and accessibility in mind.
Happy coding! 🚀
`);