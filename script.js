// Smooth cursor following effect with particle trail
document.addEventListener('DOMContentLoaded', function () {
    const cursorFollower = document.querySelector('.cursor-follower');
    const cursorDot = document.querySelector('.cursor-dot');

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    let dotX = 0;
    let dotY = 0;

    // Particle trail variables
    const particles = [];
    const particleCount = 2; // Number of particles per frame
    const colors = [
        '#6366f1', '#ec4899', '#8b5cf6', '#3b82f6',
        '#10b981', '#f59e0b', '#ef4444', '#06b6d4',
        '#f97316', '#84cc16'
    ];

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Create particles at cursor position
        createParticles(e.clientX, e.clientY);
    });

    // Create particle trail
    function createParticles(x, y) {
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'cursor-particle';

            // Random properties
            const size = Math.random() * 8 + 3; // 3-11px
            const color = colors[Math.floor(Math.random() * colors.length)];
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 2 + 1;
            const life = Math.random() * 60 + 40; // 40-100 frames

            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.background = color;

            document.body.appendChild(particle);

            particles.push({
                element: particle,
                x: x,
                y: y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: life,
                maxLife: life,
                size: size
            });
        }
    }

    // Animate particles
    function animateParticles() {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];

            // Update position
            p.x += p.vx;
            p.y += p.vy;
            p.life--;

            // Apply gravity
            p.vy += 0.1;

            // Update element
            const opacity = p.life / p.maxLife;
            const scale = opacity;

            p.element.style.left = p.x + 'px';
            p.element.style.top = p.y + 'px';
            p.element.style.opacity = opacity;
            p.element.style.transform = `translate(-50%, -50%) scale(${scale})`;

            // Remove dead particles
            if (p.life <= 0) {
                p.element.remove();
                particles.splice(i, 1);
            }
        }
    }

    // Animate cursor follower with smooth lag effect
    function animateCursor() {
        // Smooth following with easing
        const speed = 0.15;
        followerX += (mouseX - followerX) * speed;
        followerY += (mouseY - followerY) * speed;

        // Faster dot
        const dotSpeed = 0.25;
        dotX += (mouseX - dotX) * dotSpeed;
        dotY += (mouseY - dotY) * dotSpeed;

        if (cursorFollower) {
            cursorFollower.style.left = followerX + 'px';
            cursorFollower.style.top = followerY + 'px';
        }

        if (cursorDot) {
            cursorDot.style.left = dotX + 'px';
            cursorDot.style.top = dotY + 'px';
        }

        // Animate particles
        animateParticles();

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Form submission handler
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Scroll reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animateOnScroll = document.querySelectorAll('.team-member, .project-card, .cv-card, .feature-card');
    animateOnScroll.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .team-member, .cv-card');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursorDot) {
                cursorDot.style.width = '40px';
                cursorDot.style.height = '40px';
                cursorDot.style.background = 'rgba(99, 102, 241, 0.2)';
                cursorDot.style.border = '2px solid #6366f1';
            }
            if (cursorFollower) {
                cursorFollower.style.width = '500px';
                cursorFollower.style.height = '500px';
            }
        });

        el.addEventListener('mouseleave', () => {
            if (cursorDot) {
                cursorDot.style.width = '8px';
                cursorDot.style.height = '8px';
                cursorDot.style.background = '#6366f1';
                cursorDot.style.border = 'none';
            }
            if (cursorFollower) {
                cursorFollower.style.width = '400px';
                cursorFollower.style.height = '400px';
            }
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add active state to navigation on scroll
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.querySelector('.theme-icon');

    // Check for saved theme preference or default to dark
    const currentTheme = localStorage.getItem('theme') || 'dark';
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');

        if (document.body.classList.contains('light-theme')) {
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'dark');
        }
    });

    // Project Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all') {
                    card.classList.remove('hidden');
                } else {
                    const categories = card.getAttribute('data-category');
                    if (categories.includes(filterValue)) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
        });
    });

    // Project Modal Data
    const projectData = {
        ecommerce: {
            title: 'E-Commerce Platform',
            tags: ['Web App', 'React', 'Node.js', 'PostgreSQL'],
            description: 'A comprehensive e-commerce solution built with modern technologies.',
            overview: 'This project features a fully responsive online shopping platform with real-time inventory management, advanced product filtering, secure payment integration, and an intuitive admin dashboard.',
            features: [
                'Real-time inventory tracking and updates',
                'Advanced search and filtering system',
                'Secure payment gateway integration (Stripe)',
                'Customer review and rating system',
                'Admin dashboard with analytics',
                'Mobile-first responsive design',
                'Shopping cart with local storage persistence'
            ],
            technologies: [
                'Frontend: React, Redux, Tailwind CSS',
                'Backend: Node.js, Express.js',
                'Database: PostgreSQL',
                'Payment: Stripe API',
                'Deployment: AWS, Docker'
            ],
            results: 'The platform successfully handles 10,000+ daily active users with 99.9% uptime. Conversion rate increased by 35% compared to the previous solution.'
        },
        fitness: {
            title: 'Fitness Tracking App',
            tags: ['Mobile', 'Design', 'UI/UX', 'Gamification'],
            description: 'An engaging mobile app design that motivates users to achieve their fitness goals.',
            overview: 'This fitness app combines beautiful design with gamification elements to create an engaging user experience that keeps users motivated and on track with their health journey.',
            features: [
                'Personalized workout plans',
                'Progress tracking with visual charts',
                'Achievement badges and rewards',
                'Social challenges with friends',
                'Nutrition tracking and meal planning',
                'Integration with wearable devices',
                'Custom reminder notifications'
            ],
            technologies: [
                'Design: Figma, Adobe XD',
                'Prototyping: Principle, Framer',
                'User Testing: UserTesting.com',
                'Animation: After Effects'
            ],
            results: 'User engagement increased by 60% after implementing gamification features. App Store rating: 4.8/5 stars with over 50,000 downloads.'
        },
        analytics: {
            title: 'Analytics Dashboard',
            tags: ['Dashboard', 'Analytics', 'Data Viz', 'Real-time'],
            description: 'A powerful data visualization platform for comprehensive business insights.',
            overview: 'An enterprise-grade analytics dashboard that provides real-time insights into business metrics with customizable widgets, interactive charts, and automated reporting capabilities.',
            features: [
                'Real-time data updates via WebSocket',
                'Customizable dashboard widgets',
                'Interactive data visualizations',
                'Automated report generation',
                'Multi-user collaboration',
                'Export to PDF, Excel, CSV',
                'Role-based access control'
            ],
            technologies: [
                'Frontend: React, D3.js, Chart.js',
                'Backend: Python, FastAPI',
                'Database: MongoDB, Redis',
                'Real-time: Socket.io',
                'Cloud: Google Cloud Platform'
            ],
            results: 'Reduced reporting time by 75%. Now serving 500+ enterprise clients with real-time data processing of 1M+ events per day.'
        },
        projectmgmt: {
            title: 'Project Management Tool',
            tags: ['SaaS', 'Full Stack', 'Collaboration', 'Real-time'],
            description: 'A collaborative workspace for modern teams to manage projects efficiently.',
            overview: 'An all-in-one project management solution that combines task management, team communication, file sharing, and progress tracking in a clean, intuitive interface.',
            features: [
                'Kanban and Gantt chart views',
                'Real-time team collaboration',
                'File sharing and document management',
                'Time tracking and reporting',
                'Custom workflows and automation',
                'Integration with Slack, GitHub, Jira',
                'Mobile apps for iOS and Android'
            ],
            technologies: [
                'Frontend: Next.js, TypeScript',
                'Backend: Node.js, GraphQL',
                'Database: PostgreSQL, Redis',
                'Real-time: WebSocket, Pusher',
                'Cloud: AWS (EC2, S3, CloudFront)'
            ],
            results: 'Adopted by 200+ companies. Improved team productivity by 40% on average. Processing 500K+ tasks monthly across all workspaces.'
        }
    };
});

// Modal Functions (global scope for onclick attributes)
function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const project = projectData[projectId];

    if (!project) return;

    modalBody.innerHTML = `
        <h2 class="modal-project-title">${project.title}</h2>
        <div class="modal-project-tags">
            ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="modal-project-image">
            <span class="placeholder-text">Project Screenshot</span>
        </div>
        
        <div class="modal-section">
            <h3>Overview</h3>
            <p>${project.overview}</p>
        </div>
        
        <div class="modal-section">
            <h3>Key Features</h3>
            <ul>
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>Technologies Used</h3>
            <ul>
                ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>Results & Impact</h3>
            <p>${project.results}</p>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});
