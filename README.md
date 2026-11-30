# Peor es Nada - Avisos

Aplicación móvil híbrida desarrollada con **Ionic**, **Angular** y **Capacitor** para la publicación, visualización y gestión de avisos comunitarios.

## Características

- **Listado de avisos** (`HomePage`): visualización de avisos ordenados con tarjetas dedicadas (`TarjetaAvisoComponent`).
- **Creación de avisos** (`CrearAvisoPage`): formulario reactivo con validaciones de título y descripción, y captura de fotografía mediante `@capacitor/camera`.
- **Eliminación con confirmación**: modal de confirmación (`ModalConfirmacionComponent`) antes de eliminar un aviso.
- **Persistencia local**: almacenamiento de avisos en el dispositivo usando `@capacitor/preferences` (`AvisosService`).

## Tecnologías

- [Ionic Framework](https://ionicframework.com/) `^9.0.0`
- [Angular](https://angular.dev/) `22.3.0` (componentes standalone)
- [Capacitor](https://capacitorjs.com/) `8.x` (`@capacitor/camera`, `@capacitor/preferences`, `@capacitor/app`, `@capacitor/haptics`, `@capacitor/keyboard`, `@capacitor/status-bar`)
- [Vitest](https://vitest.dev/) para pruebas unitarias
- [ESLint](https://eslint.org/) + `angular-eslint` para análisis estático

## Requisitos previos

- [Node.js](https://nodejs.org/) (LTS recomendado)
- npm

## Instalación y uso

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm start` | Inicia el servidor de desarrollo (`ng serve`) |
| `npm run build` | Genera la compilación de producción en `www/` |
| `npm test` | Ejecuta las pruebas unitarias con Vitest (`ng test`) |
| `npm run lint` | Ejecuta el linter ESLint (`ng lint`) |

## Estructura principal

```text
src/app/
├── components/
│   ├── modal-confirmacion/   # Modal para confirmar la eliminación de un aviso
│   └── tarjeta-aviso/        # Tarjeta reutilizable para mostrar cada aviso
├── home/                     # Página principal con el listado de avisos
├── models/
│   └── aviso.model.ts        # Interfaz Aviso
├── pages/
│   └── crear-aviso/          # Página con formulario reactivo y cámara
├── services/
│   └── avisos.service.ts     # Gestión y persistencia de avisos
└── app.routes.ts             # Rutas de la aplicación
```
