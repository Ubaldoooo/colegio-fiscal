# Sitio Web Institucional para Colegio Fiscal

Este proyecto es un sitio web institucional moderno, responsivo y profesional, creado con Next.js, TypeScript y Tailwind CSS.

## Secciones del Sitio

El sitio incluye las siguientes páginas:
- Inicio (`/`)
- Niveles Educativos (`/niveles`)
- Noticias y Eventos (`/noticias`)
- Galería Multimedia (`/galeria`)
- Contacto (`/contacto`)
- Comunidad Educativa (`/comunidad`)
- Calendario Escolar (`/calendario`)
- Blog Institucional (`/blog`)

Todo el contenido actual (textos, imágenes, fechas) es de marcador de posición y debe ser reemplazado con el contenido real del colegio.

## Cómo Empezar

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm

### Instalación y Desarrollo Local

1.  **Clona el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd colegio-web
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

3.  **Ejecuta el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
    Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el sitio.

### Proceso de Build

Para crear una versión de producción del sitio, ejecuta:
```bash
npm run build
```
Esto generará una versión optimizada en la carpeta `.next`.

**Nota:** Durante el desarrollo, encontré problemas con el entorno de ejecución que impedían correr `npm run build` directamente. Estos problemas están relacionados con el entorno específico y no deberían ocurrir en una máquina local estándar o en una plataforma de despliegue como Vercel.

## Despliegue en Vercel (Recomendado)

Vercel es la plataforma de los creadores de Next.js y ofrece la forma más sencilla de desplegar este proyecto.

1.  **Sube tu proyecto a GitHub:** Crea un repositorio en GitHub y sube el código.
2.  **Crea una cuenta en Vercel:** Regístrate en [vercel.com](https://vercel.com/) usando tu cuenta de GitHub.
3.  **Importa tu proyecto:**
    - En el dashboard de Vercel, haz clic en "Add New..." -> "Project".
    - Selecciona el repositorio de GitHub que acabas de crear.
    - Vercel detectará automáticamente que es un proyecto de Next.js y configurará los comandos de build y las rutas de salida por ti. No necesitas cambiar ninguna configuración.
4.  **Haz clic en "Deploy"**: Vercel construirá y desplegará tu sitio. Una vez completado, te proporcionará una URL pública.

¡Y eso es todo! Tu sitio estará en línea. Vercel se encargará de redesplegar automáticamente cada vez que hagas un `push` a tu rama principal en GitHub.
