// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(30, 60, 114, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
            header.style.backdropFilter = 'none';
        }
    });

    // Handle signup button clicks (will connect to Python backend later)
    document.querySelectorAll('.btn-primary').forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#signup') {
                e.preventDefault();
                handleSignup();
            }
        });
    });

    // Handle login button click
    document.querySelector('.login-btn').addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#login') {
            e.preventDefault();
            handleLogin();
        }
    });

    // Handle demo button click
    document.querySelectorAll('.btn-secondary').forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#demo') {
                e.preventDefault();
                handleDemo();
            }
        });
    });

    // Add animation to stats when they come into view
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // Add hover effects to feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click tracking for analytics (prepare for future implementation)
    document.addEventListener('click', function(e) {
        const clickedElement = e.target;
        
        // Track button clicks
        if (clickedElement.classList.contains('btn-primary') || 
            clickedElement.classList.contains('btn-secondary')) {
            trackButtonClick(clickedElement.textContent, clickedElement.getAttribute('href'));
        }

        // Track navigation clicks
        if (clickedElement.closest('.nav-menu')) {
            trackNavigation(clickedElement.textContent);
        }
    });
});

// Function to handle signup process
function handleSignup() {
    // For now, show alert. Later connect to Python backend
    alert('Sign up functionality will be connected to your Python backend!\n\nNext steps:\n1. Create user registration form\n2. Connect to Flask/Django\n3. Set up database');
    
    // You can add more logic here later
    console.log('Signup button clicked - ready for backend integration');
}

// Function to handle login process
function handleLogin() {
    // For now, show alert. Later connect to Python backend
    alert('Login functionality will be connected to your Python backend!\n\nNext steps:\n1. Create login form\n2. Set up user authentication\n3. Session management');
    
    console.log('Login button clicked - ready for backend integration');
}

// Function to handle demo request
function handleDemo() {
    // For now, show alert. Later show actual lesson samples
    alert('Demo functionality coming soon!\n\nThis will show:\n1. Sample lesson plans\n2. Preview of content quality\n3. Different subjects available');
    
    console.log('Demo button clicked - prepare sample lessons');
}

// Animate statistics numbers
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-item h3');
    
    statNumbers.forEach(stat => {
        const finalNumber = parseInt(stat.textContent);
        const increment = finalNumber / 50; // Animate over 50 steps
        let currentNumber = 0;
        
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= finalNumber) {
                stat.textContent = finalNumber + (stat.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(currentNumber) + (stat.textContent.includes('+') ? '+' : '');
            }
        }, 30);
    });
}

// Function to track button clicks (for future analytics)
function trackButtonClick(buttonText, buttonHref) {
    console.log(`Button clicked: ${buttonText} | Link: ${buttonHref}`);
    
    // Later you can send this data to your Python backend for analytics
    // Example:
    // fetch('/api/track-click', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ button: buttonText, link: buttonHref })
    // });
}

// Function to track navigation clicks (for future analytics)
function trackNavigation(navText) {
    console.log(`Navigation clicked: ${navText}`);
    
    // Later you can send this data to your Python backend for analytics
}

// Utility function to show loading state
function showLoading(element) {
    const originalText = element.textContent;
    element.textContent = 'Loading...';
    element.disabled = true;
    
    return function hideLoading() {
        element.textContent = originalText;
        element.disabled = false;
    };
}

// Function to handle form submissions (ready for backend integration)
function handleFormSubmission(formData, endpoint) {
    console.log(`Form submission ready for: ${endpoint}`);
    console.log('Form data:', formData);
    
    // Later implement actual fetch to Python backend:
    // return fetch(endpoint, {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(formData)
    // });
}

// Add some mobile-specific interactions
if (window.innerWidth <= 768) {
    // Add mobile-specific JavaScript functionality here
    console.log('Mobile device detected - optimizing interactions');
    
    // Add touch-friendly hover effects for mobile
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = 'translateY(0)';
            }, 200);
        });
    });
}