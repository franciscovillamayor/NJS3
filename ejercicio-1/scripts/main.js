const containerDom = document.getElementById('container-dom');
const containerImg = document.getElementById('container-img');
const placeholder = document.getElementById('placeholder-text');

// pone un titulo
document.getElementById('btn-create-h1').addEventListener('click', () => {
    if (!containerDom.querySelector('h1')) {
        if (placeholder) placeholder.style.display = 'none';
        const h1 = document.createElement('h1');
        h1.textContent = 'Hola DOM';
        h1.className = 'display-4 fw-bold transition-all m-0';
        containerDom.appendChild(h1);
    }
});

// cambia lo que dice el texto
document.getElementById('btn-toggle-text').addEventListener('click', () => {
    const h1 = containerDom.querySelector('h1');
    if (h1) {
        h1.textContent = h1.textContent === 'Hola DOM' ? 'Chau DOM' : 'Hola DOM';
    }
});

// le pone color al texto
document.getElementById('btn-change-color').addEventListener('click', () => {
    const h1 = containerDom.querySelector('h1');
    if (h1) {
        const colors = ['#0d6efd', '#198754', '#dc3545', '#ffc107', '#0dcaf0', '#6610f2'];
        h1.style.color = colors[Math.floor(Math.random() * colors.length)];
    }
});

// suma una foto
document.getElementById('btn-add-img').addEventListener('click', () => {
    if (!containerImg.querySelector('img')) {
        const img = document.createElement('img');
        img.src = 'https://picsum.photos/300/300';
        img.className = 'rounded-4 shadow transition-all';
        img.style.width = '300px';
        img.style.height = '300px';
        img.style.objectFit = 'cover';
        containerImg.appendChild(img);
    }
});

// cambia la foto por otra
document.getElementById('btn-change-img').addEventListener('click', () => {
    const img = containerImg.querySelector('img');
    if (img) {
        const randomId = Math.floor(Math.random() * 1000);
        img.src = `https://picsum.photos/id/${randomId}/300/300`;
    }
});

// agranda o achica la foto
document.getElementById('btn-resize-img').addEventListener('click', () => {
    const img = containerImg.querySelector('img');
    if (img) {
        const currentWidth = parseInt(img.style.width);
        const newSize = currentWidth === 300 ? '400px' : '300px';
        img.style.width = newSize;
        img.style.height = newSize;
    }
});
