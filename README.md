# Around the U.S.

Proyecto del Sprint 6 de TripleTen. Es una página web que muestra el perfil de un
explorador y una galería de lugares turísticos de Estados Unidos. El diseño y la
maquetación (HTML y CSS) ya venían construidos; mi trabajo en este sprint es darle
vida a la página con JavaScript puro, sin frameworks ni librerías externas.

El proyecto se entrega por etapas, y este README se irá actualizando conforme avance
cada una.

## Estado actual del proyecto

Hasta ahora está implementado lo siguiente:

- **Datos de las tarjetas**: un array `initialCards` con seis objetos (`name` y
  `link`), tomados de las tarjetas que originalmente estaban escritas a mano en el
  HTML. Por ahora solo se recorren con `forEach()` para confirmar que los datos son
  correctos; todavía no se generan en pantalla desde el array.
- **Modal "Editar perfil"**: el usuario puede abrir la ventana emergente desde el
  botón de edición del perfil, ver los campos "Nombre" y "Acerca de mí" ya rellenados
  con la información actual, modificarlos y guardarlos. Al guardar, el perfil de la
  página se actualiza al instante y el modal se cierra. También puede cerrarse sin
  guardar cambios con el botón de la "X".

Lo que todavía no está implementado (llegará en etapas posteriores del sprint):
renderizar las tarjetas en pantalla a partir del array, agregar tarjetas nuevas,
dar "me gusta", eliminar tarjetas y abrir la vista ampliada de una imagen.

## Tecnologías utilizadas

- HTML5 semántico
- CSS3, siguiendo la metodología BEM, dividido en archivos independientes por bloque
- JavaScript (ES6), sin frameworks ni dependencias externas

## Estructura del proyecto

```
├── index.html          # Documento principal
├── pages/
│   └── index.css        # Hoja de estilos que importa todos los bloques
├── blocks/               # Un archivo CSS por componente (BEM)
├── images/               # Íconos e imágenes del sitio
├── vendor/               # Fuentes y normalize.css de terceros
└── scripts/
    └── index.js          # Toda la lógica de JavaScript del proyecto
```

## Cómo verlo en el navegador

1. Clona o descarga este repositorio.
2. Abre `index.html` directamente en tu navegador.
3. Abre la consola de desarrollador para ver el registro de las tarjetas iniciales.
4. Haz clic en el botón de editar del perfil para probar el modal.
