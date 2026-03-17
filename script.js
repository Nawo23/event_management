// ===== DATA =====
const eventsData = [
    {
        id: 1,
        title: "Annual Tech Innovation Summit",
        category: "corporate",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
        day: "15",
        month: "Mar",
        location: "Manhattan Convention Center",
        price: "From $299",
        featured: true
    },
    {
        id: 2,
        title: "Elegant Garden Wedding",
        category: "wedding",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
        day: "22",
        month: "Mar",
        location: "The Brooklyn Botanic Garden",
        price: "Private Event",
        featured: true
    },
    {
        id: 3,
        title: "Charity Gala Dinner",
        category: "social",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
        day: "28",
        month: "Mar",
        location: "The Grand Ballroom, NYC",
        price: "From $150",
        featured: false
    },
    {
        id: 4,
        title: "Product Launch Experience",
        category: "corporate",
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
        day: "05",
        month: "Apr",
        location: "SoHo Studios",
        price: "Invite Only",
        featured: false
    },
    {
        id: 5,
        title: "Rooftop Anniversary Celebration",
        category: "social",
        image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
        day: "12",
        month: "Apr",
        location: "The Standard, High Line",
        price: "Private Event",
        featured: true
    },
    {
        id: 6,
        title: "Luxury Wedding Showcase",
        category: "wedding",
        image: "https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=800&q=80",
        day: "20",
        month: "Apr",
        location: "The Plaza Hotel",
        price: "Free Entry",
        featured: false
    }
];

const galleryData = [
    { id: 1, image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80", title: "Corporate Summit" },
    { id: 2, image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80", title: "Networking Event" },
    { id: 3, image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80", title: "Birthday Celebration" },
    { id: 4, image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80", title: "Music Festival" },
    { id: 5, image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80", title: "DJ Night" }
];

const testimonialsData = [
    {
        id: 1,
        quote: "Meridian Events transformed our corporate gala into an unforgettable experience. Their attention to detail and creative vision exceeded all expectations. Every element was perfectly orchestrated.",
        author: "Sarah Mitchell",
        role: "CEO, TechVentures Inc.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
    },
    {
        id: 2,
        quote: "Our wedding was absolute perfection. The team handled everything with such grace and professionalism. We could truly enjoy our special day without any worries. Forever grateful!",
        author: "Emily & James Chen",
        role: "Newlyweds",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
    },
    {
        id: 3,
        quote: "From concept to execution, Meridian delivered beyond our wildest dreams. Our product launch was the talk of the industry for months. Highly recommend their services!",
        author: "Michael Torres",
        role: "Marketing Director, Innovate Co.",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
    }
];

// ===== DOM ELEMENTS =====
const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const eventsGrid = document.getElementById('eventsGrid');
const galleryGrid = document.getElementById('galleryGrid');
const testimonialsTrack = document.getElementById('testimonialsTrack');
const sliderDots = document.getElementById('sliderDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const contactForm = document.getElementById('contactForm');

// ===== STATE =====
let currentSlide = 0;
let testimonialCount = testimonialsData.length;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderEvents(eventsData);
    renderGallery();
    renderTestimonials();
    initScrollReveal();
    initStatsCounter();
    initNavigation();
    initFilterButtons();
    initTestimonialSlider();
    initContactForm();
});

// ===== NAVIGATION =====
function initNavigation() {
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal-up').forEach(el => {
            el.classList.add('revealed');
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal-up').forEach(el => {
        observer.observe(el);
    });
}

// ===== STATS COUNTER =====
function initStatsCounter() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.dataset.count);
                
                if (prefersReducedMotion) {
                    target.textContent = countTo;
                } else {
                    animateCounter(target, countTo);
                }
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * target);
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

