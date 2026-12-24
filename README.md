# Shinguetzu — Perfil Editorial (React / JSX)

> Dossier editorial interactivo migrado íntegramente a **React + JSX (`.jsx`) + Vite + Tailwind CSS**, conservando al 100% la fidelidad visual, interactividad y sistema de diseño **Huxley Editorial**.

## Resumen del Proyecto

Este proyecto transforma la maqueta estática original (`shinguetzu_perfil_editorial/code.html`) en un ecosistema modular de componentes `.jsx` desacoplados, mantenibles y listos para producción bajo la estructura y claridad de **MyAstron**.

## Arquitectura y Flujo Principal

```mermaid
flowchart LR
  Data["src/data/shinguetzu.js"] --> App["src/App.jsx"]
  App --> Rail["EditorialScrollRail.jsx"]
  App --> QR["QrActionButton.jsx + QrPassportModal.jsx"]
  App --> Plates["Placas Sticky (Portrait / Routines / Medical / Commands / Location)"]
  App --> Sections["Secciones Editoriales (01–06)"]
  Assets["public/images/"] --> Plates
```

## Estructura del Proyecto

```text
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── images/
│       ├── image_1.png
│       ├── image_2.png
│       └── shinguetzu_web_icon.jpg
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   └── shinguetzu.js
│   └── components/
│       ├── CommandsPlate.jsx
│       ├── CommandsSection.jsx
│       ├── DimensionsSection.jsx
│       ├── EditorialFooter.jsx
│       ├── EditorialScrollRail.jsx
│       ├── LocationPlate.jsx
│       ├── LocationSection.jsx
│       ├── MedicalPlate.jsx
│       ├── MedicalSection.jsx
│       ├── PortraitStage.jsx
│       ├── ProfileSection.jsx
│       ├── QrActionButton.jsx
│       ├── QrPassportModal.jsx
│       ├── RoutinesPlate.jsx
│       └── RoutinesSection.jsx
└── docs/
    ├── MANUAL_TECNICO.md
    └── MANUAL_USUARIO.md
```

## Inicio Rápido

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
npm run preview
```

## Documentación

- [Manual Técnico](docs/MANUAL_TECNICO.md)
- [Manual de Usuario](docs/MANUAL_USUARIO.md)
- [Sistema de Diseño Huxley Editorial](huxley_editorial_design_system.md)

## Mejoras Futuras

- Generar código QR dinámico real apuntando a la URL pública desplegada.
- Integrar el carnet de vacunación físico cuando esté disponible.
- Añadir modo oscuro aprovechando los tokens `dark-*` ya definidos en `tailwind.config.js`.
