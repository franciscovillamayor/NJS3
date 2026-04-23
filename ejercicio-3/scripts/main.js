// logica para ver los hijos
const cards = document.querySelectorAll('.explorer-card');
const display = document.getElementById('child-count-display');

cards.forEach(card => {
    card.addEventListener('click', (e) => {
        e.stopPropagation();
        
        const count = card.children.length;
        const name = card.querySelector('h3').textContent;
        display.textContent = `El nodo seleccionado (${name}) tiene ${count} hijos directos.`;
        
        // saca el resaltado de los otros
        cards.forEach(c => {
            c.classList.remove('border-primary', 'shadow-lg');
            c.style.transform = 'scale(1)';
        });

        // resalta el que tocaste
        card.classList.add('border-primary', 'shadow-lg');
        card.style.transform = 'scale(1.02)';
        card.style.transition = 'all 0.3s ease';
    });
});
