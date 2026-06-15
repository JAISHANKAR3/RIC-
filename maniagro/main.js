document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // MOBILE NAVIGATION TOGGLE
    // -------------------------------------------------------------
    const menuToggle = document.querySelector('.mobile-nav-toggle');
    const navOuter = document.querySelector('.nav-outer');
    
    if (menuToggle && navOuter) {
        menuToggle.addEventListener('click', () => {
            navOuter.classList.toggle('open');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navOuter.classList.contains('open')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // Toggle dropdowns on mobile click
    const dropdownItems = document.querySelectorAll('.nav-item');
    dropdownItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        const submenu = item.querySelector('.dropdown-menu');
        
        if (submenu && link && window.innerWidth <= 768) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                item.classList.toggle('open-submenu');
            });
        }
    });

    // -------------------------------------------------------------
    // STICKY HEADER & SCROLL TO TOP
    // -------------------------------------------------------------
    const mainHeader = document.querySelector('.main-header');
    const scrollTopBtn = document.querySelector('.scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 150) {
            if (mainHeader) mainHeader.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            if (scrollTopBtn) scrollTopBtn.classList.add('show');
        } else {
            if (mainHeader) mainHeader.style.boxShadow = 'var(--shadow-sm)';
            if (scrollTopBtn) scrollTopBtn.classList.remove('show');
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // -------------------------------------------------------------
    // ACTIVE NAVIGATION LINKS
    // -------------------------------------------------------------
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    
    const navLinks = document.querySelectorAll('.navigation .nav-item');
    navLinks.forEach(item => {
        const links = item.querySelectorAll('a');
        let isActive = false;
        
        links.forEach(a => {
            const href = a.getAttribute('href');
            if (href === pageName || (pageName === '' && href === 'index.html')) {
                isActive = true;
                a.style.color = 'var(--primary)';
                if (a.classList.contains('dropdown-link')) {
                    a.style.backgroundColor = 'var(--primary-light)';
                    a.style.fontWeight = '700';
                }
            }
        });

        if (isActive) {
            item.classList.add('active');
        }
    });

    // -------------------------------------------------------------
    // HERO SLIDER LOGIC
    // -------------------------------------------------------------
    const slides = document.querySelectorAll('.hero-slider .slide');
    const prevBtn = document.querySelector('.slider-control.prev');
    const nextBtn = document.querySelector('.slider-control.next');
    const dotsContainer = document.querySelector('.slider-dots');

    if (slides.length > 0) {
        let currentSlide = 0;
        let slideInterval;
        const slideDuration = 6000; // 6 seconds

        // Create dots
        slides.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            if (idx === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Slide ${idx + 1}`);
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetTimer();
            });
            if (dotsContainer) dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.slider-dot');

        function goToSlide(n) {
            slides[currentSlide].classList.remove('active');
            if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
            
            currentSlide = (n + slides.length) % slides.length;
            
            slides[currentSlide].classList.add('active');
            if (dots[currentSlide]) dots[currentSlide].classList.add('active');
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        function startTimer() {
            slideInterval = setInterval(nextSlide, slideDuration);
        }

        function resetTimer() {
            clearInterval(slideInterval);
            startTimer();
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetTimer();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetTimer();
            });
        }

        startTimer();
    }

    // -------------------------------------------------------------
    // CONTACT FORM VALIDATION & HANDLING
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic values
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const product = document.getElementById('form-product').value;
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !phone || !message) {
                alert('Please fill in all the required fields.');
                return;
            }

            // Simple Success Message
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending Inquiry...';

            setTimeout(() => {
                // Success banner injection
                submitBtn.innerHTML = '<i class="fa fa-check"></i> Inquiry Sent Successfully!';
                submitBtn.style.backgroundColor = '#10b981';
                submitBtn.style.borderColor = '#10b981';
                
                alert(`Thank you ${name}! Your inquiry regarding ${product} has been received. Our team will contact you shortly.`);
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.borderColor = '';
                }, 3000);
            }, 1500);
        });
    }

    // -------------------------------------------------------------
    // SCROLL REVEAL OBSERVER (FRAMER-MOTION STYLE)
    // -------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    
    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        revealElements.forEach(el => {
            el.classList.add('revealed');
        });
    }
});

