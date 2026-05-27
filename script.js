// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const message = this.querySelector('textarea').value;
        
        // Validate form
        if (!name || !email || !phone || !message) {
            alert('Harap isi semua field!');
            return;
        }
        
        // Create WhatsApp message
        const phoneNumber = '6285283003849'; // Ganti dengan nomor WhatsApp Anda
        const whatsappMessage = `Halo ProCool AC Service,%0ANama: ${name}%0AEmail: ${email}%0ANo. Telp: ${phone}%0APermasalahan: ${message}`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
        
        // Send email via mailto
        const mailtoLink = `mailto:info@procoolac.com?subject=Layanan Service AC&body=Nama: ${name}%0AEmail: ${email}%0ANo. Telp: ${phone}%0APermasalahan: ${message}`;
        
        // Show success message and open WhatsApp
        alert('Terima kasih! Pesan Anda akan dikirim. Kami akan segera menghubungi Anda.');
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        this.reset();
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards and testimonial cards
document.querySelectorAll('.service-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Add animation to about items
document.querySelectorAll('.about-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.animation = `slideInUp 0.6s ease ${index * 0.1}s forwards`;
});

// Hamburger Animation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
});

// Active nav link based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Counter Animation (optional enhancement)
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Check if service cards are in viewport and trigger animations
const serviceCards = document.querySelectorAll('.service-card');
window.addEventListener('scroll', () => {
    serviceCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            card.style.opacity = '1';
        }
    });
});

// Log for debugging (remove in production)
console.log('ProCool AC Service Website Loaded Successfully');
