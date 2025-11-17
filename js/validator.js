export const isRequiered = value => value !== ""? true : false;

export const isBetween = (length,min,max) =>  length > max || length < min;

export const showError = (input, message) => {
    const formField = input.parentElement;
    formField.classList.remove("success");
    formField.classList.add("error");

    const error = formField.querySelector("small");
    error.textContent = message;
};

export const showSuccess = (input) => {
    const formField = input.parentElement;
    formField.classList.remove("error");
    formField.classList.add("success");

    const error = formField.querySelector("small");
    error.textContent = "";
};