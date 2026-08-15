/* ============================================================
   NAVOD NS — PORTFOLIO SCRIPT
   Organized into clearly labeled sections. Scroll down to
   "ADD / EDIT YOUR PROJECTS HERE" to manage your project list.
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* =========================
       PRELOADER
    ========================= */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('loaded');
        }, 300);
    });
    // Fallback in case the load event already fired
    setTimeout(function () {
        preloader.classList.add('loaded');
    }, 2000);

    /* =========================
       SCROLL ANIMATIONS (AOS)
    ========================= */
    if (window.AOS) {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 60
        });
    }

    /* =========================
       NAVBAR SCROLL EFFECT
    ========================= */
    const navbar = document.getElementById('navbar');
    function updateNavbarState() {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    updateNavbarState();
    window.addEventListener('scroll', updateNavbarState);

    /* =========================
       MOBILE MENU
    ========================= */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMobileMenu() {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburgerBtn.classList.toggle('open', isOpen);
        hamburgerBtn.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    hamburgerBtn.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            mobileMenu.classList.remove('open');
            hamburgerBtn.classList.remove('open');
            hamburgerBtn.setAttribute('aria-expanded', false);
            document.body.style.overflow = '';
        });
    });

    /* =========================
       ACTIVE NAVIGATION LINK ON SCROLL
    ========================= */
    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');

    function updateActiveNavLink() {
        let currentSectionId = '';
        const scrollPos = window.scrollY + 140;

        sections.forEach(function (section) {
            if (scrollPos >= section.offsetTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinkEls.forEach(function (link) {
            link.classList.toggle('active-link', link.dataset.section === currentSectionId);
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink();

    /* =========================
       HERO TEXT ANIMATION (rotating words)
    ========================= */
    const heroWords = ['DESIGN', 'CODE', 'CREATE', 'BUILD'];
    const heroRotatorWord = document.getElementById('heroRotatorWord');
    let heroWordIndex = 0;

    function cycleHeroWord() {
        heroRotatorWord.style.opacity = '0';
        heroRotatorWord.style.transform = 'translateY(10px)';

        setTimeout(function () {
            heroWordIndex = (heroWordIndex + 1) % heroWords.length;
            heroRotatorWord.textContent = heroWords[heroWordIndex];
            heroRotatorWord.style.transform = 'translateY(-10px)';

            requestAnimationFrame(function () {
                heroRotatorWord.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                heroRotatorWord.style.opacity = '1';
                heroRotatorWord.style.transform = 'translateY(0)';
            });
        }, 400);
    }

    if (heroRotatorWord) {
        heroRotatorWord.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        setInterval(cycleHeroWord, 2400);
    }

    /* =========================
       MOUSE GLOW (desktop only)
    ========================= */
    const cursorGlow = document.getElementById('cursorGlow');
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    if (cursorGlow && !isTouchDevice) {
        window.addEventListener('mousemove', function (e) {
            cursorGlow.classList.add('active');
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
        window.addEventListener('mouseleave', function () {
            cursorGlow.classList.remove('active');
        });
    }

    /* =========================
       HERO PARTICLE / NETWORK BACKGROUND
    ========================= */
    const heroCanvas = document.getElementById('heroCanvas');
    if (heroCanvas) {
        const ctx = heroCanvas.getContext('2d');
        let particles = [];
        const isMobileScreen = window.innerWidth < 768;
        const particleCount = isMobileScreen ? 26 : 60;
        const maxLineDistance = 140;

        function resizeCanvas() {
            heroCanvas.width = heroCanvas.parentElement.offsetWidth;
            heroCanvas.height = heroCanvas.parentElement.offsetHeight;
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * heroCanvas.width,
                    y: Math.random() * heroCanvas.height,
                    vx: (Math.random() - 0.5) * 0.35,
                    vy: (Math.random() - 0.5) * 0.35,
                    radius: Math.random() * 1.6 + 0.6
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);

            // Draw connecting lines between nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < maxLineDistance) {
                        ctx.strokeStyle = 'rgba(59, 130, 246, ' + (1 - dist / maxLineDistance) * 0.25 + ')';
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw and move particles
            particles.forEach(function (p) {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 193, 7, 0.55)';
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > heroCanvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > heroCanvas.height) p.vy *= -1;
            });

            requestAnimationFrame(drawParticles);
        }

        resizeCanvas();
        createParticles();
        drawParticles();

        let resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                resizeCanvas();
                createParticles();
            }, 250);
        });
    }

    /* =========================
       ABOUT — ANIMATED STAT COUNTERS
    ========================= */
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCount(el) {
        const target = parseInt(el.dataset.count, 10);
        const duration = 1400;
        const startTime = performance.now();

        function tick(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                el.textContent = target;
            }
        }
        requestAnimationFrame(tick);
    }

    const statObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) {
        statObserver.observe(el);
    });

    /* ========================================
       ADD / EDIT YOUR PROJECTS HERE
       ----------------------------------------
       Each project is one object in this array.
       Fields:
         title       - project name (text)
         category    - used for filtering (e.g. "Web", "Graphic Design")
         image       - path to a thumbnail image (jpg/png/webp)
         video       - OPTIONAL path to a preview video (mp4). Leave "" if none.
         description - short description shown on the card + modal
         tools       - array of tools/technologies used
         link        - "View Project" button URL
         github      - OPTIONAL GitHub repo URL. Leave "" to hide the button.

       To add a new project: copy one object below, edit the
       fields, and add a comma after the previous one.
       You do NOT need to touch the HTML or CSS.
    ======================================== */
    const projects = [
        {
            title: 'Portfolio Website',
            category: 'Web',
            image: 'images/projects/project1.jpg',
            video: '',
            description: 'A personal portfolio website built from scratch with HTML, CSS and JavaScript, featuring glassmorphism UI and smooth scroll animations.',
            tools: ['HTML', 'CSS', 'JavaScript'],
            link: '#',
            github: '#'
        },
        {
            title: 'Brand Identity Concept',
            category: 'Graphic Design',
            image: 'images/projects/project2.jpg',
            video: '',
            description: 'A visual identity concept including logo design, color system and social media templates for a fictional brand.',
            tools: ['Photoshop', 'Illustrator'],
            link: '#',
            github: ''
        },
        {
            title: 'Cinematic Travel Edit',
            category: 'Video',
            image: 'images/projects/project3.jpg',
            video: '',
            description: 'A short cinematic travel video edited with color grading, sound design and smooth transitions.',
            tools: ['Premiere Pro', 'After Effects'],
            link: '#',
            github: ''
        },
        {
            title: 'Animated Logo Reveal',
            category: 'Motion Graphics',
            image: 'images/projects/project4.jpg',
            video: '',
            description: 'A short motion graphics piece animating a logo reveal for a brand intro sequence.',
            tools: ['After Effects'],
            link: '#',
            github: ''
        },
        {
            title: 'Smart Plant Monitor',
            category: 'Electronics',
            image: 'images/projects/project5.jpg',
            video: '',
            description: 'An ESP8266-based sensor system that monitors soil moisture and sends alerts, built for a home electronics project.',
            tools: ['Arduino', 'ESP8266', 'C++'],
            link: '#',
            github: '#'
        },
        {
            title: 'Product Photography Set',
            category: 'Graphic Design',
            image: 'images/projects/project6.jpg',
            video: '',
            description: 'A studio-style product photography set with post-processing and clean composition for an online store.',
            tools: ['Photography', 'Photoshop'],
            link: '#',
            github: ''
        }
    ];
    /* ======= END OF PROJECT DATA ======= */


    /* =========================
       PROJECT RENDERING
    ========================= */
    const projectGrid = document.getElementById('projectGrid');
    const projectFilters = document.getElementById('projectFilters');

    function buildMediaMarkup(project) {
        if (project.video) {
            return '<video src="' + project.video + '" muted loop playsinline preload="metadata" ' +
                'onmouseover="this.play()" onmouseout="this.pause()"></video>';
        }
        return '<img src="' + project.image + '" alt="' + project.title + '" loading="lazy" ' +
            'onerror="this.parentElement.innerHTML=\'<div class=&quot;project-media-fallback&quot;><i class=&quot;fa-solid fa-image&quot;></i></div>\'">';
    }

    function renderProjectCards(list) {
        projectGrid.innerHTML = '';

        list.forEach(function (project, index) {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.dataset.category = project.category;
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-aos-delay', String((index % 3) * 100));

            card.innerHTML =
                '<div class="project-media">' +
                    buildMediaMarkup(project) +
                    '<span class="project-category-tag">' + project.category + '</span>' +
                '</div>' +
                '<div class="project-body">' +
                    '<h3 class="project-title">' + project.title + '</h3>' +
                    '<p class="project-desc">' + project.description + '</p>' +
                    '<span class="project-link">View Details <i class="fa-solid fa-arrow-up-right-from-square"></i></span>' +
                '</div>';

            card.addEventListener('click', function () {
                openProjectModal(project);
            });

            projectGrid.appendChild(card);
        });

        if (window.AOS) AOS.refreshHard();
    }

    function renderFilterButtons() {
        const categories = ['All'];
        projects.forEach(function (p) {
            if (categories.indexOf(p.category) === -1) categories.push(p.category);
        });

        projectFilters.innerHTML = '';
        categories.forEach(function (cat, i) {
            const btn = document.createElement('button');
            btn.className = 'filter-btn' + (i === 0 ? ' active' : '');
            btn.textContent = cat;
            btn.dataset.filter = cat;
            btn.addEventListener('click', function () {
                document.querySelectorAll('.filter-btn').forEach(function (b) {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
                filterProjects(cat);
            });
            projectFilters.appendChild(btn);
        });
    }

    /* =========================
       PROJECT FILTERING
    ========================= */
    function filterProjects(category) {
        const cards = document.querySelectorAll('.project-card');
        cards.forEach(function (card) {
            const matches = category === 'All' || card.dataset.category === category;
            card.classList.toggle('hide', !matches);
        });
    }

    renderFilterButtons();
    renderProjectCards(projects);

    /* =========================
       PROJECT MODAL
    ========================= */
    const projectModal = document.getElementById('projectModal');
    const projectModalBackdrop = document.getElementById('projectModalBackdrop');
    const projectModalClose = document.getElementById('projectModalClose');
    const projectModalMedia = document.getElementById('projectModalMedia');
    const projectModalCategory = document.getElementById('projectModalCategory');
    const projectModalTitle = document.getElementById('projectModalTitle');
    const projectModalDescription = document.getElementById('projectModalDescription');
    const projectModalTools = document.getElementById('projectModalTools');
    const projectModalLink = document.getElementById('projectModalLink');
    const projectModalGithub = document.getElementById('projectModalGithub');

    function openProjectModal(project) {
        projectModalMedia.innerHTML = buildMediaMarkup(project);
        projectModalCategory.textContent = project.category;
        projectModalTitle.textContent = project.title;
        projectModalDescription.textContent = project.description;

        projectModalTools.innerHTML = '';
        project.tools.forEach(function (tool) {
            const span = document.createElement('span');
            span.textContent = tool;
            projectModalTools.appendChild(span);
        });

        projectModalLink.href = project.link || '#';
        if (project.github) {
            projectModalGithub.href = project.github;
            projectModalGithub.style.display = 'inline-flex';
        } else {
            projectModalGithub.style.display = 'none';
        }

        projectModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        projectModal.classList.remove('open');
        document.body.style.overflow = '';
    }

    projectModalClose.addEventListener('click', closeProjectModal);
    projectModalBackdrop.addEventListener('click', closeProjectModal);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeProjectModal();
    });

    /* =========================
       CONTACT FORM
       This form has no backend yet. To connect a real service:
         1. Sign up for Formspree (formspree.io) or EmailJS (emailjs.com)
         2. Replace the code inside this submit handler with their
            recommended snippet, OR add an "action" attribute to the
            <form> tag in index.html and remove preventDefault() below.
    ========================= */
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Placeholder behaviour until a form service is connected.
            formStatus.textContent = 'Thanks! This form is not connected to a service yet — see the comment in js/script.js.';
            contactForm.reset();
        });
    }

    /* =========================
       FOOTER YEAR
    ========================= */
    const footerYear = document.getElementById('footerYear');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    /* =========================
       BACK TO TOP BUTTON
    ========================= */
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function () {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

});
