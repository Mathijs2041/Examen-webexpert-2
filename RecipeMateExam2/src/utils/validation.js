export function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateLoginForm(email, password) {
    if (!email.trim()) {
        return 'E-mailadres is verplicht.';
    }

    if (!validateEmail(email)) {
        return 'Geef een geldig e-mailadres in.';
    }

    if (!password) {
        return 'Wachtwoord is verplicht.';
    }

    if (password.length < 6) {
        return 'Wachtwoord moet minstens 6 tekens bevatten.';
    }

    return null;
}

export function validateRegisterForm(name, email, password, confirmPassword) {
    if (!name.trim()) {
        return 'Naam is verplicht.';
    }

    if (name.trim().length < 2) {
        return 'Naam moet minstens 2 tekens bevatten.';
    }

    const loginError = validateLoginForm(email, password);

    if (loginError) {
        return loginError;
    }

    if (password !== confirmPassword) {
        return 'Wachtwoorden komen niet overeen.';
    }

    return null;
}