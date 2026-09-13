// Muestra el mensaje de error por defecto del navegador debajo del campo
// y marca el campo como inválido con la clase correspondiente.
function showInputError(formElement, inputElement, errorMessage, config) {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.add(config.inputErrorClass);
  errorElement.textContent = errorMessage;
}

// Oculta el mensaje de error de un campo y le quita la marca de inválido.
function hideInputError(formElement, inputElement, config) {
  const errorElement = formElement.querySelector(`#${inputElement.id}-error`);
  inputElement.classList.remove(config.inputErrorClass);
  errorElement.textContent = "";
}

// Revisa la validez de un campo y muestra u oculta su mensaje de error.
function checkInputValidity(formElement, inputElement, config) {
  if (inputElement.validity.valid) {
    hideInputError(formElement, inputElement, config);
  } else {
    showInputError(
      formElement,
      inputElement,
      inputElement.validationMessage,
      config
    );
  }
}

// Indica si al menos un campo de la lista es inválido.
function hasInvalidInput(inputList) {
  return inputList.some((inputElement) => !inputElement.validity.valid);
}

// Activa o desactiva el botón de envío según la validez de los campos.
function toggleButtonState(inputList, buttonElement) {
  buttonElement.disabled = hasInvalidInput(inputList);
}

// Conecta los eventos de validación a los campos de un formulario.
function setFormEventListeners(formElement, config) {
  const inputList = Array.from(
    formElement.querySelectorAll(config.inputSelector)
  );
  const buttonElement = formElement.querySelector(config.submitButtonSelector);

  toggleButtonState(inputList, buttonElement);

  inputList.forEach((inputElement) => {
    inputElement.addEventListener("input", () => {
      checkInputValidity(formElement, inputElement, config);
      toggleButtonState(inputList, buttonElement);
    });
  });
}

// Envuelve todo el código que agrega los addEventListener de validación
// a cada uno de los formularios del documento.
function setEventListeners(config) {
  const formList = Array.from(document.querySelectorAll(config.formSelector));
  formList.forEach((formElement) => {
    setFormEventListeners(formElement, config);
  });
}

// Limpia los mensajes de error de un formulario y desactiva su botón.
// Se usa cada vez que una ventana emergente se cierra.
function resetValidation(formElement, config) {
  const inputList = Array.from(
    formElement.querySelectorAll(config.inputSelector)
  );
  const buttonElement = formElement.querySelector(config.submitButtonSelector);

  inputList.forEach((inputElement) => {
    hideInputError(formElement, inputElement, config);
  });

  buttonElement.disabled = true;
}

export { setEventListeners, resetValidation };
