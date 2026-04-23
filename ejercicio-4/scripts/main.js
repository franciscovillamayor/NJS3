const linksContainer = document.getElementById('links-container');
const logList = document.getElementById('change-log');
const placeholder = document.getElementById('placeholder-text');

const GOOGLE_URL = 'https://www.google.com';
const YOUTUBE_URL = 'https://www.youtube.com';

// agrega una entrada al log de cambios
const addLogEntry = (attrName, value) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center animate-fade-in';
    li.innerHTML = `
        <span>Atributo modificado: <strong>${attrName}</strong></span>
        <span class="badge bg-info text-dark text-truncate ms-2" style="max-width: 200px;">${value}</span>
    `;
    logList.prepend(li);
};

// crea un nuevo enlace
const createLink = (idNum) => {
    const linkId = `link-${idNum}`;
    if (document.getElementById(linkId)) {
        alert(`El Enlace ${idNum} ya fue agregado.`);
        return;
    }

    if (placeholder) placeholder.style.display = 'none';
    
    const a = document.createElement('a');
    a.href = GOOGLE_URL;
    a.target = '_blank';
    a.textContent = `Enlace ${idNum} (Google)`;
    a.className = 'btn btn-outline-primary custom-link link-node animate-fade-in';
    a.id = linkId;
    
    linksContainer.appendChild(a);
    addLogEntry('innerHTML/Node', `Se creó el Enlace ${idNum} (ID: ${linkId})`);
};

// pone a escuchar los botones de agregar
for (let i = 1; i <= 5; i++) {
    document.getElementById(`btn-add-${i}`).addEventListener('click', () => createLink(i));
}

// cambia la direccion de los links
document.getElementById('btn-toggle-links').addEventListener('click', () => {
    const links = linksContainer.querySelectorAll('.link-node');
    if (links.length === 0) {
        alert('Primero debes agregar al menos un enlace.');
        return;
    }

    let targetUrl = '';
    links.forEach(link => {
        const currentHref = link.href;
        if (currentHref.includes('google.com')) {
            link.href = YOUTUBE_URL;
            link.textContent = link.textContent.replace('(Google)', '(YouTube)');
            link.className = 'btn btn-outline-danger custom-link link-node';
            targetUrl = YOUTUBE_URL;
        } else {
            link.href = GOOGLE_URL;
            link.textContent = link.textContent.replace('(YouTube)', '(Google)');
            link.className = 'btn btn-outline-primary custom-link link-node';
            targetUrl = GOOGLE_URL;
        }
    });

    addLogEntry('href', `Todos los enlaces cambiados a ${targetUrl}`);
});

// limpia todo lo que se hizo
document.getElementById('btn-reset').addEventListener('click', () => {
    linksContainer.innerHTML = '';
    linksContainer.appendChild(placeholder);
    placeholder.style.display = 'block';
    logList.innerHTML = '<li class="list-group-item text-muted">Log reseteado</li>';
});
