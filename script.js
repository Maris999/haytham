// ==================== TYPING EFFECT - Infinite Loop ====================
let typingInterval;
let deleteInterval;

function startTypingEffect() {
    const typingText = document.querySelector('.typing-text');
    const text = "welcome to my space on the web";
    let index = 0;
    let isDeleting = false;
    
    typingText.textContent = '';
    
    function type() {
        if (!isDeleting && index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        } else if (!isDeleting && index === text.length) {
            setTimeout(() => {
                isDeleting = true;
                deleteText();
            }, 2000);
        }
    }
    
    function deleteText() {
        if (index > 0) {
            typingText.textContent = text.substring(0, index - 1);
            index--;
            setTimeout(deleteText, 50);
        } else {
            isDeleting = false;
            setTimeout(type, 500);
        }
    }
    
    setTimeout(type, 500);
}

window.addEventListener('load', startTypingEffect);

// ==================== CUSTOM CURSOR ====================
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.3;
    cursorY += (mouseY - cursorY) * 0.3;
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;

    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';

    requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .project-card, .logo-card, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.3)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// ==================== NAVBAR ====================
const navbar = document.querySelector('.navbar');
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
    document.body.style.overflow = navbarMenu.classList.contains('active') ? 'hidden' : '';
});

document.addEventListener('click', (e) => {
    if (!navbarToggle.contains(e.target) && !navbarMenu.contains(e.target)) {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Active Link on Scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= (sectionTop - 300)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== DARK/LIGHT MODE ====================
const darkModeToggle = document.querySelector('.dark-mode-toggle');
const body = document.body;
const icon = darkModeToggle.querySelector('i');
const overlay = document.querySelector('.dark-mode-overlay');

darkModeToggle.addEventListener('click', () => {
    const isLightMode = body.classList.contains('light-mode');
    
    body.classList.add('mode-transition');
    
    if (isLightMode) {
        overlay.textContent = 'DARK MODE';
    } else {
        overlay.textContent = 'LIGHT MODE';
    }
    
    setTimeout(() => {
        body.classList.toggle('light-mode');
        
        if (body.classList.contains('light-mode')) {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }, 400);
    
    setTimeout(() => {
        body.classList.remove('mode-transition');
    }, 800);
});

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            entry.target.classList.remove('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el);
});

// ==================== INFINITE SLIDER ====================
const sliderTracks = document.querySelectorAll('.slider-track');

sliderTracks.forEach(track => {
    const cards = Array.from(track.children);
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });
});

// ==================== CONTACT SECTION ====================
const contactBtn = document.getElementById('contactBtn');
const contactIcons = document.getElementById('contactIcons');

contactBtn.addEventListener('click', () => {
    contactIcons.classList.toggle('show');
    
    const icon = contactBtn.querySelector('i');
    if (contactIcons.classList.contains('show')) {
        icon.classList.remove('fa-arrow-right');
        icon.classList.add('fa-arrow-up');
    } else {
        icon.classList.remove('fa-arrow-up');
        icon.classList.add('fa-arrow-right');
    }
});

// ==================== SCROLL TO TOP ====================
const scrollToTopBtn = document.querySelector('.scroll-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== SMOOTH SCROLL ====================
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

// ==================== PARTICLE BACKGROUND ====================
const createParticle = () => {
    const particle = document.createElement('div');
    const isLightMode = body.classList.contains('light-mode');
    particle.style.cssText = `
        position: fixed;
        width: 3px;
        height: 3px;
        background: ${isLightMode ? '#1A374D' : '#76ABAE'};
        border-radius: 50%;
        pointer-events: none;
        opacity: 0.3;
        z-index: 1;
    `;
    
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * window.innerHeight;
    particle.style.left = startX + 'px';
    particle.style.top = startY + 'px';
    
    document.body.appendChild(particle);
    
    const duration = 3000 + Math.random() * 2000;
    const endX = startX + (Math.random() - 0.5) * 200;
    const endY = startY + (Math.random() - 0.5) * 200;
    
    particle.animate([
        { transform: 'translate(0, 0)', opacity: 0.3 },
        { transform: `translate(${endX - startX}px, ${endY - startY}px)`, opacity: 0 }
    ], {
        duration: duration,
        easing: 'ease-out'
    }).onfinish = () => particle.remove();
};

if (window.innerWidth > 880) {
    setInterval(createParticle, 2000);
}

// ==================== 3D TILT EFFECT FOR GALLERY ====================
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 880) {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            item.style.transform = `scale(1.15) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'scale(1) perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// ==================== LOADING ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
// ==================== LOGO INFINITE SLIDER ====================
const logoSliderTrack = document.querySelector('.logo-infinite-slider .logo-slider-track');

if (logoSliderTrack) {
    const logoCards = Array.from(logoSliderTrack.children);
    logoCards.forEach(card => {
        const clone = card.cloneNode(true);
        logoSliderTrack.appendChild(clone);
    });
}