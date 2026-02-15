/* ==========================================================================
   Tournista Travel - Main JavaScript (Developed by AAA Hub)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.querySelector('i').classList.toggle('fa-bars');
            menuBtn.querySelector('i').classList.toggle('fa-times');
        });
    }

    // 2. Dark/Light Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        const icon = themeToggle?.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }

    // 3. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        scrollObserver.observe(el);
    });

    // 4. Global Modal Logic (Popups)
    window.openServiceModal = function(title, description) {
        const modal = document.getElementById('global-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');

        if (modal && modalTitle && modalBody) {
            modalTitle.innerText = title;
            modalBody.innerText = description;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scroll
        }
    };

    window.closeGlobalModal = function() {
        const modal = document.getElementById('global-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    };

    // Close modal when clicking outside content
    const modalOverlay = document.getElementById('global-modal');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeGlobalModal();
        });
    }

    // 5. WhatsApp Form Integration
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get Form Data
            const name = document.getElementById('form-name').value;
            const age = document.getElementById('form-age').value;
            const service = document.getElementById('form-service').value;
            const details = document.getElementById('form-details').value;

            // WhatsApp Config
            const phoneNumber = "201023106899"; 
            
            // Construct Message
            const message = `*طلب جديد من موقع تورنيستا ترافيل* ✈️%0A%0A` +
                            `👤 *الاسم:* ${name}%0A` +
                            `🎂 *السن:* ${age}%0A` +
                            `🛠️ *الخدمة:* ${service}%0A` +
                            `📝 *تفاصيل:* ${details}%0A%0A` +
                            `--------------------------%0A` +
                            `تم الإرسال بواسطة *AAA Hub* 🚀`;

            // Open WhatsApp
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
        });
    }

    // 6. Active Link Highlighter
    const currentPath = window.location.pathname.split("/").pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

});