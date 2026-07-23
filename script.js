// Preloader
window.addEventListener('load', () => {
    const progress = document.querySelector('.progress');
    let width = 0;
    const interval = setInterval(() => {
        width += Math.floor(Math.random() * 5) + 1;
        if(width > 100) width = 100;
        progress.style.width = width + '%';
        if (width >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                gsap.to('.preloader', {
                    yPercent: -100,
                    duration: 1.2,
                    ease: "power4.inOut",
                    onComplete: () => {
                        initAnimations();
                        initParticles();
                    }
                });
            }, 300);
        }
    }, 40);
});



// Smooth Scroll (Lenis)
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical', 
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Particles.js removed

// Magnetic Buttons
const magneticEls = document.querySelectorAll('.magnetic');
magneticEls.forEach(el => {
    el.addEventListener('mousemove', function(e) {
        const position = el.getBoundingClientRect();
        const x = e.pageX - position.left - position.width / 2;
        const y = e.pageY - position.top - position.height / 2;
        
        gsap.to(el, {
            x: x * 0.3,
            y: y * 0.5,
            duration: 0.5,
            ease: 'power3.out'
        });
        
        const text = el.querySelector('.btn-text');
        if(text) {
            gsap.to(text, {
                x: x * 0.2,
                y: y * 0.2,
                duration: 0.5,
                ease: 'power3.out'
            });
        }
    });

    el.addEventListener('mouseleave', function() {
        gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.3)' });
        const text = el.querySelector('.btn-text');
        if(text) gsap.to(text, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.3)' });
    });
});

// 3D Tilt
VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
    scale: 1.05
});

