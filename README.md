# Around the U.S.

Proyecto del Sprint 6 de TripleTen. Es una página web que muestra el perfil de un
explorador y una galería de lugares turísticos de Estados Unidos, donde el usuario
puede editar su perfil, agregar nuevas fotografías, darles "me gusta", eliminarlas
y verlas en una vista ampliada. El diseño y la maquetación (HTML y CSS) ya venían
construidos; mi trabajo en este sprint fue darle vida a la página con JavaScript
puro, sin frameworks ni librerías externas.

## Funcionalidad

- **Tarjetas dinámicas**: las fotografías ya no están escritas a mano en el HTML;
  se generan con JavaScript a partir de un array de datos y de un `<template>`,
  usando parámetros predeterminados ("Sin título" y una imagen de marcador de
  posición) si a una tarjeta le falta información.
- **Editar perfil**: un modal permite cambiar el nombre y la descripción del
  perfil. Al abrirse, muestra los valores actuales; al guardar, actualiza la
  página y se cierra.
- **Agregar tarjeta**: un modal con un formulario permite crear una tarjeta nueva
  con un título y un enlace a imagen, que aparece de inmediato al principio de la
  galería.
- **Me gusta**: un clic en el botón de corazón de cualquier tarjeta activa o
  desactiva el "me gusta".
- **Eliminar tarjeta**: un clic en el botón de papelera quita esa tarjeta de la
  página.
- **Vista ampliada**: un clic en la imagen de una tarjeta abre un modal con la
  foto en grande y su título.
- **Validación de formularios**: los formularios de "Editar perfil" y "Nuevo
  lugar" validan cada campo mientras el usuario escribe, mostrando el mensaje
  de error nativo del navegador en rojo debajo del campo y desactivando el
  botón "Guardar"/"Crear" hasta que todos los campos sean válidos.
- **Cerrar ventanas emergentes de más formas**: además del botón con la "X",
  cualquier modal puede cerrarse haciendo clic fuera de él (en la
  superposición oscura) o presionando la tecla Esc.

Toda esta información vive únicamente en el navegador: al recargar la página, los
cambios se pierden, ya que el proyecto todavía no está conectado a un servidor.

## Tecnologías utilizadas

- HTML5 semántico, incluyendo un elemento `<template>` para las tarjetas
- CSS3, siguiendo la metodología BEM, dividido en archivos independientes por bloque
- JavaScript (ES6+), organizado en módulos ES (`import`/`export`): manipulación
  del DOM, eventos, parámetros predeterminados, clonado de plantillas y la
  API nativa de validación de formularios (Constraint Validation API), sin
  frameworks ni dependencias externas

## Estructura del proyecto

```
├── index.html            # Documento principal, incluye el <template> de tarjeta
├── pages/
│   └── index.css          # Hoja de estilos que importa todos los bloques
├── blocks/                 # Un archivo CSS por componente (BEM)
├── images/                 # Íconos, imagen de perfil y placeholder de tarjetas
├── vendor/                 # Fuentes y normalize.css de terceros
└── scripts/
    ├── index.js             # Toda la lógica principal del proyecto
    └── validate.js           # Validación reutilizable de formularios
```

## Cómo verlo en el navegador

1. Clona o descarga este repositorio.
2. Abre `index.html` directamente en tu navegador, o publícalo con GitHub Pages.
3. Prueba el botón de editar del perfil, el botón "+" para agregar una tarjeta, el
   corazón de "me gusta", el ícono de eliminar y el clic sobre cualquier imagen.

## Proyecto publicado

[Agrega aquí el enlace a tu proyecto en GitHub Pages]
