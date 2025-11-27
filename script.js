// ===== Loading Screen =====
const loader = document.getElementById('loader');
const body = document.body;
let loadProgress = 0;

// Simulate loading progress
const loadingInterval = setInterval(() => {
    loadProgress += Math.random() * 15;
    if (loadProgress >= 100) {
        loadProgress = 100;
        clearInterval(loadingInterval);
        
        setTimeout(() => {
            loader.classList.add('hidden');
            body.classList.add('loaded');
            setTimeout(() => {
                loader.style.display = 'none';
                initAllFeatures();
            }, 500);
        }, 500);
    }
}, 100);

// ===== Custom Cursor =====
let cursor, cursorOutline;
let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

function initCursor() {
    cursor = document.querySelector('.cursor-dot');
    cursorOutline = document.querySelector('.cursor-outline');
    
    if (!cursor || !cursorOutline) return;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });
    
    // Smooth outline movement
    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.1;
        outlineY += (mouseY - outlineY) * 0.1;
        
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        
        requestAnimationFrame(animateOutline);
    }
    animateOutline();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-category, .btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.querySelector('.custom-cursor').classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            document.querySelector('.custom-cursor').classList.remove('hover');
        });
    });
    
    // Click effect
    document.addEventListener('mousedown', () => {
        document.querySelector('.custom-cursor').classList.add('click');
    });
    document.addEventListener('mouseup', () => {
        document.querySelector('.custom-cursor').classList.remove('click');
    });
}

// ===== Particle System =====
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Connect particles
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===== Mouse Trail Effect =====
let trailTimeout;
let trailCount = 0;
function createMouseTrail(e) {
    if (window.innerWidth < 768) return; // Disable on mobile
    
    trailCount++;
    if (trailCount % 3 !== 0) return; // Reduce frequency
    
    const trail = document.createElement('div');
    trail.className = 'mouse-trail';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 500);
    
    // Limit trail frequency
    clearTimeout(trailTimeout);
    trailTimeout = setTimeout(() => {}, 50);
}

document.addEventListener('mousemove', createMouseTrail);

// ===== Navigation Toggle =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    });
});

// ===== Smooth Scrolling =====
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

// ===== Navbar Background on Scroll =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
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

// ===== Enhanced Scroll Animations =====
const scrollObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            scrollObserver.unobserve(entry.target);
        }
    });
}, scrollObserverOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.skill-category, .project-card, .stat-item, .about-content, .contact-content');
animateElements.forEach(el => {
    scrollObserver.observe(el);
});

// ===== AOS (Animate On Scroll) =====
function initAOS() {
    const aosElements = document.querySelectorAll('[data-aos]');
    
    const aosObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                aosObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    aosElements.forEach(el => {
        aosObserver.observe(el);
    });
}

// ===== Skill Bars Animation =====
const skillBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target;
            const width = progressBar.getAttribute('data-width');
            setTimeout(() => {
                progressBar.style.width = width + '%';
            }, 200);
            skillObserver.unobserve(progressBar);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// ===== Typing Effect =====
const typingText = document.querySelector('.typing-text');
if (typingText) {
    const texts = [
        'Software Development Engineer',
        'Full Stack Developer',
        'Problem Solver',
        'Code Enthusiast'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeText() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeText, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(typeText, 500);
        } else {
            const speed = isDeleting ? 50 : 100;
            setTimeout(typeText, speed);
        }
    }
    
    // Start typing effect after loading
    setTimeout(typeText, 1500);
}

// ===== 3D Tilt Effect for Project Cards =====
function initTiltEffect() {
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ===== Timeline Animation =====
function initTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 200);
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', formData);
        
        // Show success message with animation
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        submitButton.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        submitButton.style.transform = 'scale(1.05)';
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitButton.innerHTML = originalText;
            submitButton.style.background = '';
            submitButton.style.transform = '';
        }, 3000);
    });
    
    // Add input animations
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
}

// ===== Scroll to Top Functionality =====
let scrollTopBtn;

