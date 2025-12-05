/* ================================
   ADVANCED ANIMATIONS & ENHANCEMENTS
   ================================ */

/**
 * FILE INI BERISI ANIMASI TAMBAHAN YANG DAPAT DIGUNAKAN
 * Uncomment di main.js sesuai kebutuhan
 */

// ================================
// MOUSE TRACKING EFFECT (OPTIONAL)
// ================================
function setupMouseTracking() {
    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    gsap.ticker.add(() => {
        target.x += (mouse.x - target.x) * 0.1;
        target.y += (mouse.y - target.y) * 0.1;

        // Bisa digunakan untuk menggerakkan background gradient atau elements
        gsap.set('.glow-orb', {
            x: target.x - window.innerWidth / 2,
            y: target.y - window.innerHeight / 2,
        });
    });
}

// ================================
// CURSOR CUSTOM EFFECT (OPTIONAL)
// ================================
function setupCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        gsap.to('.custom-cursor', {
            x: mouseX - 10,
            y: mouseY - 10,
            duration: 0,
            overwrite: 'auto',
        });
    });

    // Hover effect pada interactive elements
    document.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('mouseenter', () => {
            gsap.to('.custom-cursor', {
                scale: 1.5,
                duration: 0.3,
            });
        });

        el.addEventListener('mouseleave', () => {
            gsap.to('.custom-cursor', {
                scale: 1,
                duration: 0.3,
            });
        });
    });
}

// ================================
// SCROLL VELOCITY EFFECT
// ================================
function setupScrollVelocity() {
    let lastScrollY = 0;
    let velocity = 0;

    gsap.ticker.add(() => {
        const scrollY = locomotiveScroll.progress * (locomotiveScroll.limit || 0);
        velocity = scrollY - lastScrollY;
        lastScrollY = scrollY;

        // Bisa digunakan untuk skew effect pada scroll
        gsap.to('main', {
            skewY: velocity * 0.1,
            overwrite: 'auto',
        });
    });
}

// ================================
// TEXT REVEAL ANIMATION
// ================================
function setupTextReveal() {
    const textElements = document.querySelectorAll('[data-reveal-text]');

    textElements.forEach((el) => {
        const text = el.textContent;
        const chars = text.split('');
        el.textContent = '';

        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: el,
                scroller: '[data-scroll-container]',
                start: 'top 80%',
            },
        });

        chars.forEach((char, i) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            el.appendChild(span);

            timeline.from(
                span,
                {
                    opacity: 0,
                    y: 10,
                    duration: 0.05,
                },
                i * 0.03
            );
        });
    });
}

// ================================
// NUMBER COUNTER ANIMATION
// ================================
function setupNumberCounter() {
    const counters = document.querySelectorAll('[data-counter]');

    counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-counter'));
        const duration = counter.getAttribute('data-duration') || 2;

        gsap.from(counter, {
            textContent: 0,
            duration,
            scrollTrigger: {
                trigger: counter,
                scroller: '[data-scroll-container]',
                start: 'top 80%',
            },
            snap: { textContent: 1 },
            onUpdate() {
                counter.textContent = Math.floor(counter.textContent);
            },
        });
    });
}

// ================================
// PARALLAX TEXT EFFECT
// ================================
function setupParallaxText() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    parallaxElements.forEach((el) => {
        const speed = el.getAttribute('data-parallax') || 50;

        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                scroller: '[data-scroll-container]',
                onUpdate: (self) => {
                    gsap.to(el, {
                        y: self.progress * speed,
                        duration: 0,
                    });
                },
            },
        });
    });
}

// ================================
// 3D ROTATION EFFECT
// ================================
function setup3DRotation() {
    const cards = document.querySelectorAll('[data-3d-rotate]');

    cards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            gsap.to(card, {
                rotationX: -y * 10,
                rotationY: x * 10,
                duration: 0.1,
                transformPerspective: 1000,
                overwrite: 'auto',
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.5,
            });
        });
    });
}

