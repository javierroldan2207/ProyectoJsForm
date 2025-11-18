/*Formulario de creación de reserva
Debe incluir los siguientes campos:
Campo Validación mínima
Fecha Obligatoria, posterior al día actual
Hora Obligatoria (entre 10:00 y 22:00)
Número de
personas
Entre 1 y 10
ID del cliente
Debe existir en la API (verificación previa mediante GET
/clients/:id)
Tipo de actividad Obligatorio (selector con 3–5 opciones)*/
const baseUrl = "http://localhost:3000/clients";
import { isBetween, showError, showSuccess } from "./validator";

export const checkDate = (date) => {
    let valid = false;
    const selectedDate = new Date(date.value);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    if (selectedDate <= currentDate) {
        showError(date, "La fecha debe ser posterior al día actual.");
    } else {
        showSuccess(date);
        valid = true;
    }
    return valid;
};

export const checkTime = (time) => {
    let valid = false;
    const [h, m] = time.value.split(":").map(Number);
    if (h < 10 || (h >= 22 && m > 0) || h > 22) {
        showError(time, "La hora debe estar entre 10:00 y 22:00.");
    } else {
        showSuccess(time);
        valid = true;
    }
    return valid;
};

export const checkNumberOfPeople = (numberOfPeople) => {
    let valid = false;
    const number = parseInt(numberOfPeople.value, 10);
    if (isNaN(number) || number < 1 || number > 10) {
        showError(numberOfPeople, "El número de personas debe estar entre 1 y 10.");
    } else {
        showSuccess(numberOfPeople);
        valid = true;
    }
    return valid;
};


export const checkClientId = async (clientId) => {
    let valid = false;
    const id = clientId.value;
    try {
        const response = await fetch(`${baseUrl}/${id}`);
        if (response.ok) {
            const data = await response.json();
            if (data && data.id) {
                showSuccess(clientId);
                valid = true;
            } else {
                showError(clientId, "El ID del cliente no existe.");
            }
        } else {
            showError(clientId, "El ID del cliente no existe.");
        }
    } catch (error) {
        showError(clientId, "Error al verificar el ID del cliente.");
    }
    return valid;
};