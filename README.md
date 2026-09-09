# ⚡ MetalEv-CL

**Gestor de Eventos de Metal en Chile**

MetalEv-CL es una aplicación web interactiva para registrar y visualizar eventos de metal en Chile, incluyendo festivales, conciertos nacionales e internacionales. La interfaz está pensada para centralizar la información de cada evento y ofrecer una experiencia simple, rápida y mantenible con una base moderna de TypeScript Vanilla.

> 🎓 **Proyecto Educativo:** Este repositorio forma parte del material práctico del curso **"Frontend Dinámico con TypeScript y Vite"**, enfocado en el aprendizaje de TypeScript, desarrollo web Vanilla y buenas prácticas de arquitectura frontend asistidas por Inteligencia Artificial.

## Sobre el Proyecto

Este repositorio corresponde al frontend del proyecto MetalEv-CL, una solución orientada a la consulta y administración visual de eventos de metal. La aplicación prioriza una arquitectura liviana, módulos nativos y tipado fuerte para mantener el código ordenado y escalable sin depender de frameworks pesados.

Además, el trabajo toma como contexto un proyecto backend de referencia enfocado en la gestión de eventos de metal en Chile, con una filosofía de desarrollo robusta. El frontend consume la API REST real en `localhost:8080` mediante llamadas directas desde el navegador.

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

## Backend API (localhost:8080)

El frontend consume endpoints directos del backend:

- `http://localhost:8080/api/v1/recitals`
- `http://localhost:8080/api/v1/venues`

### Requisitos

1. Tener la API backend corriendo en `http://localhost:8080`.
2. Endpoints principales disponibles:
	- `GET /api/v1/recitals`
	- `POST /api/v1/recitals`
	- `GET /api/v1/venues`
	- `GET /healthcheck`

Puedes revisar ejemplos de payloads y respuestas en:

- `http://localhost:8080/api-docs`
- `http://localhost:8080/swagger-ui/index.html`

## API Mock opcional

La carpeta `/server` se mantiene para pruebas locales aisladas, pero no es la fuente principal de datos de la app integrada.


