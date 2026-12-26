const hoverCards = document.querySelectorAll('.hover-card');

hoverCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    });
});
