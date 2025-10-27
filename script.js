// Smooth scroll animation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Service cards animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .cleaning-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.5s ease';
    observer.observe(card);
});

// Service card click effect
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const service = this.getAttribute('data-service');
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        // Vibration effect (if supported)
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
        
        console.log(`Selected service: ${service}`);
        alert(`You selected: ${this.textContent.trim()}`);
    });
});

// Cleaning card click
document.querySelectorAll('.cleaning-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        alert(`You selected: ${this.textContent.trim()}`);
    });
});

// FAB click effect
document.getElementById('fab').addEventListener('click', function() {
    this.style.transform = 'scale(0.9) rotate(360deg)';
    setTimeout(() => {
        this.style.transform = '';
    }, 300);
    
    alert('Chat support coming soon!');
});

// Search functionality
const searchInput = document.querySelector('input[type="text"]');
searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    document.querySelectorAll('.service-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            card.style.display = 'block';
            card.style.animation = 'slideUp 0.3s ease';
        } else {
            card.style.display = 'none';
        }
    });
});

// Location change effect
document.getElementById('location').addEventListener('change', function() {
    const location = this.value;
    console.log(`Location changed to: ${location}`);
    
    // Add ripple effect
    const select = this.parentElement;
    select.style.transform = 'scale(1.05)';
    setTimeout(() => {
        select.style.transform = '';
    }, 200);
});

// Parallax effect on hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Random animation delays for service icons
document.querySelectorAll('.service-icon').forEach((icon, index) => {
    icon.style.animationDelay = `${index * 0.1}s`;
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Hover effect on login button
// const loginBtn = document.querySelector('.login-btn');
// loginBtn.addEventListener('mouseenter', function() {
//     this.style.transform = 'translateY(-2px) scale(1.05)';
// });

// loginBtn.addEventListener('mouseleave', function() {
//     this.style.transform = '';
// });

// Dynamic color change on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const header = document.querySelector('.header');
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});
