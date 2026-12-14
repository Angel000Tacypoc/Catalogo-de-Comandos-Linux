# Catálogo de Comandos Linux

Aplicación web interactiva para aprender y consultar comandos esenciales de Linux. Incluye explicaciones, ejemplos y simulaciones visuales para explorar comandos, comodines (*wildcards*) y operadores de control.

## Funcionalidades

- Catálogo de comandos con búsqueda por nombre, categoría, descripción y opciones.
- Fichas con explicaciones y ejemplos de uso.
- Simulador interactivo de comodines para ver qué archivos coinciden con distintos patrones.
- Referencia de operadores de control (`;`, `&&`, `||` y `&`) con ejemplos y simulación paso a paso.
- Ejemplos con consejos de seguridad y una terminal visual que muestra resultados ilustrativos.

> **Importante:** las terminales y simulaciones son demostrativas. La aplicación no ejecuta comandos Linux en tu equipo.

## Tecnologías

- React 19 y TypeScript
- Vite 7
- Tailwind CSS 3
- React Router
- Radix UI y Lucide React

## Requisitos

- Node.js 20.19 o posterior (o 22.12 o posterior)
- npm
- Git

## Instalación y uso

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/Angel000Tacypoc/Catalogo-de-Comandos-Linux.git
cd Catalogo-de-Comandos-Linux
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre en el navegador la dirección que indique Vite (por defecto, `http://localhost:5173`).

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Comprueba los tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión compilada |
| `npm run lint` | Ejecuta ESLint |

## Estructura principal

```text
src/
├── components/   Componentes de interfaz y simuladores
├── data/         Datos del catálogo, comodines y operadores
├── pages/        Páginas de comandos, comodines y operadores
├── types/        Tipos de TypeScript
├── App.tsx       Rutas de la aplicación
└── main.tsx      Punto de entrada
```

## Contribuciones

Las contribuciones son bienvenidas. Puedes abrir un *issue* para reportar un problema o proponer una mejora, o enviar un *pull request* con tus cambios.
