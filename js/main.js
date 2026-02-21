document.addEventListener('DOMContentLoaded', () => {
    // Lazy loading for images
    const images = document.querySelectorAll('img');
    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                observer.unobserve(img);
            }
        });
    }, options);

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Mobile menu toggle (if added)
    // Dynamic WhatsApp message based on page
    const waButtons = document.querySelectorAll('.btn-whatsapp, .whatsapp-float');
    waButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentUrl = window.location.href;
            console.log('User interested in:', currentUrl);
            // Links are already set in HTML, but can be enhanced here
        });
    });
});
