document.addEventListener('DOMContentLoaded', () => {
    // --- Current Time HUD ---
    const timeDisplay = document.getElementById('current-time');
    function updateHUDTime() {
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        if (timeDisplay) timeDisplay.textContent = `SYNC_TIME: ${timeStr}`;
    }
    setInterval(updateHUDTime, 1000);
    updateHUDTime();

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Form Submission (HUD Style) ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.innerText;
            
            submitBtn.innerText = 'TRANSMITTING...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerText = 'DATA_RECEIVED';
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }, 1000);
        });
    }

    // --- Hover Glitch Effect (Optional) ---
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseover', () => {
            logo.style.transform = `skew(${Math.random() * 10 - 5}deg)`;
        });
        logo.addEventListener('mouseout', () => {
            logo.style.transform = 'skew(0deg)';
        });
    }
});
