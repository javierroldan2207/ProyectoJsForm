import { isBetween,showError,showSuccess } from "./validator";

const isEmailValid = (email) => {
  const re = /^(([^<>()\].,;:\s@"]+(\.[()\[\\.,;:\s@"]+)*)|(".+"))@(([0−9]1,3\.[0−9]1,3\.[0−9]1,3\.[0−9]1,3)|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(email);
};

const isDniValid = (dni) => {
    const re =  /^\d{8}[A-HJ-NP-TV-Z]$/;
    return re.test(dni);
}

const isValidNumber = (number) => {
    const re = /^\d+$/;
    return re.test(number);
}

const checkUsername = (username) => {
    let valid = false;
    const min = 3,
          max = 25;
    const usernameLength = username.value.length;

    if(isBetween(usernameLength, min, max)) {
        showError(username, `El nombre debe estar entre  ${min} y ${max} caracteres.`);
    } else {
        showSuccess(username);
        valid = true;
    }
    return valid;
};

export const checkEmail = (email) => {
    let valid = false;
    if(!isEmailValid(email.value)) {
        showError(email, "El email no es valido.");
    } else {
        showSuccess(email);
        valid = true;
    }
    return valid;
}

