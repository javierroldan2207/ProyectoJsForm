import { isRequired, isBetween, showError, showSuccess } from "./validator.js";
import { createClient } from "./api.js";

const isEmailValid = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isPhoneValid = phone => /^\d{9}$/.test(phone);
const isDniValid = dni => /^\d{8}[A-HJ-NP-TV-Z]$/.test(dni);
const isAgeValid = age => !isNaN(age) && age >= 18 && age <= 100;

export const checkName = name => {
    let valid = false;
    if(!isRequired(name.value)) showError(name, "El nombre es obligatorio");
    else if(!isBetween(name.value.length, 3, 40)) showError(name, "El nombre debe tener entre 3 y 40 caracteres");
    else { showSuccess(name); valid = true; }
    return valid;
};

export const checkEmail = email => {
    let valid = false;
    if(!isRequired(email.value)) showError(email, "El email es obligatorio");
    else if(!isEmailValid(email.value)) showError(email, "Email no válido");
    else { showSuccess(email); valid = true; }
    return valid;
};

export const checkPhone = phone => {
    let valid = false;
    if(!isRequired(phone.value)) showError(phone, "El teléfono es obligatorio");
    else if(!isPhoneValid(phone.value)) showError(phone, "Teléfono no válido");
    else { showSuccess(phone); valid = true; }
    return valid;
};

export const checkAge = age => {
    let valid = false;
    if(!isRequired(age.value)) showError(age, "La edad es obligatoria");
    else if(!isAgeValid(age.value)) showError(age, "Edad debe estar entre 18 y 100");
    else { showSuccess(age); valid = true; }
    return valid;
};

export const checkDNI = dni => {
    let valid = false;
    if(!isRequired(dni.value)) showError(dni, "El DNI es obligatorio");
    else if(!isDniValid(dni.value)) showError(dni, "DNI no válido");
    else { showSuccess(dni); valid = true; }
    return valid;
};

const form = document.querySelector("form");
form.addEventListener("submit", async e => {
    e.preventDefault();
    const name = document.getElementById("name");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const age = document.getElementById("age");
    const dni = document.getElementById("dni");

    const isFormValid = 
        checkName(name) && checkPhone(phone) && checkEmail(email) && checkAge(age) && checkDNI(dni);

    if(isFormValid){
        try {
            await createClient({
                name: name.value,
                phone: phone.value,
                email: email.value,
                age: age.value,
                dni: dni.value
            });
            form.reset();
        } catch (error) {
            alert("Error al crear cliente");
        }
    }
});
