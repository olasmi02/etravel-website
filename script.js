document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle functionality
    const hamburgerBtn = document.querySelector('.hamburger');
    
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            // Placeholder for mobile menu dropdown logic
            // In a complete build, this would toggle a modal or expanding div
            console.log("Mobile menu toggled");
            hamburgerBtn.classList.toggle('active');
        });
    }

    // Optional: Add subtle scroll reveal effect to cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(card);
    });
});
