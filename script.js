// ==================== LOADING SCREEN ====================
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    const progressFill = document.querySelector('.progress-bar-fill');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 5;
        progressFill.style.width = progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
            }, 300);
        }
    }, 50);
});

// ==================== TYPING EFFECT ====================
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

document.querySelectorAll('a, button, .gallery-main-image img').forEach(el => {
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
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el);
});

// ==================== GALLERY FUNCTIONALITY ====================
class ImageGallery {
    constructor(galleryName, imageArray) {
        this.galleryName = galleryName;
        this.images = imageArray;
        this.currentIndex = 0;
        this.imageElement = document.getElementById(`${galleryName}CurrentImage`);
        this.prevBtn = document.querySelector(`[data-gallery="${galleryName}"].prev-btn`);
        this.nextBtn = document.querySelector(`[data-gallery="${galleryName}"].next-btn`);
        
        this.init();
    }
    
    init() {
        this.updateImage();
        this.updateButtons();
        
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        
        // Touch support for mobile swipe
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.imageElement.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        this.imageElement.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.next();
            } else {
                this.prev();
            }
        }
    }
    
    next() {
        if (this.currentIndex < this.images.length - 1) {
            this.currentIndex++;
            this.updateImage();
            this.updateButtons();
        }
    }
    
    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateImage();
            this.updateButtons();
        }
    }
    
    updateImage() {
        // Add fade effect
        this.imageElement.style.opacity = '0';
        
        setTimeout(() => {
            this.imageElement.src = this.images[this.currentIndex];
            this.imageElement.style.opacity = '1';
        }, 200);
    }
    
    updateButtons() {
        this.prevBtn.disabled = this.currentIndex === 0;
        this.nextBtn.disabled = this.currentIndex === this.images.length - 1;
    }
}

// Initialize all galleries after page load
window.addEventListener('load', () => {
    // Music Artwork Images
    const musicImages = [
        'img/COVER RAP/1.jpg',
        'img/COVER RAP/2.jpg',
        'img/COVER RAP/3INIK1.jpg',
        'img/COVER RAP/bghaw.jpg',
        'img/COVER RAP/cover 1.jpg',
        'img/COVER RAP/DIDI - cover.jpg',
        'img/COVER RAP/final one.jpg',
        'img/COVER RAP/la zone 2.jpg',
        'img/COVER RAP/Rude Boy - cover.png'
    ];
    
    // Logo Design Images
    const logoImages = [
        'img/logo/5.png',
        'img/logo/logo watch 2.jpg',
        'img/logo/LOGO1.jpg',
        'img/logo/logooo.jpg'
    ];
    
    // Social Media Design Images
    const socialImages = [
        'img/social media/2.jpg',
        'img/social media/design 1.jpg',
        'img/social media/membre-de-bureau.jpg',
        'img/social media/poste bureauuu12.jpg',
        'img/social media/refeo copy 1.jpg',
        'img/social media/wtsp ag.jpg',
        'img/social media/wtsp.jpg'
    ];
    
    // Create gallery instances
    new ImageGallery('music', musicImages);
    new ImageGallery('logo', logoImages);
    new ImageGallery('social', socialImages);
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