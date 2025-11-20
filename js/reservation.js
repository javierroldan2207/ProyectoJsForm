import { showError, showSuccess } from "./validator.js";
import { createReservation } from "./api.js";

const form = document.querySelector("form");
const clientSelect = document.getElementById("clientId");

const loadClients = async () => {
    try {
        const response = await fetch("http://localhost:3000/clients");
        const clients = await response.   json();
        clients. forEach(client => {
            const option = document.createElement("option");
            option.value = client.id;       
            option.textContent = client.name;
            clientSelect.appendChild(option);
        });
    } catch (error) {
        console.error("Error al cargar clientes:", error);
    }
};

const checkDate =  date => {
    let valid = false;
    const selectedDate = new Date(date.value);
    const today = new Date();
    today.setHours(0,0,0,0);
    if(selectedDate <= today) showError(date, "Fecha debe ser posterior al día actual");
    else { showSuccess(date); valid = true; }
    return valid;
};

const checkTime = time => {
    let valid = false;
    const [h, m] = time.value.split(":").map(Number);
    if(h < 10 || (h > 22) || (h === 22 && m > 0)) showError(time, "Hora debe estar entre 10:00 y 22:00");
    else { showSuccess(time); valid = true; }
    return valid;
};

const checkNumberOfPeople = persons => {
    let valid = false;
    const n = parseInt(persons.value);
    if(isNaN(n) || n < 1 || n > 10) showError(persons, "Número de personas entre 1 y 10");
    else { showSuccess(persons); valid = true; }
    return valid;
};

const checkClientId = clientSelect => {
    let valid = false;
    if(clientSelect.value === "") showError(clientSelect, "Seleccione un cliente");
    else { showSuccess(clientSelect); valid = true; }
    return valid;
};

loadClients();

form.addEventListener("submit", async e => {
    e.preventDefault();
    const date = document.getElementById("date");
    const hour = document.getElementById("hour");
    const persons = document.getElementById("persons");
    const activity = document.getElementById("activity");

    const isFormValid = 
        checkDate(date) &&
        checkTime(hour) &&
        checkNumberOfPeople(persons) &&
        checkClientId(clientSelect) &&
        activity.value !== "";

    if(isFormValid){
        try {
            await createReservation({
                date: date.value,
                hour: hour.value,
                persons: persons.value,
                clientId: parseInt(clientSelect.value), 
                activity: activity.value
            });
            form.reset();
            clientSelect.value = ""; 
        } catch {
            alert("Error al registrar reserva");
        }
    }
});