// ================================
// STAGGER GRID ANIMATION
// ================================
function setupStaggerGrid() {
    const grids = document.querySelectorAll('[data-stagger-grid]');

    grids.forEach((grid) => {
        const items = grid.querySelectorAll('[data-stagger-item]');

        gsap.from(items, {
            scrollTrigger: {
                trigger: grid,
                scroller: '[data-scroll-container]',
                start: 'top 70%',
            },
            opacity: 0,
            y: 30,
            scale: 0.8,
            duration: 0.6,
            stagger: {
                amount: 0.5,
                from: 'start',
            },
            ease: 'back.out',
        });
    });
}

// ================================
// INTERSECTION OBSERVER DETECTION
// ================================
function setupIntersectionDetection() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, {
        threshold: 0.1,
    });

    document.querySelectorAll('[data-observe]').forEach((el) => {
        observer.observe(el);
    });
}

// ================================
// GLITCH TEXT EFFECT
// ================================
function setupGlitchText() {
    const glitchElements = document.querySelectorAll('[data-glitch]');

    glitchElements.forEach((el) => {
        const text = el.textContent;
        el.textContent = '';

        const chars = text.split('');
        chars.forEach((char) => {
            const span = document.createElement('span');
            span.textContent = char;
            el.appendChild(span);
        });

        el.addEventListener('mouseenter', () => {
            const timeline = gsap.timeline();

            el.querySelectorAll('span').forEach((span, i) => {
                timeline.to(
                    span,
                    {
                        x: (Math.random() - 0.5) * 10,
                        y: (Math.random() - 0.5) * 10,
                        duration: 0.1,
                        opacity: Math.random() > 0.5 ? 0.5 : 1,
                    },
                    i * 0.02
                );
            });

            timeline.to(el.querySelectorAll('span'), {
                x: 0,
                y: 0,
                opacity: 1,
                duration: 0.2,
            });
        });
    });
}

// ================================
// MAGNETIC BUTTON EFFECT
// ================================
function setupMagneticButtons() {
    const magneticButtons = document.querySelectorAll('[data-magnetic]');

    magneticButtons.forEach((btn) => {
        let xAmount = 0;
        let yAmount = 0;

        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const distanceX = (e.clientX - centerX) * 0.3;
            const distanceY = (e.clientY - centerY) * 0.3;

            xAmount = distanceX;
            yAmount = distanceY;

            gsap.to(btn, {
                x: xAmount,
                y: yAmount,
                duration: 0.2,
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1.2, 0.8)',
            });
        });
    });
}

// ================================
// USAGE EXAMPLES (Uncomment untuk gunakan)
// ================================

/*
// Di index.html tambahkan:
<h1 data-reveal-text>Text yang akan di-reveal</h1>
<div data-parallax="50">Parallax Text</div>
<button data-magnetic>Magnetic Button</button>

// Di main.js tambahkan ke init():
setupMouseTracking();          // Mouse tracking effect
setupCustomCursor();            // Custom cursor
setupScrollVelocity();          // Scroll skew effect
setupTextReveal();              // Text reveal animation
setupNumberCounter();           // Number counter animation
setupParallaxText();            // Parallax text effect
setup3DRotation();              // 3D card rotation
setupStaggerGrid();             // Stagger grid animation
setupIntersectionDetection();   // Intersection observer
setupGlitchText();              // Glitch text effect
setupMagneticButtons();         // Magnetic button effect
*/

// Export untuk modular use
window.AdvancedAnimations = {
    setupMouseTracking,
    setupCustomCursor,
    setupScrollVelocity,
    setupTextReveal,
    setupNumberCounter,
    setupParallaxText,
    setup3DRotation,
    setupStaggerGrid,
    setupIntersectionDetection,
    setupGlitchText,
    setupMagneticButtons,
};
