const form = document.getElementById('registration-form');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');
const resultContainer = document.getElementById('result-container');
const displayData = document.getElementById('display-data');

// controla la edad
ageInput.addEventListener('input', (e) => {
    if (e.target.value > 100) e.target.value = 100;
});

// limpia espacios en el mail
emailInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\s/g, '');
});

// maneja el envio del formulario
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const genderSelected = document.querySelector('input[name="gender"]:checked');
    const genderError = document.getElementById('gender-error');
    
    const fields = {
        name: document.getElementById('name'),
        email: emailInput,
        age: ageInput,
        country: document.getElementById('country'),
        terms: document.getElementById('terms')
    };

    const data = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        age: fields.age.value,
        gender: genderSelected ? genderSelected.value : null,
        country: fields.country.value,
        terms: fields.terms.checked
    };

    let isValid = true;

    // valida el nombre
    if (data.name.length < 3) {
        setError(fields.name);
        isValid = false;
    } else {
        setSuccess(fields.name);
    }

    // valida el mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        setError(fields.email);
        isValid = false;
    } else {
        setSuccess(fields.email);
    }

    // valida la edad
    if (data.age === '' || data.age < 18 || data.age > 100) {
        setError(fields.age);
        isValid = false;
    } else {
        setSuccess(fields.age);
    }

    // valida el genero
    if (!data.gender) {
        genderError.classList.remove('d-none');
        isValid = false;
    } else {
        genderError.classList.add('d-none');
    }

    // valida el pais
    if (!data.country) {
        setError(fields.country);
        isValid = false;
    } else {
        setSuccess(fields.country);
    }

    // valida los terminos
    if (!data.terms) {
        setError(fields.terms);
        isValid = false;
    } else {
        setSuccess(fields.terms);
    }

    // si esta todo bien muestra los datos
    if (isValid) {
        displayData.innerHTML = `
            <div class="col-12"><p class="mb-1 fw-bold text-muted small">Nombre</p><p class="h6">${data.name}</p></div>
            <div class="col-12"><p class="mb-1 fw-bold text-muted small">Email</p><p class="h6 text-break">${data.email}</p></div>
            <div class="col-6"><p class="mb-1 fw-bold text-muted small">Edad</p><p class="h6">${data.age} años</p></div>
            <div class="col-6"><p class="mb-1 fw-bold text-muted small">Género</p><p class="h6">${data.gender}</p></div>
            <div class="col-12"><p class="mb-1 fw-bold text-muted small">País</p><p class="h6">${data.country}</p></div>
        `;
        resultContainer.classList.remove('d-none');
        resultContainer.scrollIntoView({ behavior: 'smooth' });
        form.reset();
        form.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
        genderError.classList.add('d-none');
    } else {
        resultContainer.classList.add('d-none');
    }
});

// funciones para los errores
const setError = (el) => {
    el.classList.add('is-invalid');
    el.classList.remove('is-valid');
};

const setSuccess = (el) => {
    el.classList.remove('is-invalid');
    el.classList.add('is-valid');
};
