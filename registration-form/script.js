const form = document.getElementById('registration');
const fields = ['name', 'email', 'password', 'confirm', 'terms'];
const status = document.getElementById('status');

function validate(id) {
    const field = document.getElementById(id);
    const value = field.value.trim();
    let error = '';

    switch (id) {
        case 'name':
            if (value.length < 2) error = "Введіть ім'я (мінімум 2 символи).";
            break;
        case 'email':
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || field.validity.typeMismatch) {
                error = 'Введіть коректну електронну адресу.';
            }
            break;
        case 'password':
            if (value.length < 6) error = 'Пароль має містити мінімум 6 символів.';
            break;
        case 'confirm':
            if (!value) error = 'Повторіть пароль.';
            else if (field.value !== document.getElementById('password').value) {
                error = 'Паролі не збігаються.';
            }
            break;
        case 'terms':
            if (!field.checked) error = 'Необхідно погодитися з умовами.';
            break;
    }

    const target = id === 'terms' ? field.closest('.field') : field;
    target.classList.toggle('valid', !error);
    target.classList.toggle('invalid', Boolean(error));
    field.setAttribute('aria-invalid', String(Boolean(error)));
    document.getElementById(id + '-error').textContent = error;
    return !error;
}

function clearStatus() {
    status.textContent = '';
    status.className = '';
}

// Перевірка під час введення та після втрати фокуса.
for (const id of fields) {
    const field = document.getElementById(id);
    field.addEventListener('input', () => {
        clearStatus();
        validate(id);
        if (id === 'password' && document.getElementById('confirm').value) {
            validate('confirm');
        }
    });
    field.addEventListener('blur', () => validate(id));
}

// Перевіряємо всі поля, не надсилаючи дані на сервер.
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const results = fields.map(id => validate(id));
    if (results.every(Boolean)) {
        status.textContent = 'Форму успішно заповнено!';
        status.className = 'success';
    } else {
        status.textContent = 'Виправте помилки у формі.';
        status.className = 'failure';
        document.getElementById(fields[results.indexOf(false)]).focus();
    }
});

// Очищення значень, повідомлень та підсвічування.
document.getElementById('clear').addEventListener('click', () => {
    form.reset();
    for (const id of fields) {
        const field = document.getElementById(id);
        const target = id === 'terms' ? field.closest('.field') : field;
        target.classList.remove('valid', 'invalid');
        field.removeAttribute('aria-invalid');
        document.getElementById(id + '-error').textContent = '';
    }
    clearStatus();
});