// ===== RENDER EVENTS =====
function renderEvents(events) {
    eventsGrid.innerHTML = events.map(event => `
        <article class="event-card" data-category="${event.category}">
            <div class="event-image">
                <img src="${event.image}" alt="${event.title}" loading="lazy">
                <div class="event-date">
                    <span class="day">${event.day}</span>
                    <span class="month">${event.month}</span>
                </div>
                <span class="event-category">${event.category}</span>
            </div>
            <div class="event-content">
                <h3 class="event-title">${event.title}</h3>
                <div class="event-location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>${event.location}</span>
                </div>
                <div class="event-footer">
                    <span class="event-price">${event.price}</span>
                    <a href="#contact" class="event-link">
                        Learn More
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}

// ===== FILTER BUTTONS =====
function initFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter events
            const filter = btn.dataset.filter;
            const filteredEvents = filter === 'all' 
                ? eventsData 
                : eventsData.filter(e => e.category === filter);
            
            // Animate filter
            eventsGrid.style.opacity = '0';
            eventsGrid.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                renderEvents(filteredEvents);
                eventsGrid.style.opacity = '1';
                eventsGrid.style.transform = 'translateY(0)';
            }, 300);
        });
    });
}

// ===== RENDER GALLERY =====
function renderGallery() {
    galleryGrid.innerHTML = galleryData.map(item => `
        <div class="gallery-item">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <span>${item.title}</span>
            </div>
        </div>
    `).join('');
}

// ===== RENDER TESTIMONIALS =====
function renderTestimonials() {
    testimonialsTrack.innerHTML = testimonialsData.map(t => `
        <div class="testimonial-card">
            <p class="testimonial-quote">${t.quote}</p>
            <div class="testimonial-author">
                <img src="${t.avatar}" alt="${t.author}" class="testimonial-avatar" loading="lazy">
                <div class="testimonial-info">
                    <h4>${t.author}</h4>
                    <span>${t.role}</span>
                </div>
            </div>
        </div>
    `).join('');

    // Render dots
    sliderDots.innerHTML = testimonialsData.map((_, i) => `
        <button class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to slide ${i + 1}"></button>
    `).join('');
}

// ===== TESTIMONIAL SLIDER =====
function initTestimonialSlider() {
    const dots = document.querySelectorAll('.slider-dot');
    
    function goToSlide(index) {
        currentSlide = index;
        testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    prevBtn.addEventListener('click', () => {
        const newIndex = currentSlide === 0 ? testimonialCount - 1 : currentSlide - 1;
        goToSlide(newIndex);
    });

    nextBtn.addEventListener('click', () => {
        const newIndex = currentSlide === testimonialCount - 1 ? 0 : currentSlide + 1;
        goToSlide(newIndex);
    });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.dataset.index));
        });
    });

    // Auto-advance
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
        setInterval(() => {
            const newIndex = currentSlide === testimonialCount - 1 ? 0 : currentSlide + 1;
            goToSlide(newIndex);
        }, 6000);
    }
}

// ===== CONTACT FORM =====
function initContactForm() {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = `
            <span>Sending...</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="32">
                    <animate attributeName="stroke-dashoffset" values="32;0" dur="1s" repeatCount="indefinite"/>
                </circle>
            </svg>
        `;
        submitBtn.disabled = true;

        try {
            // Collect form data
            const formData = new FormData(contactForm);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            // Send to Web3Forms API
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            });

            const result = await response.json();

            if (result.success) {
                // SUCCESS
                submitBtn.innerHTML = `
                    <span>Message Sent!</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"/>
                    </svg>
                `;
                submitBtn.style.background = '#22c55e';
                contactForm.reset();
            } else {
                throw new Error(result.message);
            }

        } catch (error) {
            // ERROR
            console.error(error);
            submitBtn.innerHTML = `
                <span>Failed to Send</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
            `;
            submitBtn.style.background = '#ef4444';
            alert("Something went wrong. Please check your internet connection.");
        } finally {
            // Reset button after delay
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        }
    });
}

// ===== ADD TRANSITION FOR EVENTS GRID =====
eventsGrid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';