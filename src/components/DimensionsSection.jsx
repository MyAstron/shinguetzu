import { DIMENSIONS_TABLE } from '../data/shinguetzu.js';
import ShareSectionButton from './ShareSectionButton.jsx';

export default function DimensionsSection({ stance, onStanceChange }) {
  const isFour = stance === '4';

  const handleKeyDown = (mode) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onStanceChange(mode);
    }
  };

  return (
    <section
      id="section-dimensions"
      className="editorial-reveal py-gutter-xl lg:py-section flex flex-col gap-gutter-lg scroll-mt-8"
    >
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
            data-design-text-token="headline-lg"
          >
            Medidas Físicas
          </h2>
          <ShareSectionButton sectionId="section-dimensions" label="Medidas Físicas" />
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose" data-design-text-token="body-md">
          Medidas aproximadas en postura natural de cuatro patas y erguida sobre dos patas (pendientes de confirmar con cinta métrica). Selecciona una postura para alternar los marcadores del retrato.
        </p>
      </div>

      {/* Interactive Posture Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
        <div
          id="card-select-4leg"
          role="button"
          tabIndex={0}
          aria-pressed={isFour}
          onClick={() => onStanceChange('4')}
          onKeyDown={handleKeyDown('4')}
          data-component-id="card-interactive-2"
          data-component-type="card"
          data-component-variant="interactive"
          className={`h-full bg-light-surface-container-lowest border rounded-sm p-gutter-lg flex flex-col gap-gutter-xs cursor-pointer transition-colors duration-state-change ${
            isFour ? 'border-light-primary' : 'border-light-outline-variant hover:border-light-primary'
          }`}
        >
          <header>
            <h3 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
              Postura en 4 Patas
            </h3>
            <p className="font-mono text-mono-sm tabular-nums text-light-primary" data-design-text-token="mono-sm">
              48 – 53 CM A LA CRUZ
            </p>
          </header>
          <div>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              65 – 70 cm hasta la punta de las orejas.
            </p>
          </div>
        </div>

        <div
          id="card-select-2leg"
          role="button"
          tabIndex={0}
          aria-pressed={!isFour}
          onClick={() => onStanceChange('2')}
          onKeyDown={handleKeyDown('2')}
          data-component-id="card-interactive-2"
          data-component-type="card"
          data-component-variant="interactive"
          className={`h-full bg-light-surface-container-lowest border rounded-sm p-gutter-lg flex flex-col gap-gutter-xs cursor-pointer transition-colors duration-state-change ${
            !isFour ? 'border-light-primary' : 'border-light-outline-variant hover:border-light-primary'
          }`}
        >
          <header>
            <h3 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
              Parada en 2 Patas
            </h3>
            <p className="font-mono text-mono-sm tabular-nums text-light-primary" data-design-text-token="mono-sm">
              100 – 115 CM ERGUIDA
            </p>
          </header>
          <div>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              1.0 – 1.15 m de altura máxima parada.
            </p>
          </div>
        </div>
      </div>

      {/* Specification Table */}
      <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
        {DIMENSIONS_TABLE.map((row) => (
          <div key={row.label} className="py-gutter-md flex items-baseline justify-between gap-gutter-md">
            <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
              {row.label}
            </span>
            <span
              className={`font-mono text-mono-md tabular-nums ${
                row.highlight ? 'text-light-primary' : 'text-light-on-surface'
              }`}
              data-design-text-token="mono-md"
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