// Animations
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Text Reveal
    const chars = document.querySelectorAll('.reveal-text');
    chars.forEach((char, i) => {
        gsap.fromTo(char, 
            { y: 100, opacity: 0, rotationX: -90 },
            { y: 0, opacity: 1, rotationX: 0, duration: 1.2, delay: i * 0.2, ease: "back.out(1.7)" }
        );
    });

    gsap.fromTo('.reveal-fade',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.8, ease: "power3.out" }
    );

    gsap.fromTo('.hero-buttons',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 1, ease: "power3.out" }
    );

    gsap.fromTo('.navbar',
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 1.2, ease: "power3.out" }
    );

    gsap.fromTo('.bottom-nav-container',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 1.4, ease: "power3.out" }
    );

    // Scroll Animations for cards - DISABLED so they always show
    /*
    gsap.utils.toArray('.glass-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
            },
            y: 100,
            opacity: 0,
            rotationX: 30,
            duration: 1,
            delay: i * 0.1,
            ease: "power3.out"
        });
    });
    */

    // Parallax background
    gsap.to('.bg-overlay', {
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: true
        },
        y: 200
    });

    // Glass Cards Reveal (Removed to keep them always visible)

    // Interactive Section Reveal (Whole Container)
    gsap.from('.interactive-container', {
        scrollTrigger: {
            trigger: ".interactive-section",
            start: "top 90%",
        },
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });

    // News Section Header Reveal
    gsap.from('.news-header', {
        scrollTrigger: {
            trigger: ".news-section",
            start: "top 85%",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Continuous Scroll-based Animation for News Items
    document.querySelectorAll('.news-item').forEach((item, index) => {
        const isOdd = index % 2 === 0; // index 0 is first item (odd child)
        const xOffset = isOdd ? -120 : 120;
        
        gsap.fromTo(item, 
            { 
                x: xOffset, 
                opacity: 0,
                y: 60,
                z: -60
            },
            {
                x: 0,
                y: 0,
                opacity: 1,
                z: 0,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: item,
                    start: "top 95%",
                    end: "top 50%",
                    scrub: 1.2
                }
            }
        );
    });

    // Initialize 3D Tilt and Spotlight Tracking for News Items
    const newsItems = document.querySelectorAll('.news-item');
    if (typeof VanillaTilt !== 'undefined' && newsItems.length > 0) {
        VanillaTilt.init(newsItems, {
            max: 6,
            speed: 1000,
            glare: false,
            perspective: 1200,
            transition: true,
            easing: "cubic-bezier(.03,.98,.52,.99)"
        });
    }
    // Crystal DNA Timeline Section Animations
    const crystalHelix = document.getElementById('crystal-helix');
    const timelineMilestones = gsap.utils.toArray('.crystal-milestone');
    
    if (crystalHelix && timelineMilestones.length > 0) {
        
        // Generate structural Crystal Rungs
        const totalRungs = 60;
        const rungSpacing = 90; // Vertical spacing
        const rotationPerRung = 22; // Degrees of rotation per rung
        
        for (let i = 0; i <= totalRungs; i++) {
            const rung = document.createElement('div');
            rung.className = 'crystal-rung';
            rung.style.transform = `translateY(${i * rungSpacing}px) rotateY(${i * rotationPerRung}deg)`;
            crystalHelix.insertBefore(rung, crystalHelix.firstChild);
        }

        // Generate ambient floating particles inside the viewport
        const viewport = document.querySelector('.crystal-viewport');
        const particlesContainer = document.querySelector('.crystal-particles');
        if (particlesContainer) {
            for (let i = 0; i < 40; i++) {
                const p = document.createElement('div');
                p.className = 'crystal-dust';
                p.style.left = `${Math.random() * 100}%`;
                p.style.top = `${Math.random() * 100}%`;
                p.style.animationDelay = `${Math.random() * 5}s`;
                p.style.animationDuration = `${10 + Math.random() * 20}s`;
                particlesContainer.appendChild(p);
            }
        }
        
        // Position milestones on the helix
        timelineMilestones.forEach(item => {
            const rungIndex = parseInt(item.getAttribute('data-rung') || 0);
            item.style.transform = `translateY(${rungIndex * rungSpacing}px) rotateY(${rungIndex * rotationPerRung}deg)`;
        });

        const firstRung = parseInt(timelineMilestones[0].getAttribute('data-rung'));
        const lastRung = parseInt(timelineMilestones[timelineMilestones.length - 1].getAttribute('data-rung'));
        
        // Calculate initial and final positions to center the active milestone
        const startY = -(firstRung * rungSpacing) + (window.innerHeight / 2);
        const startRot = -(firstRung * rotationPerRung);
        const endY = -(lastRung * rungSpacing) + (window.innerHeight / 2);
        const endRot = -(lastRung * rotationPerRung);

        // Set initial positions
        gsap.set(crystalHelix, { y: startY, rotationY: startRot });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".crystal-timeline",
                start: "top top",
                end: "bottom bottom",
                scrub: 1.5,
                pin: ".crystal-viewport",
                anticipatePin: 1
            }
        });

        // Animate helix rotation and vertical movement
        tl.to(crystalHelix, {
            y: endY,
            rotationY: endRot,
            ease: "none",
            onUpdate: function() {
                const progress = this.progress();
                const currentRung = firstRung + progress * (lastRung - firstRung);
                
                timelineMilestones.forEach(item => {
                    const rungIndex = parseInt(item.getAttribute('data-rung'));
                    // Activate milestone if it is close to the center front
                    if (Math.abs(currentRung - rungIndex) < 2.5) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }
        }, 0);

        // Initialize Spotlight Tracking for Timeline Cards (Tilt removed)
        const timelineCards = document.querySelectorAll('.crystal-card');

        timelineCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }


    // Stats Section Scroll Reveal & Counter Animation
    let statsRevealTween;

    ScrollTrigger.create({
        trigger: ".stats-section",
        start: "top 70%",
        onEnter: playStatsAnimation,
        onEnterBack: playStatsAnimation,
        onLeave: resetStatsAnimation,
        onLeaveBack: resetStatsAnimation
    });

    function playStatsAnimation() {
        if (statsRevealTween) statsRevealTween.kill();
        
        // Reset counters and styles first
        document.querySelectorAll('.stat-card .counter').forEach(counter => {
            counter.innerHTML = "0";
            counter.parentElement.classList.remove('counter-done');
        });

        gsap.fromTo('.stats-header', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", overwrite: "auto" });

        statsRevealTween = gsap.fromTo('.stat-card', 
            {
                y: 60,
                opacity: 0,
                rotationX: 10
            },
            {
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 1.2,
                stagger: 0.15,
                ease: "back.out(1.2)",
                overwrite: "auto",
                onStart: () => {
                    document.querySelectorAll('.stat-card .counter').forEach(counter => {
                        const target = parseFloat(counter.getAttribute('data-target'));
                        const isFloat = target % 1 !== 0;
                        
                        gsap.to(counter, {
                            innerHTML: target,
                            duration: 2.0,
                            ease: "power2.out",
                            snap: { innerHTML: isFloat ? 0.01 : 1 },
                            onUpdate: function() {
                                counter.innerHTML = isFloat ? Number(this.targets()[0].innerHTML).toFixed(2) : Math.round(this.targets()[0].innerHTML);
                            },
                            onComplete: function() {
                                counter.parentElement.classList.add('counter-done');
                            }
                        });
                    });
                }
            }
        );
    }

    function resetStatsAnimation() {
        if (statsRevealTween) statsRevealTween.kill();
        gsap.set('.stats-header', { opacity: 0, y: 20 });
        gsap.set('.stat-card', { opacity: 0, y: 60, rotationX: 10 });
        document.querySelectorAll('.stat-card .counter').forEach(counter => {
            gsap.killTweensOf(counter);
            counter.innerHTML = "0";
            counter.parentElement.classList.remove('counter-done');
        });
    }

    // Initialize 3D Tilt and Spotlight Tracking for Stats Cards
    const statCards = document.querySelectorAll('.stat-card');
    if (typeof VanillaTilt !== 'undefined' && statCards.length > 0) {
        VanillaTilt.init(statCards, {
            max: 5,
            speed: 1000,
            glare: false,
            perspective: 1200,
            transition: true,
            easing: "cubic-bezier(.03,.98,.52,.99)"
        });
    }

    statCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Ripple effect for .btn-read
    document.querySelectorAll('.btn-read').forEach(btn => {
        btn.addEventListener('click', function(e) {
            let ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            let rect = this.getBoundingClientRect();
            let x = e.clientX - rect.left;
            let y = e.clientY - rect.top;
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            setTimeout(() => { ripple.remove(); }, 600);
        });
    });

    // Interactive Section Entrance Reveal
    gsap.from('.interactive-container .diagram-wrapper', {
        scrollTrigger: {
            trigger: ".interactive-section",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        scale: 0.8,
        opacity: 0,
        rotationX: 15,
        duration: 1.5,
        ease: "power3.out"
    });

    gsap.from('.content-panel .section-label, .content-panel .content-title, .content-panel .content-desc, .content-panel .bullet-item, .content-panel .content-buttons', {
        scrollTrigger: {
            trigger: ".interactive-section",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "back.out(1.2)"
    });

    // Entire footer subtle 3D perspective as it enters
    gsap.fromTo('.footer-container, .footer-bottom', 
        { 
            y: 80, 
            rotateX: 10,
            transformPerspective: 1200
        },
        {
            y: 0,
            rotateX: 0,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".site-footer",
                start: "top 90%",
                toggleActions: "play none none none"
            }
        }
    );

    // Columns alternating reveal and float
    const cols = document.querySelectorAll('.footer-col');
    gsap.fromTo(cols,
        { 
            x: (i) => i % 2 === 0 ? -60 : 60,
            opacity: 0,
            z: -80
        },
        {
            x: 0,
            opacity: 1,
            z: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: "back.out(1.2)",
            scrollTrigger: {
                trigger: ".site-footer",
                start: "top 85%",
                toggleActions: "play none none none"
            }
        }
    );

    // Add in-view class for divider
    ScrollTrigger.create({
        trigger: ".site-footer",
        start: "top 80%",
        toggleClass: "in-view"
    });

    // Mouse Tracking and 3D Tilt for Footer
    const footerElement = document.querySelector('.site-footer');
    if (footerElement) {


        if (typeof VanillaTilt !== 'undefined') {
            VanillaTilt.init(footerElement, {
                max: 1.5,
                speed: 1500,
                perspective: 2000,
                transition: true,
                glare: false
            });
        }
    }



    // Label Interaction & Dynamic Content Update
    const doctrineData = {
        'Alignment': {
            title: 'Alignment',
            desc: 'Directing AI systems to human intent.',
            bullets: ['Value alignment', 'Reward modeling', 'Constitutional AI principles']
        },
        'Rigor': {
            title: 'Rigor',
            desc: 'Depth over hype; method over myth.',
            bullets: ['Reproducible evaluations', 'Causal checks > correlation', 'Ablations, not anecdotes']
        },
        'Universality': {
            title: 'Universality',
            desc: 'Designing systems that work for everyone.',
            bullets: ['Cross-cultural capabilities', 'Accessibility standards', 'Unbiased datasets']
        },
        'Interpretability': {
            title: 'Interpretability',
            desc: 'Know why, not just what.',
            bullets: ['Probe-able intermediates', 'Operator tools', 'Explanations on demand']
        },
        'Reliability': {
            title: 'Reliability',
            desc: 'Consistent performance under pressure.',
            bullets: ['Robust failure handling', 'High uptime architecture', 'Predictable latency']
        },
        'Human': {
            title: 'Human-in-the-loop',
            desc: 'Combining human judgment with AI scale.',
            bullets: ['Continuous feedback', 'Expert oversight', 'Safety interventions']
        }
    };

    const contentTitle = document.querySelector('.content-title');
    const contentDesc = document.querySelector('.content-desc');
    const contentBullets = document.querySelector('.content-bullets');
    const labels = document.querySelectorAll('.floating-label');
    const diagramCore = document.querySelector('.diagram-core');

    // Orbit Animation for Labels
    if (diagramCore && labels.length > 0) {
        const centerX = 300;
        const centerY = 300;

        labels.forEach(label => {
            const style = window.getComputedStyle(label);
            const left = parseFloat(style.left);
            const top = parseFloat(style.top);
            
            const dx = left - centerX;
            const dy = top - centerY;
            const radius = Math.sqrt(dx * dx + dy * dy);
            const initialAngle = Math.atan2(dy, dx);
            
            label.dataset.radius = radius;
            label.dataset.angle = initialAngle;
            
            label.style.left = '50%';
            label.style.top = '50%';
        });

        gsap.ticker.add((time) => {
            const speed = 0.15; // Slow orbit speed
            labels.forEach(label => {
                const r = parseFloat(label.dataset.radius);
                const a = parseFloat(label.dataset.angle) + (time * speed);
                const x = r * Math.cos(a);
                const y = r * Math.sin(a);
                label.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
            });
        });
    }

    labels.forEach(label => {
        label.addEventListener('click', () => {
            // Update active state visually
            labels.forEach(l => l.classList.remove('active'));
            label.classList.add('active');

            // Determine which label was clicked
            let labelId = '';
            if (label.classList.contains('label-alignment')) labelId = 'Alignment';
            else if (label.classList.contains('label-rigor')) labelId = 'Rigor';
            else if (label.classList.contains('label-universality')) labelId = 'Universality';
            else if (label.classList.contains('label-interpretability')) labelId = 'Interpretability';
            else if (label.classList.contains('label-reliability')) labelId = 'Reliability';
            else if (label.classList.contains('label-human')) labelId = 'Human';

            const data = doctrineData[labelId];

            if (data && contentTitle && contentDesc && contentBullets) {
                // Smoothly animate content out, update text, and animate back in
                gsap.to(['.content-title', '.content-desc', '.content-bullets', '.content-buttons'], {
                    opacity: 0,
                    y: -15,
                    duration: 0.25,
                    stagger: 0.05,
                    ease: "power2.in",
                    onComplete: () => {
                        contentTitle.innerText = data.title;
                        contentDesc.innerText = data.desc;
                        contentBullets.innerHTML = data.bullets.map(b => `<li class="bullet-item"><span class="dot"></span> ${b}</li>`).join('');
                        
                        gsap.fromTo(['.content-title', '.content-desc', '.content-bullets', '.content-buttons'], 
                            { opacity: 0, y: 15 },
                            { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power3.out" }
                        );
                    }
                });
            }
        });
    });

    // Initialize Testimonials
    initTestimonials();

    // Initialize Interactive World Map
    initWorldMap();

    // Liquid Pricing Cards Initialization
    const liquidCards = document.querySelectorAll('.liquid-card');
    if (typeof VanillaTilt !== 'undefined' && liquidCards.length > 0) {
        VanillaTilt.init(liquidCards, {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
            perspective: 1200,
            transition: true
        });

        liquidCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }

    // Scroll Animation for Pricing Cards
    gsap.from('.liquid-card', {
        scrollTrigger: {
            trigger: ".pricing-section",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 80,
        opacity: 0,
        rotationX: 15,
        duration: 1.2,
        stagger: 0.2,
        ease: "back.out(1.2)"
    });
    
    // Animate Pricing Feature Bullets (one by one)
    gsap.utils.toArray('.liquid-card').forEach(card => {
        gsap.from(card.querySelectorAll('.pricing-bullet'), {
            scrollTrigger: {
                trigger: card,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            x: -20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            delay: 0.5,
            ease: "power2.out"
        });
    });

    // API Playground Initialization
    const apiPanels = document.querySelectorAll('.api-panel');
    if (typeof VanillaTilt !== 'undefined' && apiPanels.length > 0) {
        VanillaTilt.init(apiPanels, {
            max: 3,
            speed: 500,
            glare: true,
            "max-glare": 0.2,
            perspective: 1500,
            transition: true
        });
    }

    // Team Section Initialization
    const teamCards = document.querySelectorAll('.team-card');
    if (typeof VanillaTilt !== 'undefined' && teamCards.length > 0) {
        VanillaTilt.init(teamCards, {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
            perspective: 1200,
            transition: true
        });
    }

    // Scroll Animation for Team Cards
    gsap.from('.team-card', {
        scrollTrigger: {
            trigger: ".team-section",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 100,
        opacity: 0,
        rotationX: 15,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Careers Section Initialization
    const careersTiltElements = document.querySelectorAll('.stat-item, .journey-node, .job-card, .perk-card, .join-cta-card');
    if (typeof VanillaTilt !== 'undefined' && careersTiltElements.length > 0) {
        VanillaTilt.init(careersTiltElements, {
            speed: 400,
            transition: true
        });
    }

    // Careers Stats Counter Animation
    const statNums = document.querySelectorAll('.stat-num');
    if (statNums.length > 0) {
        ScrollTrigger.create({
            trigger: ".careers-stats",
            start: "top 85%",
            once: true,
            onEnter: () => {
                statNums.forEach(stat => {
                    const target = parseFloat(stat.getAttribute('data-target'));
                    gsap.to({val: 0}, {
                        val: target,
                        duration: 2,
                        ease: "power3.out",
                        onUpdate: function() {
                            stat.innerText = Math.round(this.targets()[0].val);
                        }
                    });
                });
            }
        });
        
        gsap.from('.stat-item', {
            scrollTrigger: {
                trigger: ".careers-stats",
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "back.out(1.5)"
        });
    }

    // Hiring Journey Animation
    if (document.querySelector('.hiring-journey')) {
        gsap.to('.journey-line-fill', {
            scrollTrigger: {
                trigger: ".hiring-journey",
                start: "top 60%",
                toggleActions: "play none none none"
            },
            width: "100%",
            duration: 1.5,
            ease: "power2.inOut"
        });
        
        gsap.from('.journey-node', {
            scrollTrigger: {
                trigger: ".hiring-journey",
                start: "top 60%",
                toggleActions: "play none none none"
            },
            y: 20,
            opacity: 0,
            scale: 0.8,
            duration: 0.6,
            stagger: 0.15,
            ease: "back.out(1.5)"
        });
    }

    // Job Cards Animation
    gsap.from('.job-card', {
        scrollTrigger: {
            trigger: ".talent-hub",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out"
    });

    // Perks Animation
    gsap.from('.perk-card', {
        scrollTrigger: {
            trigger: ".perks-section",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.05,
        ease: "back.out(1.2)"
    });

    // Join CTA Animation
    gsap.from('.join-cta-card', {
        scrollTrigger: {
            trigger: ".join-cta-container",
            start: "top 85%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        rotationX: 10,
        duration: 1.2,
        ease: "power3.out"
    });

    // Scroll Animation for API Panels
    gsap.from('.api-panel', {
        scrollTrigger: {
            trigger: ".api-playground-section",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 60,
        opacity: 0,
        rotationX: 10,
        duration: 1.2,
        stagger: 0.15,
        ease: "back.out(1.2)"
    });

    // Language Tabs Switching Logic
    const langTabs = document.querySelectorAll('.lang-tab');
    const tabIndicator = document.querySelector('.tab-indicator');
    
    if (langTabs.length > 0 && tabIndicator) {
        function updateTabIndicator(activeTab) {
            tabIndicator.style.width = activeTab.offsetWidth + 'px';
            tabIndicator.style.left = activeTab.offsetLeft + 'px';
        }
        
        // Initial set
        const activeTab = document.querySelector('.lang-tab.active');
        if (activeTab) {
            // Need a slight delay to ensure fonts/layout are ready
            setTimeout(() => updateTabIndicator(activeTab), 100);
        }

        langTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                langTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                updateTabIndicator(tab);
                
                // Animate code content fade
                gsap.fromTo('#request-code', 
                    { opacity: 0, y: 10 },
                    { opacity: 1, y: 0, duration: 0.4 }
                );
            });
        });
    }

    // Run API Button Animation
    const runApiBtn = document.getElementById('run-api-btn');
    if (runApiBtn) {
        runApiBtn.addEventListener('click', () => {
            const streamContainer = document.getElementById('response-content');
            const resStatus = document.getElementById('res-status');
            const resTime = document.getElementById('res-time');
            const resTokens = document.getElementById('res-tokens');
            
            // Reset
            streamContainer.innerHTML = '<span class="cursor-blink"></span>';
            resStatus.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> <span class="val">Running</span>';
            resStatus.classList.remove('status-ok');
            resTime.innerText = '--';
            resTokens.innerText = '--';
            
            const dummyResponse = '{\n  "id": "cmpl-arete-001",\n  "object": "text_completion",\n  "created": 1784562000,\n  "model": "arete-pro",\n  "choices": [\n    {\n      "text": "Mechanistic interpretability is the study of reverse-engineering neural networks, understanding them not just as black boxes, but as comprehensible algorithms written in the weights of the network. We aim to find the underlying mechanisms that cause a model to produce its outputs.",\n      "index": 0,\n      "logprobs": null,\n      "finish_reason": "stop"\n    }\n  ],\n  "usage": {\n    "prompt_tokens": 12,\n    "completion_tokens": 42,\n    "total_tokens": 54\n  }\n}';
            
            let i = 0;
            const typeWriter = setInterval(() => {
                if (i < dummyResponse.length) {
                    let char = dummyResponse.charAt(i);
                    // Simple syntax highlighting for JSON
                    if (char === '"') {
                        // finding the end of the string
                        let end = dummyResponse.indexOf('"', i + 1);
                        if(end !== -1) {
                            let str = dummyResponse.substring(i, end + 1);
                            let span = document.createElement('span');
                            span.className = str.includes(':') ? 'keyword' : 'string';
                            span.innerText = str;
                            streamContainer.insertBefore(span, streamContainer.querySelector('.cursor-blink'));
                            i = end + 1;
                            return;
                        }
                    }
                    
                    let textNode = document.createTextNode(char);
                    streamContainer.insertBefore(textNode, streamContainer.querySelector('.cursor-blink'));
                    i++;
                } else {
                    clearInterval(typeWriter);
                    resStatus.innerHTML = '<i class="ri-check-line"></i> <span class="val">200 OK</span>';
                    resStatus.classList.add('status-ok');
                    
                    // Animate metrics rolling up
                    gsap.to({val: 0}, {
                        val: 112, 
                        duration: 1, 
                        onUpdate: function() { resTime.innerText = Math.round(this.targets()[0].val) + 'ms'; }
                    });
                    gsap.to({val: 0}, {
                        val: 54, 
                        duration: 1, 
                        onUpdate: function() { resTokens.innerText = Math.round(this.targets()[0].val); }
                    });
                }
            }, 10); // typing speed
        });
    }
}

// Global Particles System
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    window.addEventListener('resize', resize);
    resize();
    
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.5 + 0.5,
            dx: (Math.random() - 0.5) * 0.3,
            dy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random(),
            da: (Math.random() - 0.5) * 0.015
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.x += p.dx;
            p.y += p.dy;
            p.alpha += p.da;
            if (p.alpha <= 0 || p.alpha >= 0.8) p.da = -p.da;
            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 240, 255, ${Math.max(0, p.alpha)})`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// Testimonials Initialization
function initTestimonials() {
    const carousel = document.querySelector('.testimonials-carousel');
    if (!carousel) return;

    // Clone cards for infinite loop
    const cards = Array.from(carousel.children);
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        carousel.appendChild(clone);
    });

    // 3D Tilt for cards
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(testimonialCards, {
            max: 8,
            speed: 1000,
            glare: false,
            perspective: 1200,
            transition: true,
            easing: "cubic-bezier(.03,.98,.52,.99)"
        });
    }

    // Interactive card properties (mouse tracking and click)
    testimonialCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });

        // Click to expand
        card.addEventListener('click', () => {
            // Remove expanded from all other cards
            testimonialCards.forEach(c => {
                if (c !== card) c.classList.remove('expanded');
            });
            card.classList.toggle('expanded');
        });
    });

    // Staggered entrance animation using ScrollTrigger
    gsap.from('.testimonial-card', {
        scrollTrigger: {
            trigger: ".testimonials-section",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 60,
        opacity: 0,
        rotationX: 15,
        duration: 1.2,
        stagger: 0.1,
        ease: "back.out(1.2)"
    });
}

// Interactive World Map Initialization
function initWorldMap() {
    const globeContainer = document.getElementById('globeViz');
    if (!globeContainer || typeof Globe === 'undefined') return;

    // Define some major tech hubs
    const nodes = [
        { lat: 35.6762, lng: 139.6503, name: 'Tokyo Node', desc: 'Primary Asian compute cluster', lat_ms: '12ms', bw: '1.2 Tbps' },
        { lat: 37.7749, lng: -122.4194, name: 'San Francisco', desc: 'Global AI Research HQ', lat_ms: '8ms', bw: '5.4 Tbps' },
        { lat: 51.5074, lng: -0.1278, name: 'London Core', desc: 'European Data Center', lat_ms: '18ms', bw: '2.1 Tbps' },
        { lat: 1.3521, lng: 103.8198, name: 'Singapore Relay', desc: 'SEA Network Backbone', lat_ms: '22ms', bw: '0.8 Tbps' },
        { lat: -33.8688, lng: 151.2093, name: 'Sydney Hub', desc: 'Oceania Processing Center', lat_ms: '45ms', bw: '0.5 Tbps' },
        { lat: 40.7128, lng: -74.0060, name: 'New York', desc: 'Financial Data Node', lat_ms: '10ms', bw: '3.3 Tbps' },
        { lat: 48.8566, lng: 2.3522, name: 'Paris', desc: 'EU Compliance & Security', lat_ms: '20ms', bw: '1.8 Tbps' }
    ];

    // Generate arcs connecting nodes
    const arcsData = [];
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            if (Math.random() > 0.4) {
                arcsData.push({
                    startLat: nodes[i].lat,
                    startLng: nodes[i].lng,
                    endLat: nodes[j].lat,
                    endLng: nodes[j].lng,
                    color: [['#00f0ff', '#7000ff', '#ffffff'][Math.floor(Math.random()*3)], 'transparent']
                });
            }
        }
    }

    let hoverCountry = null;

    const world = Globe()(globeContainer)
        .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
        .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
        .backgroundColor('rgba(0,0,0,0)')
        .arcsData(arcsData)
        .arcColor('color')
        .arcDashLength(0.4)
        .arcDashGap(4)
        .arcDashInitialGap(() => Math.random() * 5)
        .arcDashAnimateTime(3000)
        .pointsData(nodes)
        .pointColor(() => '#00f0ff')
        .pointAltitude(0.05)
        .pointRadius(0.5)
        .ringsData(nodes)
        .ringColor(() => '#00f0ff')
        .ringMaxRadius(3)
        .ringPropagationSpeed(1)
        .ringRepeatPeriod(1000)
        .onPointClick((point) => {
            const card = document.getElementById('globe-info-card');
            if(card) {
                document.getElementById('g-card-title').textContent = point.name;
                document.getElementById('g-card-desc').textContent = point.desc;
                document.getElementById('g-card-lat').textContent = point.lat_ms;
                document.getElementById('g-card-bw').textContent = point.bw;
                card.classList.remove('visible');
                setTimeout(() => card.classList.add('visible'), 50);
            }
            world.pointOfView({ lat: point.lat, lng: point.lng, altitude: 1.5 }, 1000);
        });

    // Load Country Polygons for hover highlights
    fetch('https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson')
        .then(res => res.json())
        .then(countries => {
            world.polygonsData(countries.features)
                .polygonCapColor(feat => feat === hoverCountry ? 'rgba(0, 240, 255, 0.4)' : 'rgba(255, 255, 255, 0)')
                .polygonSideColor(() => 'rgba(0, 240, 255, 0.05)')
                .polygonStrokeColor(() => 'rgba(0, 240, 255, 0.2)')
                .onPolygonHover(hoverD => {
                    hoverCountry = hoverD;
                    world.polygonCapColor(world.polygonCapColor());
                });
        });

    world.controls().autoRotate = true;
    world.controls().autoRotateSpeed = 0.5; // Slow continuous rotation
    world.controls().enableZoom = true;
    
    // Custom Lighting and Clouds for Premium realistic feel
    setTimeout(() => {
        const scene = world.scene();
        if(scene && typeof THREE !== 'undefined') {
            // Realistic lighting
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
            scene.add(ambientLight);
            
            const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
            sunLight.position.set(-200, 50, 200);
            scene.add(sunLight);

            // Add atmospheric blue glow
            const globeRadius = world.getGlobeRadius();
            
            // Add clouds
            const CLOUDS_IMG_URL = 'https://unpkg.com/three-globe/example/img/earth-clouds10k.png';
            new THREE.TextureLoader().load(CLOUDS_IMG_URL, cloudsTexture => {
                const clouds = new THREE.Mesh(
                    new THREE.SphereGeometry(globeRadius * 1.012, 72, 72),
                    new THREE.MeshPhongMaterial({ 
                        map: cloudsTexture, 
                        transparent: true, 
                        opacity: 0.6, 
                        blending: THREE.AdditiveBlending, 
                        side: THREE.DoubleSide 
                    })
                );
                scene.add(clouds);
                
                // Cloud rotation loop
                (function rotateClouds() {
                    clouds.rotation.y += -0.0005;
                    requestAnimationFrame(rotateClouds);
                })();
            });

            // Add glowing orbital ring
            const ringGeo = new THREE.RingGeometry(globeRadius * 1.3, globeRadius * 1.31, 64);
            const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.15, side: THREE.DoubleSide });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.rotation.x = Math.PI / 2;
            scene.add(ring);
        }
    }, 1000); // delay to ensure scene is built

    // Scroll reveal animation
    gsap.from('.world-map-section .map-header', {
        scrollTrigger: {
            trigger: ".world-map-section",
            start: "top 80%",
        },
        y: 40, opacity: 0, duration: 1, ease: "power3.out"
    });
    
    gsap.from('.globe-wrapper', {
        scrollTrigger: {
            trigger: ".world-map-section",
            start: "top 70%",
        },
        scale: 0.8, opacity: 0, duration: 1.5, ease: "back.out(1.2)"
    });

    // Close info card on clicking outside
    globeContainer.addEventListener('click', (e) => {
        if(e.target.tagName.toLowerCase() === 'canvas') {
            const card = document.getElementById('globe-info-card');
            if (card && card.classList.contains('visible')) {
                card.classList.remove('visible');
            }
        }
    });
}

