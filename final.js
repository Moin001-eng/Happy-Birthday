document.addEventListener('DOMContentLoaded', function() {
    // Add reveal animation to paragraphs
    const paragraphs = document.querySelectorAll('.personal-message p');
    paragraphs.forEach((p, index) => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(20px)';
        p.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            p.style.opacity = '1';
            p.style.transform = 'translateY(0)';
        }, 500 + (index * 300));
    });
});