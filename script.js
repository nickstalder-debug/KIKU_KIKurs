document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');

    // Burger menu toggle
    const burgerMenu = document.getElementById('burgerMenu');
    const navLinksObj = document.getElementById('navLinks');
    const navLinksItems = document.querySelectorAll('.nav-link');

    if (burgerMenu) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            navLinksObj.classList.toggle('active');
            navbar.classList.toggle('menu-open');
        });

        // Close menu when a link is clicked
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                burgerMenu.classList.remove('active');
                navLinksObj.classList.remove('active');
                navbar.classList.remove('menu-open');
            });
        });
    }

    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once it's visible
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.scroll-appear, .fade-in');
    
    // Animate hero differently (stagger immediately on load)
    const heroElements = document.querySelectorAll('.hero-content.fade-in');
    heroElements.forEach(el => {
        setTimeout(() => {
            el.classList.add('visible');
        }, 100);
    });

    // Observe everything else
    elementsToAnimate.forEach(el => {
        // Only observe if it's not in the hero section to prevent double animation
        if (!el.closest('.hero')) {
            observer.observe(el);
        }
    });

});
