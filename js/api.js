const BASE_URL = "http://localhost:3000";

export const getClientById = async (id) => {
    const response = await fetch(`${BASE_URL}/clients/${id}`);
    if(!response.ok) throw new Error("Cliente no encontrado");
    return response.json();
};

export const createClient = async (client) => {
    const response = await fetch(`${BASE_URL}/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(client)
    });
    return response.json();
};

export const createReservation = async (reservation) => {
    const response = await fetch(`${BASE_URL}/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservation)
    });
    return response.json();
};
