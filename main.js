const form = document.getElementById('myForm');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const emailInput = document.getElementById('email');
const checkboxInput = document.getElementById('checkbox');
const clearBtn = document.getElementById('clearBtn');
const translateBtn = document.getElementById('translateBtn');
const sybmitBtn = document.getElementById('submitBtn');
const messageDiv = document.getElementById('message');
const greetingDiv = document.getElementById('greeting');

const texts = {
    ua: {
        formTitle: 'Реєстрація',
        loginText: 'Логін',
        emailText: 'Електронна пошта',
        passwordText: 'Пароль',
        rememberMe: 'Запамятати мене',
        submitButton: 'Підтвердити',
        greetingUser: 'Гість',
        clearButton: 'Очистити всі дані',
        translateButton: 'Змінити мову',
        languageChanged: 'Мову змінено на українську',
        dataCleared: 'Всі дані очищено',
    },
    en: {
        formTitle: 'Registration',
        loginText: 'Login',
        emailText: 'Email',
        passwordText: 'Password',
        rememberMe: 'Remember me',
        submitButton: 'Submit',
        greetingUser: 'Guest',
        clearButton: 'Clear all data',
        translateButton: 'Change language',
        languageChanged: 'Language changed to English',
        dataCleared: 'All data cleared',
    }
}

function loadLanguage() {
    let language = localStorage.getItem('language');
    if (!language) {
        language = 'ua';
        localStorage.setItem('language', language);
    }
    updateText(language);
}

translateBtn.addEventListener('click', () => {
    let language = localStorage.getItem('language');
    language = language === 'ua' ? 'en' : 'ua';
    localStorage.setItem('language', language);
    updateText(language);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!emailInput.value.includes('@')) {
        messageDiv.textContent = 'Електронна пошта має містити символ @.';
        messageDiv.style.color = 'red';
        return;
    }
    if (passwordInput.value.length < 8) {
        messageDiv.textContent = 'Пароль має містити більше 8 символів.';
        messageDiv.style.color = 'red';
        return;
    }

    if (checkboxInput.checked) {
        setCookie('login', loginInput.value, 7);
    }

    if (errors.length > 0) {
        messageDiv.textContent = errors.join(' ');
        messageDiv.style.color = 'red';
        return;
    }

    messageDiv.textContent = 'Form submitted successfully!';
    messageDiv.style.color = 'green';
    greetingDiv.textContent = `${texts[language].greetingUser}: ${loginInput.value}`;
});

clearBtn.addEventListener('click', () => {
    deleteAllCookies();
    localStorage.clear();

    let language = 'ua';
    localStorage.setItem('language', language);

    updateText(language);

    greetingDiv.textContent = texts[language].greetingUser;
    showMessage(texts[language].dataCleared, 'green');
});

function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${name}=${value};expires=${expires};path=/`;
}

function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let c of cookies) {
        const [key, value] = c.split('=');
        if (key === name) return value;
    }
    return '';
}

function deleteAllCookies() {
    const cookies = document.cookie.split("; ");
    for (let c of cookies) {
        const eqPos = c.indexOf("=");
        const name = eqPos > -1 ? c.substr(0, eqPos) : c;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
    }
}

function showMessage(text, color = 'green') {
    messageDiv.textContent = text;
    messageDiv.style.color = color;
    messageDiv.classList.add('show');

    setTimeout(() => {
        messageDiv.classList.remove('show');
        messageDiv.textContent = '';
    }, 3000);
}

function updateText(language) {
    const formTitle = form.querySelector('h2')
    formTitle.textContent = texts[language].formTitle;

    const labels = form.querySelectorAll('label');
    labels.forEach(label => {
        if (label.htmlFor === 'login') label.textContent = texts[language].loginText;
        if (label.htmlFor === 'email') label.textContent = texts[language].emailText;
        if (label.htmlFor === 'password') label.textContent = texts[language].passwordText;
        if (label.htmlFor === 'checkbox') label.textContent = texts[language].rememberMe;
    });

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.textContent = texts[language].submitButton;

    const clearBtn = document.getElementById('clearBtn');
    clearBtn.textContent = texts[language].clearButton;

    const translateBtn = document.getElementById('translateBtn');
    translateBtn.textContent = texts[language].translateButton;

    greetingDiv.textContent = texts[language].greetingUser;

    showMessage(texts[language].languageChanged, 'green');
}

