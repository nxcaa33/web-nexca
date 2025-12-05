// ================================
// GSAP & SCROLL SETUP
// ================================
gsap.registerPlugin(ScrollTrigger);

// ================================
// PRELOADER ANIMATION
// ================================
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    const progressBar = document.querySelector('.progress-bar');
    const preloaderLogo = document.querySelector('.preloader-logo');

    return new Promise((resolve) => {
        // Simulasi progress bar loading
        gsap.timeline()
            .to(progressBar, {
                width: '100%',
                duration: 2,
                ease: 'power2.inOut',
            })
            .then(() => {
                // Setelah progress selesai, fade out dan scale down preloader
                gsap.timeline()
                    .to(preloader, {
                        opacity: 0,
                        scale: 0.9,
                        duration: 1,
                        ease: 'back.in',
                        onComplete: () => {
                            preloader.style.display = 'none';
                            resolve();
                        }
                    })
            });
    });
}

// ================================
// LOCOMOTIVE SCROLL SETUP
// ================================
let locomotiveScroll;

function initLocomotiveScroll() {
    locomotiveScroll = new LocomotiveScroll({
        el: document.querySelector('[data-scroll-container]'),
        smooth: true,
        multiplier: 1,
        lerp: 0.075,
        getSpeed: true,
        getDirection: true,
    });

    // Update ScrollTrigger saat Locomotive Scroll update
    locomotiveScroll.on('scroll', ScrollTrigger.update);

    // Integrasikan Locomotive Scroll dengan ScrollTrigger
    ScrollTrigger.scrollerProxy('[data-scroll-container]', {
        scrollTop(value) {
            return arguments.length 
                ? locomotiveScroll.scrollTo(value, 0, 0) 
                : locomotiveScroll.progress * (locomotiveScroll.limit);
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        },
        pinType: 'transform'
    });

    ScrollTrigger.defaults({ scroller: '[data-scroll-container]' });
}

// ================================
// FLOATING ORB ANIMATION
// ================================
function animateFloatingOrb() {
    gsap.to('.glow-orb.floating', {
        y: -30,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
    });
}

// ================================
// HERO SECTION ANIMATIONS
// ================================
function animateHeroSection() {
    const timeline = gsap.timeline();

    // Animate hero title
    timeline.from('.hero-title', {
        opacity: 0,
        y: 50,
        filter: 'blur(10px)',
        duration: 0.8,
        ease: 'power2.out',
    }, 0);

    // Animate subtitle
    timeline.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        filter: 'blur(5px)',
        duration: 0.8,
        ease: 'power2.out',
    }, 0.2);

    // Animate CTA button
    timeline.from('.cta-button', {
        opacity: 0,
        y: 20,
        scale: 0.8,
        duration: 0.8,
        ease: 'elastic.out(1, 0.5)',
    }, 0.4);

    // Pulse effect on CTA button
    gsap.to('.cta-button', {
        boxShadow: [
            '0 0 30px rgba(0, 212, 255, 0.4)',
            '0 0 50px rgba(0, 212, 255, 0.6)',
            '0 0 30px rgba(0, 212, 255, 0.4)',
        ],
        duration: 2,
        repeat: -1,
        ease: 'sine.inOut',
    });
}

// ================================
// ABOUT SECTION ANIMATIONS
// ================================
function animateAboutSection() {
    // Animate about image
    gsap.from('.profile-img', {
        scrollTrigger: {
            trigger: '.about',
            scroller: '[data-scroll-container]',
            start: 'top 60%',
        },
        opacity: 0,
        x: -50,
        filter: 'blur(10px)',
        duration: 0.8,
        ease: 'power2.out',
    });

    // Animate about content
    gsap.from('.about-content', {
        scrollTrigger: {
            trigger: '.about',
            scroller: '[data-scroll-container]',
            start: 'top 60%',
        },
        opacity: 0,
        x: 50,
        filter: 'blur(10px)',
        duration: 0.8,
        ease: 'power2.out',
    });

    // Animate skill items with stagger
    gsap.from('.skill-item', {
        scrollTrigger: {
            trigger: '.skills-grid',
            scroller: '[data-scroll-container]',
            start: 'top 70%',
        },
        opacity: 0,
        y: 20,
        filter: 'blur(5px)',
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
    });
}

// ================================
// PROJECTS SECTION ANIMATIONS
// ================================
function animateProjectsSection() {
    // Animate projects title
    gsap.from('.projects .section-title', {
        scrollTrigger: {
            trigger: '.projects',
            scroller: '[data-scroll-container]',
            start: 'top 60%',
        },
        opacity: 0,
        y: 30,
        filter: 'blur(10px)',
        duration: 0.8,
        ease: 'power2.out',
    });

    // Animate project cards with stagger
    gsap.from('.project-card', {
        scrollTrigger: {
            trigger: '.projects-grid',
            scroller: '[data-scroll-container]',
            start: 'top 70%',
        },
        opacity: 0,
        y: 40,
        scale: 0.9,
        filter: 'blur(10px)',
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
    });
}

