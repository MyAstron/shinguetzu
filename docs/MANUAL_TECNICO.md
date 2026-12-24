# Manual Técnico — Shinguetzu Perfil Editorial (React / JSX)

## 1. Stack Tecnológico

- **React 18** (`.jsx`) como motor de componentes e interactividad.
- **Vite 6** como bundler y servidor de desarrollo.
- **Tailwind CSS 3** con todos los tokens de diseño de `huxley_editorial_design_system.md` (colores, tipografía, espaciado, radios y transiciones).
- **Leaflet 1.9.4** para el mapa de privacidad con radio de 100 metros (sin pin exacto).
- **Tipografías**: Playfair Display, Raleway, Red Hat Mono y Material Symbols Outlined.

## 2. Gestión de Estado

El estado global mínimo reside en `src/App.jsx`:

- `stance` (`'4' | '2'`): sincroniza el selector de postura del retrato (`PortraitStage`), las tarjetas interactivas (`DimensionsSection`) y la transición automática al hacer scroll con `IntersectionObserver`.
- `activeSection` (`string`): mantiene sincronizado el índice editorial lateral (`EditorialScrollRail`).
- `isQrOpen` (`boolean`): controla el `<dialog>` nativo de `QrPassportModal`.

El estado local de resaltado de comandos de voz (`selectedCue`) vive encapsulado en `CommandsPlate.jsx`.

## 3. Datos Centralizados

Toda la información estructurada (índice lateral, ficha de perfil, tabla de medidas, rutinas, línea de tiempo clínica, tarjetas médicas, comandos bilingües y coordenadas del mapa) se exporta desde `src/data/shinguetzu.js`.

## 4. Activos Estáticos

Las imágenes y el favicon se sirven desde `public/images/`:

- `/images/image_1.png` — Retrato en postura de 4 patas.
- `/images/image_2.png` — Retrato erguido en 2 patas.
- `/images/shinguetzu_web_icon.jpg` — Favicon editorial.

## 5. Verificación

```bash
npm run build
```

La compilación de producción se genera en `dist/`.
