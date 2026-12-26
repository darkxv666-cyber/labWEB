const form = document.getElementById('validation-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');

function validateName() {
    const nameError = document.getElementById('name-error');
    if (nameInput.value.length < 2) {
        nameError.textContent = 'Имя должно содержать минимум 2 символа';
        nameInput.classList.add('invalid');
        nameInput.classList.remove('valid');
        return false;
    }
    nameError.textContent = '';
    nameInput.classList.add('valid');
    nameInput.classList.remove('invalid');
    return true;
}

function validateEmail() {
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        emailError.textContent = 'Введите корректный email';
        emailInput.classList.add('invalid');
        emailInput.classList.remove('valid');
        return false;
    }
    emailError.textContent = '';
    emailInput.classList.add('valid');
    emailInput.classList.remove('invalid');
    return true;
}

function validatePhone() {
    const phoneError = document.getElementById('phone-error');
    const phoneRegex = /^[0-9]{10,}$/;
    if (!phoneRegex.test(phoneInput.value)) {
        phoneError.textContent = 'Телефон должен содержать минимум 10 цифр';
        phoneInput.classList.add('invalid');
        phoneInput.classList.remove('valid');
        return false;
    }
    phoneError.textContent = '';
    phoneInput.classList.add('valid');
    phoneInput.classList.remove('invalid');
    return true;
}

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', validatePhone);

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    
    if (isNameValid && isEmailValid && isPhoneValid) {
        document.getElementById('form-success').textContent = 'Форма успешно отправлена!';
        form.reset();
        nameInput.classList.remove('valid');
        emailInput.classList.remove('valid');
        phoneInput.classList.remove('valid');
        setTimeout(() => {
            document.getElementById('form-success').textContent = '';
        }, 3000);
    }
});
