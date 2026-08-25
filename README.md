# Gutiérrez & Asociados - Sitio Web

Este es un proyecto web desarrollado con **Nuxt 3**, **Vue 3** y **Pinia**, enfocado en ofrecer servicios de consultoría contable, fiscal y atracción de talento, destacando un diseño moderno y atractivo basado en **Glassmorphism**.

## Tecnologías Principales

- **[Nuxt 3](https://nuxt.com/)**: Framework de Vue.js para renderizado del lado del servidor (SSR) y generación de sitios estáticos (SSG).
- **[Vue 3](https://vuejs.org/)**: Framework progresivo para construir interfaces de usuario.
- **[Pinia](https://pinia.vuejs.org/)**: Manejador de estado intuitivo, flexible y ligero para Vue.
- **[Lucide Icons](https://lucide.dev/)**: Conjunto de íconos limpios y modernos.
- **CSS Vanilla (Glassmorphism)**: Estilos y efectos de cristal utilizando variables, variables CSS, gradientes y `backdrop-filter`.

## Requisitos Previos

- [Node.js](https://nodejs.org/es/) (v18 o superior)
- npm o yarn

## Instalación

1. Clona este repositorio o descarga los archivos.
2. Abre una terminal en la raíz del proyecto.
3. Instala las dependencias:

```bash
npm install
```

## Entorno de Desarrollo

Para iniciar el servidor de desarrollo local, ejecuta:

```bash
npm run dev
```

El servidor estará disponible de forma predeterminada en el puerto `3025` según la configuración actual (`http://localhost:3025`).

## Scripts Disponibles

En el archivo `package.json`, tienes los siguientes comandos:

- `npm run dev`: Inicia el servidor de desarrollo en modo watch.
- `npm run build`: Construye la aplicación para producción.
- `npm run generate`: Genera las rutas estáticas para despliegue (SSG).
- `npm run preview`: Sirve localmente la aplicación compilada (útil para probar el build de producción).

## Estructura del Proyecto

- `components/`: Contiene todos los componentes reutilizables de Vue (Navbar, HeroSection, ServicesSection, Footer, etc.).
- `stores/`: Contiene los archivos de estado de Pinia (por ejemplo, lógica del cotizador).
- `pages/`: Contiene las rutas y páginas de la aplicación.
- `assets/` y `public/`: Directorios para almacenar estilos globales, imágenes y otros recursos estáticos.

## Diseño y Estilos

El diseño hace uso de:
- Gradientes suaves y paleta de colores corporativa (blanco, gris carbón, ámbar, tonos de café).
- Elementos translúcidos mediante `backdrop-filter: blur(16px)`.
- Tipografía moderna y responsive.

## Personalización

Para cambiar el logo, imágenes o textos principales:
1. Modifica los archivos en `components/`.
2. Las imágenes de fondo y assets visuales pueden actualizarse reemplazando los enlaces o archivos locales según sea el caso.
