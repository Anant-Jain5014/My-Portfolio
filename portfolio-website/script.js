document.addEventListener('DOMContentLoaded', () => {
    
    // --- Smooth Scrolling for Navigation Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed navbar
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Active Navigation Link on Scroll ---
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 150)) {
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

    // --- Animate Skill Progress Bars on Scroll ---
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.skill-progress');
    let animated = false;

    const animateSkills = () => {
        if (!skillsSection || animated) return;
        
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 100) {
            progressBars.forEach(bar => {
                const targetProgress = bar.getAttribute('style').match(/--progress:\s*([^;]+)/)[1];
                bar.style.width = targetProgress;
            });
            animated = true;
        }
    };

    window.addEventListener('scroll', animateSkills);
    // Run once on load in case it's already in view
    animateSkills();

    // --- Custom Cursor ---
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    const interactables = document.querySelectorAll('a, button, .btn, .service-card, .project-card, .stat-card, .social-links a');

    // Only run if it's a mouse-driven device
    if (matchMedia('(pointer:fine)').matches && cursorDot && cursorOutline) {
        let posX = 0, posY = 0;
        let mouseX = 0, mouseY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Dot follows instantly
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        // Outline follows with delay (lerp)
        const animateCursor = () => {
            posX += (mouseX - posX) * 0.15; // Smooth trailing effect
            posY += (mouseY - posY) * 0.15;
            
            cursorOutline.style.left = `${posX}px`;
            cursorOutline.style.top = `${posY}px`;
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Hover effects
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.classList.add('hovered');
                cursorDot.classList.add('hovered');
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.classList.remove('hovered');
                cursorDot.classList.remove('hovered');
            });
        });
    }

    // --- Star Rating Interaction ---
    const starSelect = document.getElementById('starRatingSelect');
    const selectedRatingInput = document.getElementById('selectedRating');
    
    if (starSelect) {
        const stars = starSelect.querySelectorAll('i');
        
        stars.forEach(star => {
            // Hover effect
            star.addEventListener('mouseover', function() {
                const rating = this.getAttribute('data-rating');
                stars.forEach(s => {
                    if (s.getAttribute('data-rating') <= rating) {
                        s.classList.add('hovered');
                        s.classList.replace('ph', 'ph-fill');
                    } else {
                        s.classList.remove('hovered');
                        s.classList.replace('ph-fill', 'ph');
                    }
                });
            });

            // Mouse leave effect (restore to selected state)
            starSelect.addEventListener('mouseleave', function() {
                const currentRating = selectedRatingInput.value;
                stars.forEach(s => {
                    s.classList.remove('hovered');
                    if (s.getAttribute('data-rating') <= currentRating) {
                        s.classList.add('active');
                        s.classList.replace('ph', 'ph-fill');
                    } else {
                        s.classList.remove('active');
                        s.classList.replace('ph-fill', 'ph');
                    }
                });
            });

            // Click effect (save rating)
            star.addEventListener('click', function() {
                const rating = this.getAttribute('data-rating');
                selectedRatingInput.value = rating;
                
                stars.forEach(s => {
                    if (s.getAttribute('data-rating') <= rating) {
                        s.classList.add('active');
                        s.classList.replace('ph', 'ph-fill');
                    } else {
                        s.classList.remove('active');
                        s.classList.replace('ph-fill', 'ph');
                    }
                });
            });
        });
    }


    // --- Interactive Particle Background ---
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("tsparticles", {
            background: {
                color: {
                    value: "#0a0a0c",
                },
            },
            fpsLimit: 60,
            interactivity: {
                detectsOn: "window",
                events: {
                    onHover: {
                        enable: true,
                        mode: "grab",
                    },
                    resize: true,
                },
                modes: {
                    grab: {
                        distance: 200,
                        links: {
                            opacity: 0.5,
                            color: "#8b5cf6"
                        }
                    }
                },
            },
            particles: {
                color: {
                    value: ["#8b5cf6", "#d8b4fe", "#ffffff"],
                },
                links: {
                    color: "#8b5cf6",
                    distance: 150,
                    enable: true,
                    opacity: 0.2,
                    width: 1,
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: {
                        default: "bounce",
                    },
                    random: false,
                    speed: 1,
                    straight: false,
                },
                number: {
                    density: {
                        enable: true,
                        area: 800,
                    },
                    value: 80,
                },
                opacity: {
                    value: 0.5,
                },
                shape: {
                    type: "circle",
                },
                size: {
                    value: { min: 1, max: 3 },
                },
            },
            detectRetina: true,
        });
    }
});

// --- Submit Review Placeholder ---
function submitReview(event) {
    event.preventDefault();
    const name = document.getElementById('reviewerName').value;
    const rating = document.getElementById('selectedRating').value;
    const message = document.getElementById('reviewerMessage').value;

    if (rating == "0") {
        alert("Please select a star rating!");
        return;
    }

    // TODO: Send data to Firebase
    alert(`Thank you, ${name}! Your ${rating}-star review has been sent to the database and is pending approval.`);
    document.getElementById('reviewForm').reset();
    document.getElementById('selectedRating').value = "0";
    document.querySelectorAll('.star-rating-select i').forEach(s => {
        s.classList.remove('active');
        s.classList.replace('ph-fill', 'ph');
    });
}