function createScrollTopButton() {
    scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%);
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
    `;
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollTopBtn.addEventListener('mouseenter', () => {
        scrollTopBtn.style.transform = 'translateY(-5px) scale(1.1)';
        scrollTopBtn.style.boxShadow = '0 6px 20px rgba(99, 102, 241, 0.4)';
    });
    
    scrollTopBtn.addEventListener('mouseleave', () => {
        scrollTopBtn.style.transform = 'translateY(0) scale(1)';
        scrollTopBtn.style.boxShadow = '0 4px 15px rgba(99, 102, 241, 0.3)';
    });
    
    document.body.appendChild(scrollTopBtn);
}

// ===== Scroll Progress Indicator =====
const scrollProgress = document.getElementById('scrollProgress');
const progressFill = scrollProgress?.querySelector('.progress-fill');

window.addEventListener('scroll', () => {
    if (scrollTopBtn) {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    }
    
    // Update scroll progress
    if (progressFill) {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressFill.style.width = scrolled + '%';
        
        if (window.pageYOffset > 100) {
            scrollProgress.classList.add('visible');
        } else {
            scrollProgress.classList.remove('visible');
        }
    }
});

// ===== Parallax Effect for Hero Section =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        const orbs = document.querySelectorAll('.gradient-orb');
        orbs.forEach((orb, index) => {
            const speed = 0.5 + (index * 0.1);
            orb.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

// ===== Interactive Grid Animation =====
function initInteractiveGrid() {
    const grid = document.querySelector('.interactive-grid');
    if (!grid) return;
    
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        grid.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    });
}

// ===== Animated Counters =====
function animateCounters() {
    const stats = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const finalValue = stat.textContent;
                const isNumber = /^\d+/.test(finalValue);
                
                if (isNumber) {
                    const number = parseInt(finalValue);
                    const duration = 2000;
                    const increment = number / (duration / 16);
                    let current = 0;
                    
                    const updateStat = () => {
                        current += increment;
                        if (current < number) {
                            stat.textContent = Math.floor(current) + finalValue.replace(/^\d+/, '');
                            requestAnimationFrame(updateStat);
                        } else {
                            stat.textContent = finalValue;
                        }
                    };
                    
                    updateStat();
                    counterObserver.unobserve(stat);
                }
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => {
        counterObserver.observe(stat);
    });
}

// ===== Interactive Floating Elements =====
function initFloatingElements() {
    const floatElements = document.querySelectorAll('.float-element');
    
    document.addEventListener('mousemove', (e) => {
        floatElements.forEach((element, index) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) * 0.01;
            const deltaY = (e.clientY - centerY) * 0.01;
            
            element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        });
    });
}

// ===== Theme Toggle =====
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) {
        console.log('Theme toggle button not found');
        return;
    }
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
    
    themeToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        document.body.classList.toggle('light-theme');
        const icon = themeToggle.querySelector('i');
        
        if (document.body.classList.contains('light-theme')) {
            if (icon) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
            localStorage.setItem('theme', 'light');
            showAchievement('Theme Changed to Light! 🌞');
        } else {
            if (icon) {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
            localStorage.setItem('theme', 'dark');
            showAchievement('Theme Changed to Dark! 🌙');
        }
    });
    
    console.log('Theme toggle initialized');
}

// ===== Interactive Mode Toggle =====
function initInteractiveToggle() {
    const interactiveToggle = document.getElementById('interactiveToggle');
    if (!interactiveToggle) return;
    
    let interactiveMode = false;
    
    interactiveToggle.addEventListener('click', () => {
        interactiveMode = !interactiveMode;
        document.body.classList.toggle('interactive-mode', interactiveMode);
        
        if (interactiveMode) {
            showAchievement('Interactive Mode Activated! ✨');
            initClickRipples();
            initBackgroundInteraction();
        } else {
            showAchievement('Interactive Mode Deactivated');
        }
    });
}

// ===== Click Ripples on Background =====
function initClickRipples() {
    document.addEventListener('click', (e) => {
        if (!document.body.classList.contains('interactive-mode')) return;
        if (e.target.closest('a, button, .project-card')) return;
        
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
}

// ===== Background Interaction =====
function initBackgroundInteraction() {
    document.addEventListener('mousemove', (e) => {
        if (!document.body.classList.contains('interactive-mode')) return;
        
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        document.documentElement.style.setProperty('--mouse-x', x + '%');
        document.documentElement.style.setProperty('--mouse-y', y + '%');
    });
}

// ===== Skills Filter =====
function initSkillsFilter() {
    const skillSearch = document.getElementById('skillSearch');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCategories = document.querySelectorAll('.skill-category');
    
    // Search functionality
    if (skillSearch) {
        skillSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            skillCategories.forEach(category => {
                const skills = category.querySelectorAll('.skill-name');
                let hasMatch = false;
                
                skills.forEach(skill => {
                    if (skill.textContent.toLowerCase().includes(searchTerm)) {
                        hasMatch = true;
                    }
                });
                
                category.style.display = hasMatch ? 'block' : 'none';
            });
        });
    }
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            skillCategories.forEach(category => {
                if (filter === 'all') {
                    category.style.display = 'block';
                } else {
                    const categoryType = category.querySelector('.category-title').textContent.toLowerCase();
                    category.style.display = categoryType.includes(filter) ? 'block' : 'none';
                }
            });
            
            showAchievement(`Filtered: ${filter}`);
        });
    });
}

// ===== Project Filters =====
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            projectCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 50);
                } else {
                    card.style.transition = 'all 0.3s ease';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(-20px)';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
            
            showAchievement(`Showing: ${filter} projects`);
        });
    });
}

// ===== Project Modal =====
function initProjectModal() {
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalBody = document.getElementById('modalBody');
    
    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.project-link')) return;
            
            const title = card.querySelector('.project-title').textContent;
            const description = card.querySelector('.project-description').textContent;
            const tech = Array.from(card.querySelectorAll('.project-tech span')).map(s => s.textContent);
            const liveLink = card.dataset.liveLink || '#';
            const codeLink = card.dataset.codeLink || '#';
            
            modalBody.innerHTML = `
                <h2>${title}</h2>
                <p>${description}</p>
                <div class="modal-tech">
                    <h3>Technologies Used:</h3>
                    <div class="tech-tags">
                        ${tech.map(t => `<span>${t}</span>`).join('')}
                    </div>
                </div>
                <div class="modal-actions">
                    <a href="${liveLink}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">View Live</a>
                    <a href="${codeLink}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">View Code</a>
                </div>
            `;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay')) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// ===== Interactive Badges =====
function initInteractiveBadges() {
    const badges = document.querySelectorAll('.badge');
    
    badges.forEach(badge => {
        const type = badge.getAttribute('data-badge');
        
        if (type === 'clickable') {
            let clickCount = 0;
            badge.addEventListener('click', () => {
                clickCount++;
                badge.textContent = `Clicked ${clickCount}x!`;
                badge.style.transform = 'scale(1.2) rotate(5deg)';
                setTimeout(() => {
                    badge.style.transform = '';
                }, 300);
                
                if (clickCount === 5) {
                    showAchievement('Click Master! 🎯');
                }
            });
        }
        
        if (type === 'hover') {
            badge.addEventListener('mouseenter', () => {
                badge.textContent = 'Nice Hover! 👆';
            });
            badge.addEventListener('mouseleave', () => {
                badge.textContent = 'Hover Me!';
            });
        }
        
        if (type === 'drag') {
            let isDragging = false;
            let startX, startY, initialX, initialY;
            
            badge.addEventListener('mousedown', (e) => {
                isDragging = true;
                badge.classList.add('dragging');
                startX = e.clientX;
                startY = e.clientY;
                initialX = badge.offsetLeft;
                initialY = badge.offsetTop;
                badge.style.position = 'fixed';
                badge.style.zIndex = '10000';
            });
            
            document.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                
                badge.style.left = (initialX + dx) + 'px';
                badge.style.top = (initialY + dy) + 'px';
            });
            
            document.addEventListener('mouseup', () => {
                if (isDragging) {
                    isDragging = false;
                    badge.classList.remove('dragging');
                    setTimeout(() => {
                        badge.style.position = '';
                        badge.style.left = '';
                        badge.style.top = '';
                        badge.style.zIndex = '';
                    }, 300);
                }
            });
        }
    });
}


// ===== Achievement Toast =====
function showAchievement(message) {
    const toast = document.getElementById('achievementToast');
    if (!toast) return;
    
    const toastMessage = toast.querySelector('.toast-message');
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== Interactive Text Effects =====
function initInteractiveText() {
    const interactiveTexts = document.querySelectorAll('.interactive-text');
    
    interactiveTexts.forEach(text => {
        text.addEventListener('click', () => {
            text.style.animation = 'none';
            setTimeout(() => {
                text.style.animation = 'pulse 0.5s ease';
            }, 10);
            showAchievement('Interactive Element Clicked! ✨');
        });
    });
}

// ===== Initialize All Features =====
function initAllFeatures() {
    initCursor();
    initParticles();
    initAOS();
    initTiltEffect();
    initTimeline();
    initInteractiveGrid();
    animateCounters();
    createScrollTopButton();
    initFloatingElements();
    initThemeToggle();
    initInteractiveToggle();
    initSkillsFilter();
    initProjectFilters();
    initProjectModal();
    initInteractiveBadges();
    initInteractiveText();
    
    // Add fade-in animation to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.animation = 'fadeInUp 0.8s ease-out forwards';
    }
    
    // Add stagger animation to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 500 + (index * 100));
    });
    
    // Show welcome achievement
    setTimeout(() => {
        showAchievement('Welcome to My Portfolio! 🚀');
    }, 2000);
    
    // Track user interactions for achievements
    let interactionCount = 0;
    document.addEventListener('click', () => {
        interactionCount++;
        if (interactionCount === 10) {
            showAchievement('Active Explorer! 🎯');
        } else if (interactionCount === 25) {
            showAchievement('Interaction Master! ⭐');
        } else if (interactionCount === 50) {
            showAchievement('Ultimate Explorer! 🏆');
        }
    });
    
    // Scroll depth achievement
    let maxScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollPercent = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            if (maxScroll >= 50 && maxScroll < 51) {
                showAchievement('Halfway There! 📍');
            } else if (maxScroll >= 100) {
                showAchievement('Full Journey Complete! 🎉');
            }
        }
    });
}

// ===== Smooth Page Transitions =====
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Add Ripple Effect to Buttons =====
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
