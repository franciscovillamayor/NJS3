const container = document.getElementById('injection-point');
const placeholder = document.getElementById('placeholder-msg');

// saca el texto que esta de fondo
const removePlaceholder = () => {
    if (placeholder) placeholder.remove();
};

// agrega una tarjetita
document.getElementById('btn-inject-card').addEventListener('click', () => {
    removePlaceholder();
    const cardHtml = `
        <div class="col-md-6 col-lg-4 animate-in">
            <div class="card h-100 border-0 shadow-sm hover-shadow transition-all">
                <img src="https://picsum.photos/400/200?random=${Math.random()}" class="card-img-top" alt="Imagen aleatoria">
                <div class="card-body">
                    <h5 class="card-title fw-bold">Producto Dinámico</h5>
                    <p class="card-text text-muted">Este elemento ha sido inyectado de forma segura y prolija usando Bootstrap 5.</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="badge bg-primary">Nuevo</span>
                        <button class="btn btn-outline-danger btn-sm rounded-pill" onclick="this.closest('.col-md-6').remove()">Eliminar</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    container.innerHTML += cardHtml;
});

// mete una tabla con datos
document.getElementById('btn-inject-table').addEventListener('click', () => {
    removePlaceholder();
    const tableHtml = `
        <div class="col-12 animate-in">
            <div class="table-responsive border rounded-3 p-3 bg-white shadow-sm">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="mb-0 fw-bold">Lista de Registros</h5>
                    <button class="btn-close" onclick="this.closest('.col-12').remove()"></button>
                </div>
                <table class="table table-hover align-middle mb-0">
                    <thead class="table-light">
                        <tr>
                            <th class="border-0">ID</th>
                            <th class="border-0">Usuario</th>
                            <th class="border-0">Estado</th>
                            <th class="border-0">Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#001</td>
                            <td><div class="d-flex align-items-center"><div class="rounded-circle bg-secondary me-2" style="width: 24px; height: 24px;"></div> Juan Perez</div></td>
                            <td><span class="badge rounded-pill bg-success-subtle text-success border border-success">Completado</span></td>
                            <td><button class="btn btn-sm btn-light border">Ver</button></td>
                        </tr>
                        <tr>
                            <td>#002</td>
                            <td><div class="d-flex align-items-center"><div class="rounded-circle bg-info me-2" style="width: 24px; height: 24px;"></div> Maria Lopez</div></td>
                            <td><span class="badge rounded-pill bg-warning-subtle text-warning border border-warning">Pendiente</span></td>
                            <td><button class="btn btn-sm btn-light border">Ver</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
    container.innerHTML += tableHtml;
});

// borra todo lo que se agrego
document.getElementById('btn-clear').addEventListener('click', () => {
    container.innerHTML = `
        <div class="col-12 text-center text-muted py-5" id="placeholder-msg">
            <p class="mb-0">Los componentes aparecerán aquí...</p>
        </div>
    `;
});