// ================================
// CONTACT SECTION ANIMATIONS
// ================================
function animateContactSection() {
    // Animate contact title
    gsap.from('.contact .section-title', {
        scrollTrigger: {
            trigger: '.contact',
            scroller: '[data-scroll-container]',
            start: 'top 60%',
        },
        opacity: 0,
        y: 30,
        filter: 'blur(10px)',
        duration: 0.8,
        ease: 'power2.out',
    });

    // Animate form inputs from left
    gsap.from('.form-group', {
        scrollTrigger: {
            trigger: '.contact-form',
            scroller: '[data-scroll-container]',
            start: 'top 70%',
        },
        opacity: 0,
        x: -40,
        filter: 'blur(5px)',
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
    });

    // Animate contact info from right
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact-info',
            scroller: '[data-scroll-container]',
            start: 'top 70%',
        },
        opacity: 0,
        x: 40,
        filter: 'blur(5px)',
        duration: 0.8,
        ease: 'power2.out',
    });

    // Social icon glow on hover
    document.querySelectorAll('.social-icon').forEach((icon) => {
        icon.addEventListener('mouseenter', () => {
            gsap.to(icon, {
                boxShadow: '0 0 20px rgba(0, 212, 255, 0.6)',
                duration: 0.3,
            });
        });

        icon.addEventListener('mouseleave', () => {
            gsap.to(icon, {
                boxShadow: 'none',
                duration: 0.3,
            });
        });
    });
}

// ================================
// FOOTER ANIMATIONS
// ================================
function animateFooter() {
    gsap.from('.footer-content', {
        scrollTrigger: {
            trigger: '.footer',
            scroller: '[data-scroll-container]',
            start: 'top 80%',
        },
        opacity: 0,
        y: 40,
        filter: 'blur(10px)',
        duration: 0.8,
        ease: 'power2.out',
    });
}

// ================================
// NAVBAR INTERACTIVITY
// ================================
function setupNavbar() {
    const hamburger = document.querySelector('#hamburger');
    const navMenu = document.querySelector('#navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu saat link diklik
    document.querySelectorAll('.nav-menu a').forEach((link) => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Hire button
    document.querySelectorAll('.hire-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            locomotiveScroll.scrollTo(document.querySelector('#contact'), {
                duration: 1000,
                offset: 0,
            });
        });
    });
}

// ================================
// CONTACT FORM
// ================================
function setupContactForm() {
    const contactForm = document.querySelector('#contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('.button-text').textContent;

        // Animate button saat dikirim
        gsap.timeline()
            .to(submitBtn, {
                scale: 1.1,
                duration: 0.2,
            })
            .to(submitBtn, {
                scale: 1,
                duration: 0.2,
            });

        // Ubah teks button
        submitBtn.querySelector('.button-text').textContent = 'Sent! 🎉';

        // Reset setelah 2 detik
        setTimeout(() => {
            submitBtn.querySelector('.button-text').textContent = originalText;
            contactForm.reset();
        }, 2000);
    });
}

// ================================
// SCROLL PROGRESS INDICATOR
// ================================
function setupScrollProgress() {
    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / scrollHeight) * 100;
        // Bisa digunakan untuk menambah progress bar di navbar jika diperlukan
    });
}

// ================================
// PARALLAX EFFECT
// ================================
function setupParallaxEffects() {
    // Parallax untuk hero title dengan scroll speed
    gsap.set('.hero-title', { y: 0 });

    ScrollTrigger.create({
        trigger: '.hero',
        scroller: '[data-scroll-container]',
        onUpdate: (self) => {
            gsap.to('.hero-title', {
                y: self.getVelocity() * 0.2,
                overwrite: 'auto',
                duration: 0,
            });
        },
    });
}

// ================================
// INIT ALL ANIMATIONS
// ================================
async function init() {
    // Jalankan preloader terlebih dahulu
    await initPreloader();

    // Setup Locomotive Scroll
    initLocomotiveScroll();

    // Setup navbar
    setupNavbar();

    // Setup contact form
    setupContactForm();

    // Animate sections
    animateFloatingOrb();
    animateHeroSection();
    animateAboutSection();
    animateProjectsSection();
    animateContactSection();
    animateFooter();
    setupParallaxEffects();

    // Update ScrollTrigger setelah semua animasi setup
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 1000);
}

// Jalankan init saat DOM loaded
document.addEventListener('DOMContentLoaded', init);

// Handle window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});
