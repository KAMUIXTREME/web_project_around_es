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

function openModal(modal) {
  modal.classList.add("popup_is-opened");
}

function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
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
function fillProfileForm() {
  profileNameInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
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

  closeModal(editPopup);
}

// --- Modal "Agregar tarjeta" ---

// Limpia el formulario de nueva tarjeta y abre el modal
function handleOpenAddCardModal() {
  newCardForm.reset();
  openModal(newCardPopup);
}

// Crea la nueva tarjeta con los datos del formulario, la agrega a la lista
// y cierra el modal
function handleCardFormSubmit(evt) {
  evt.preventDefault();

  const nameValue = cardNameInput.value;
  const linkValue = cardLinkInput.value;

  renderCard(nameValue, linkValue, cardsList);

  closeModal(newCardPopup);
  newCardForm.reset();
}

// --- Renderizado de las tarjetas iniciales ---

initialCards.forEach((card) => {
  renderCard(card.name, card.link, cardsList);
});

// --- Escuchadores de eventos ---

// Perfil
profileEditButton.addEventListener("click", handleOpenEditModal);
editPopupCloseButton.addEventListener("click", () => closeModal(editPopup));
profileForm.addEventListener("submit", handleProfileFormSubmit);

// Nueva tarjeta
addCardButton.addEventListener("click", handleOpenAddCardModal);
newCardCloseButton.addEventListener("click", () => closeModal(newCardPopup));
newCardForm.addEventListener("submit", handleCardFormSubmit);

// Imagen ampliada
imagePopupCloseButton.addEventListener("click", () => closeModal(imagePopup));
