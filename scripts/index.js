// Array de tarjetas iniciales: cada objeto tiene el nombre del lugar
// y el enlace a su imagen, tomados de las tarjetas hardcodeadas en el HTML.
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

// Recorremos el array y registramos el nombre de cada tarjeta en la consola.
// Todavía no mostramos las tarjetas en la página: eso llegará más adelante.
initialCards.forEach((card) => {
  console.log(card.name);
});

// --- Elementos del DOM que vamos a necesitar para el modal de perfil ---

// El modal "Editar perfil" en sí (contiene el formulario y el botón de cerrar)
const editPopup = document.querySelector("#edit-popup");

// El botón "Editar" de la sección de perfil, que abre el modal
const profileEditButton = document.querySelector(".profile__edit-button");

// El botón de cerrar (la X) dentro del modal de edición
const editPopupCloseButton = editPopup.querySelector(".popup__close");

// Los elementos de la página que muestran el nombre y la descripción actuales
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");

// El formulario del modal y sus dos campos de entrada
const profileForm = editPopup.querySelector(".popup__form");
const profileNameInput = profileForm.querySelector(".popup__input_type_name");
const profileDescriptionInput = profileForm.querySelector(
  ".popup__input_type_description"
);

// --- Funciones reutilizables para abrir y cerrar cualquier modal ---

// Recibe un elemento modal y lo hace visible agregando la clase correspondiente
function openModal(modal) {
  modal.classList.add("popup_is-opened");
}

// Recibe un elemento modal y lo oculta quitando la clase correspondiente
function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
}

// --- Funciones específicas del modal de perfil ---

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

// Controlador del envío del formulario de perfil
function handleProfileFormSubmit(evt) {
  // Evita que el navegador envíe el formulario de forma predeterminada
  evt.preventDefault();

  // Toma los valores actuales de los campos del formulario
  const nameValue = profileNameInput.value;
  const descriptionValue = profileDescriptionInput.value;

  // Actualiza el nombre y la descripción del perfil en la página
  profileTitle.textContent = nameValue;
  profileDescription.textContent = descriptionValue;

  // Cierra el modal una vez guardados los cambios
  closeModal(editPopup);
}

// --- Escuchadores de eventos ---

// Abrir el modal (con el formulario ya relleno) al hacer clic en "Editar"
profileEditButton.addEventListener("click", handleOpenEditModal);

// Cerrar el modal al hacer clic en el botón de cerrar (X)
editPopupCloseButton.addEventListener("click", () => closeModal(editPopup));

// Guardar los cambios y cerrar el modal al enviar el formulario
profileForm.addEventListener("submit", handleProfileFormSubmit);
