import { setEventListeners, resetValidation } from "./validate.js";

// Array de tarjetas iniciales: cada objeto tiene el nombre del lugar
// y el enlace a su imagen.
const initialCards = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

// Configuración compartida con validate.js: selectores y clases que usa
// la validación de formularios.
const validationConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inputErrorClass: "popup__input_type_error",
};

// --- Elementos del DOM: plantilla y contenedor de tarjetas ---

const cardTemplate = document
  .querySelector("#card-template")
  .content.querySelector(".card");
const cardsList = document.querySelector(".cards__list");

// --- Elementos del DOM: modal "Editar perfil" ---

const editPopup = document.querySelector("#edit-popup");
const profileEditButton = document.querySelector(".profile__edit-button");
const editPopupCloseButton = editPopup.querySelector(".popup__close");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const profileForm = editPopup.querySelector(".popup__form");
const profileNameInput = profileForm.querySelector(".popup__input_type_name");
const profileDescriptionInput = profileForm.querySelector(
  ".popup__input_type_description"
);

// --- Elementos del DOM: modal "Agregar tarjeta" ---

const addCardButton = document.querySelector(".profile__add-button");
const newCardPopup = document.querySelector("#new-card-popup");
const newCardCloseButton = newCardPopup.querySelector(".popup__close");
const newCardForm = newCardPopup.querySelector(".popup__form");
const cardNameInput = newCardForm.querySelector(
  ".popup__input_type_card-name"
);
const cardLinkInput = newCardForm.querySelector(".popup__input_type_url");

// --- Elementos del DOM: modal de imagen ampliada ---

const imagePopup = document.querySelector("#image-popup");
const imagePopupCloseButton = imagePopup.querySelector(".popup__close");
const imagePopupImage = imagePopup.querySelector(".popup__image");
const imagePopupCaption = imagePopup.querySelector(".popup__caption");

// --- Funciones reutilizables para abrir y cerrar cualquier modal ---

// Cierra la ventana emergente que esté abierta al presionar Esc.
function handleEscClose(evt) {
  if (evt.key === "Escape") {
    const openedPopup = document.querySelector(".popup_is-opened");
    if (openedPopup) {
      closeModalAndResetForms(openedPopup);
    }
  }
}

function openModal(modal) {
  modal.classList.add("popup_is-opened");
  document.addEventListener("keydown", handleEscClose);
}

function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
  document.removeEventListener("keydown", handleEscClose);
}

// Cierra un modal y, además, limpia el estado de validación de ambos
// formularios (no tiene efecto visible sobre el formulario que no
// pertenece al modal cerrado, así que es seguro llamarla siempre).
function closeModalAndResetForms(modal) {
  closeModal(modal);
  resetValidation(profileForm, validationConfig);
  resetValidation(newCardForm, validationConfig);
}

// Cierra el modal si el clic ocurrió directamente sobre la superposición,
// es decir, fuera de la tarjeta blanca del contenido.
function handleOverlayClick(evt) {
  if (evt.target === evt.currentTarget) {
    closeModalAndResetForms(evt.currentTarget);
  }
}

// --- Controladores usados dentro de cada tarjeta ---

// Alterna el corazón activo/inactivo del botón "Me gusta"
function handleLikeButtonClick(evt) {
  evt.target.classList.toggle("card__like-button_is-active");
}

// Elimina del DOM la tarjeta a la que pertenece el botón presionado
function handleDeleteButtonClick(evt) {
  evt.target.closest(".card").remove();
}

// Rellena el modal de imagen ampliada con los datos de la tarjeta y lo abre
function handleCardImageClick(evt) {
  const image = evt.target;
  imagePopupImage.src = image.src;
  imagePopupImage.alt = image.alt;
  imagePopupCaption.textContent = image.alt;
  openModal(imagePopup);
}

// --- Creación y renderizado de tarjetas ---

// Crea un elemento de tarjeta a partir de un nombre y un enlace.
// Si falta algún dato, usa valores predeterminados razonables.
function getCardElement(name = "Sin título", link = "./images/placeholder.jpg") {
  const cardElement = cardTemplate.cloneNode(true);
  const cardImage = cardElement.querySelector(".card__image");
  const cardTitle = cardElement.querySelector(".card__title");
  const cardLikeButton = cardElement.querySelector(".card__like-button");
  const cardDeleteButton = cardElement.querySelector(".card__delete-button");

  cardImage.src = link;
  cardImage.alt = name;
  cardTitle.textContent = name;

  cardLikeButton.addEventListener("click", handleLikeButtonClick);
  cardDeleteButton.addEventListener("click", handleDeleteButtonClick);
  cardImage.addEventListener("click", handleCardImageClick);

  return cardElement;
}

// Crea una tarjeta con getCardElement() y la agrega al contenedor indicado
function renderCard(name, link, cardsContainer) {
  const cardElement = getCardElement(name, link);
  cardsContainer.prepend(cardElement);
}

// --- Modal "Editar perfil" ---

// Rellena los campos del formulario con los valores actuales del perfil
// y dispara el evento "input" para que la validación reconozca esos
// valores de inmediato (asignar .value por JS no dispara "input" solo).
function fillProfileForm() {
  profileNameInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
  profileNameInput.dispatchEvent(new Event("input"));
  profileDescriptionInput.dispatchEvent(new Event("input"));
}

// Rellena el formulario y luego abre el modal de edición de perfil
function handleOpenEditModal() {
  fillProfileForm();
  openModal(editPopup);
}

// Guarda los cambios del formulario de perfil y cierra el modal
function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  const nameValue = profileNameInput.value;
  const descriptionValue = profileDescriptionInput.value;

  profileTitle.textContent = nameValue;
  profileDescription.textContent = descriptionValue;

  closeModalAndResetForms(editPopup);
}

// --- Modal "Agregar tarjeta" ---

// Limpia el formulario de nueva tarjeta y abre el modal
function handleOpenAddCardModal() {
  newCardForm.reset();
  resetValidation(newCardForm, validationConfig);
  openModal(newCardPopup);
}

// Crea la nueva tarjeta con los datos del formulario, la agrega a la lista
// y cierra el modal
function handleCardFormSubmit(evt) {
  evt.preventDefault();

  const nameValue = cardNameInput.value;
  const linkValue = cardLinkInput.value;

  renderCard(nameValue, linkValue, cardsList);

  closeModalAndResetForms(newCardPopup);
  newCardForm.reset();
}

// --- Renderizado de las tarjetas iniciales ---

initialCards.forEach((card) => {
  renderCard(card.name, card.link, cardsList);
});

// --- Validación de formularios ---

setEventListeners(validationConfig);

// --- Escuchadores de eventos ---

// Perfil
profileEditButton.addEventListener("click", handleOpenEditModal);
editPopupCloseButton.addEventListener("click", () =>
  closeModalAndResetForms(editPopup)
);
profileForm.addEventListener("submit", handleProfileFormSubmit);
editPopup.addEventListener("mousedown", handleOverlayClick);

// Nueva tarjeta
addCardButton.addEventListener("click", handleOpenAddCardModal);
newCardCloseButton.addEventListener("click", () =>
  closeModalAndResetForms(newCardPopup)
);
newCardForm.addEventListener("submit", handleCardFormSubmit);
newCardPopup.addEventListener("mousedown", handleOverlayClick);

// Imagen ampliada
imagePopupCloseButton.addEventListener("click", () =>
  closeModalAndResetForms(imagePopup)
);
imagePopup.addEventListener("mousedown", handleOverlayClick);
