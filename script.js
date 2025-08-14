// Create comets dynamically
document.addEventListener('DOMContentLoaded', function() {
    const spaceScene = document.querySelector('.space-scene');
    const cometCount = 5;
    
    for (let i = 0; i < cometCount; i++) {
        const comet = document.createElement('div');
        comet.classList.add('comet');
        
        // Random position
        const x = Math.floor(Math.random() * 100);
        const y = Math.floor(Math.random() * 100);
        
        // Random animation duration
        const duration = Math.random() * 15 + 10;
        
        comet.style.left = `${x}%`;
        comet.style.top = `${y}%`;
        comet.style.setProperty('--duration', `${duration}s`);
        comet.style.animationDelay = `${Math.random() * 5}s`;
        
        spaceScene.appendChild(comet);
    }
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Animate sections on scroll
    animateOnScroll();
});

// Mobile menu toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('nav ul');

mobileMenu.addEventListener('click', function() {
    navMenu.classList.toggle('show');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            navMenu.classList.remove('show');
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Here you would normally send the form data to a server
        // For this example, we'll just show an alert
        
        alert('تم إرسال رسالتك بنجاح! سأتواصل معك في أقرب وقت ممكن.');
        contactForm.reset();
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight * 0.8;
        
        if (sectionTop < triggerPoint) {
            // Animate about section
            if (section.id === 'about') {
                document.querySelector('.about-text').classList.add('animate');
                document.querySelector('.skills').classList.add('animate');
                
                // Animate skill bars
                document.querySelectorAll('.skill-progress').forEach(bar => {
                    bar.classList.add('animate');
                });
            }
            
            // Animate services section
            if (section.id === 'services') {
                document.querySelectorAll('.service-card').forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 150);
                });
            }
            
            // Animate portfolio section
            if (section.id === 'portfolio') {
                document.querySelectorAll('.portfolio-item').forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('animate');
                    }, index * 150);
                });
            }
            
            // Animate testimonials section
            if (section.id === 'testimonials') {
                document.querySelectorAll('.testimonial').forEach((testimonial, index) => {
                    setTimeout(() => {
                        testimonial.classList.add('animate');
                    }, index * 200);
                });
            }
            
            // Animate contact section
            if (section.id === 'contact') {
                document.querySelector('.contact-info').classList.add('animate');
                document.querySelector('.contact-form').classList.add('animate');
            }
        }
    });



// ...
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    animateOnScroll();
    
    // Initial animation for hero section
    setTimeout(() => {
        document.querySelector('.static-text').style.animation = 'fadeIn 1s ease forwards';
    }, 500);
});






