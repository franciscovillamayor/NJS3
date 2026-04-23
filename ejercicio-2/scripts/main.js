// manejo de eventos
const compClick = document.getElementById('comp-click');
const compDblClick = document.getElementById('comp-dblclick');
const compMouseEnter = document.getElementById('comp-mouseenter');
const compContextMenu = document.getElementById('comp-contextmenu');
const compMouseLeave = document.getElementById('comp-mouseleave');

// cambia el color al hacer click
compClick.addEventListener('click', () => {
    const colors = ['#f8d7da', '#d1ecf1', '#d4edda', '#fff3cd'];
    compClick.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
});

// cambia el color con doble click
compDblClick.addEventListener('dblclick', () => {
    const colors = ['#e2e3e5', '#cfe2ff', '#f8d7da', '#d1ecf1'];
    compDblClick.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
});

// se agranda cuando pasas el mouse
compMouseEnter.addEventListener('mouseenter', () => {
    compMouseEnter.style.transition = 'all 0.3s ease';
    compMouseEnter.style.transform = 'scale(1.05)';
    compMouseEnter.classList.add('shadow-lg');
});

// vuelve al tamaño normal al sacar el mouse
compMouseEnter.addEventListener('mouseleave', () => {
    compMouseEnter.style.transform = 'scale(1)';
    compMouseEnter.classList.remove('shadow-lg');
});

// cambia el texto con el boton derecho
compContextMenu.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    const h3 = compContextMenu.querySelector('h3');
    h3.textContent = '¡Menu Contextual!';
    h3.classList.add('text-primary');
    setTimeout(() => {
        h3.textContent = 'Click Derecho';
        h3.classList.remove('text-primary');
    }, 2000);
});

// muestra un mensaje al sacar el mouse
compMouseLeave.addEventListener('mouseleave', () => {
    const msg = compMouseLeave.querySelector('#leave-msg');
    msg.textContent = '¡Vuelve pronto!';
    msg.classList.replace('text-muted', 'text-danger');
    setTimeout(() => {
        msg.textContent = 'Esperando...';
        msg.classList.replace('text-danger', 'text-muted');
    }, 1500);
});
