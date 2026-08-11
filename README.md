# ⚡ MetalEv-CL

**Gestor de Eventos de Metal en Chile**

MetalEv-CL es una aplicación web interactiva para registrar y visualizar eventos de metal en Chile, incluyendo festivales, conciertos nacionales e internacionales. La interfaz está pensada para centralizar la información de cada evento y ofrecer una experiencia simple, rápida y mantenible con una base moderna de TypeScript Vanilla.

> 🎓 **Proyecto Educativo:** Este repositorio forma parte del material práctico del curso **"Frontend Dinámico con TypeScript y Vite"**, enfocado en el aprendizaje de TypeScript, desarrollo web Vanilla y buenas prácticas de arquitectura frontend asistidas por Inteligencia Artificial.

## Sobre el Proyecto

Este repositorio corresponde al frontend del proyecto MetalEv-CL, una solución orientada a la consulta y administración visual de eventos de metal. La aplicación prioriza una arquitectura liviana, módulos nativos y tipado fuerte para mantener el código ordenado y escalable sin depender de frameworks pesados.

Además, el trabajo toma como contexto un proyecto backend de referencia enfocado en la gestión de eventos de metal en Chile, con una filosofía de desarrollo robusta. En esta versión frontend, ese contexto se complementa con una API mock local para facilitar la carga y prueba de datos.

## Tecnologías Utilizadas

- **TypeScript Vanilla** para tipado fuerte y lógica de UI sin frameworks pesados.
- **Vite** para desarrollo rápido, recarga en caliente y compilación moderna.
- **Tailwind CSS** para utilidades de estilo y composición visual rápida.
- **Sass** para organizar y mantener estilos con una sintaxis más flexible.
- **Módulos nativos de JavaScript** para composición limpia entre archivos.
- **Express.js** en la carpeta `/server` para la API mock de eventos de prueba.


## Estructura del Proyecto

```text
metalevcl-frontend/
├── public/
│   └── data/
│       └── events.json          # Datos estáticos de apoyo
├── server/
│   ├── data.js                  # Datos de prueba para la API mock
│   ├── package.json             # Dependencias del backend mock
│   └── server.js                # Servidor Express.js
├── src/
│   ├── components/              # Componentes de UI reutilizables
│   ├── models/                  # Tipos e interfaces de dominio
│   ├── services/                # Acceso y transformación de datos
│   ├── styles/                  # Estilos globales y SCSS
│   ├── utils/                   # Utilidades de formato y apoyo
│   └── views/                   # Vistas principales de la aplicación
├── index.html                   # Entrada principal de la app
├── package.json                 # Scripts y dependencias del frontend
├── tsconfig.json                # Configuración de TypeScript
└── vite.config.ts               # Configuración de Vite
```

## Instalación y Ejecución Local

### 1. Instalar dependencias

```bash
pnpm install
```

### 2. Ejecutar el servidor de desarrollo en caliente

```bash
pnpm run dev
```

### 3. Verificar tipos de TypeScript y compilar el proyecto

```bash
pnpm run build
```

## API Mock

El proyecto incluye una API mock simple ubicada en la carpeta `/server`, construida con Express.js. Desde allí se pueden consultar datos de prueba de eventos para apoyar el desarrollo, la demostración de la interfaz y las pruebas de consumo de datos.

### Cómo ejecutarla

1. Entrar a la carpeta del backend mock:

```bash
cd server
```

2. Instalar sus dependencias si aún no lo hiciste:

```bash
npm install
```

3. Levantar la API local:

```bash
npm start
```

La API queda disponible en `http://localhost:3000` con los endpoints `GET /api/v1/events` y `GET /api/v1/events-error`.


