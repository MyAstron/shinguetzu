export default function PortraitStage({ stance, onStanceChange }) {
  const isFour = stance === '4';

  return (
    <div className="lg:col-span-6 lg:sticky lg:top-[32px]">
      <div className="editorial-hover-box relative w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden">
        {/* Top Frame Metadata Bar */}
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant bg-light-surface-container-lowest">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span
              data-component-id="badge-dot"
              data-component-type="badge"
              data-component-variant="dot"
              role="status"
              aria-label="Placa editorial activa"
              className="inline-block w-2 h-2 rounded-full bg-light-primary shrink-0"
            />
            <span
              id="stance-plate-label"
              className="font-mono text-mono-sm uppercase text-light-on-surface truncate"
              data-design-text-token="mono-sm"
            >
              {isFour ? 'Placa A · Postura 4 Patas' : 'Placa B · Erguida 2 Patas'}
            </span>
          </div>

          {/* Stance Switcher */}
          <div
            id="stance-switcher"
            className="inline-flex items-center border border-light-outline-variant rounded-sm bg-light-surface shrink-0"
            role="group"
            aria-label="Postura del retrato"
          >
            <button
              id="btn-stance-4"
              type="button"
              aria-pressed={isFour}
              onClick={() => onStanceChange('4')}
              className={`px-gutter-sm py-gutter-xs font-mono text-mono-sm uppercase transition-colors duration-state-change ${
                isFour
                  ? 'bg-light-on-surface text-light-surface'
                  : 'bg-light-surface text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span data-design-text-token="mono-sm">4 Patas</span>
            </button>
            <button
              id="btn-stance-2"
              type="button"
              aria-pressed={!isFour}
              onClick={() => onStanceChange('2')}
              className={`px-gutter-sm py-gutter-xs font-mono text-mono-sm uppercase transition-colors duration-state-change ${
                !isFour
                  ? 'bg-light-on-surface text-light-surface'
                  : 'bg-light-surface text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span data-design-text-token="mono-sm">2 Patas</span>
            </button>
          </div>
        </div>

        {/* Portrait + Technical Callout Overlay */}
        <div className="relative w-full aspect-[3/4] max-h-[460px] lg:max-h-[760px] bg-light-surface-container-low overflow-hidden">
          <div id="stage-portrait" className="absolute inset-0">
            <img
              id="portrait-four-legs"
              src="./images/image_1.png"
              alt="Retrato de cuerpo completo de Shinguetzu, perra negra mestiza de Pastor Belga Malinois y Calupoh en postura de cuatro patas"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-out ${
                isFour ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
            <img
              id="portrait-two-legs"
              src="./images/image_2.png"
              alt="Retrato de cuerpo completo de Shinguetzu parada erguida sobre sus dos patas traseras"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-out ${
                !isFour ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />

            {/* Technical Callout Lines & Floating Tags: 4-Leg Stance */}
            <div
              id="overlay-four-legs"
              className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ease-out ${
                isFour ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <svg
                className="w-full h-full"
                viewBox="0 0 600 800"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <line x1="160" y1="270" x2="495" y2="270" stroke="#954524" strokeWidth="1.25" strokeDasharray="4 4" />
                <circle cx="160" cy="270" r="4" fill="#954524" />
                <line x1="230" y1="395" x2="540" y2="395" stroke="#221A17" strokeWidth="1.25" />
                <line x1="530" y1="395" x2="530" y2="652" stroke="#221A17" strokeWidth="1.25" />
                <line x1="522" y1="395" x2="538" y2="395" stroke="#221A17" strokeWidth="1.25" />
                <line x1="522" y1="652" x2="538" y2="652" stroke="#221A17" strokeWidth="1.25" />
                <circle cx="230" cy="395" r="4" fill="#221A17" />
                <line x1="92" y1="688" x2="515" y2="688" stroke="#954524" strokeWidth="1.25" />
                <line x1="92" y1="680" x2="92" y2="696" stroke="#954524" strokeWidth="1.25" />
                <line x1="515" y1="680" x2="515" y2="696" stroke="#954524" strokeWidth="1.25" />
              </svg>

              <div className="absolute top-[25%] right-2 lg:top-[28%] lg:right-gutter-md bg-light-surface-container-lowest/95 lg:bg-light-surface-container-lowest border border-light-primary px-2 py-1 lg:px-gutter-sm lg:py-gutter-xs rounded-sm">
                <span className="block font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
                  Altura Total (Orejas)
                </span>
                <span className="block font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                  65 – 70 CM APROX.
                </span>
              </div>

              <div className="absolute top-[51%] right-2 lg:top-[52%] lg:right-gutter-md bg-light-surface-container-lowest/95 lg:bg-light-surface-container-lowest border border-light-on-surface px-2 py-1 lg:px-gutter-sm lg:py-gutter-xs rounded-sm">
                <span className="block font-label text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
                  Cruz (4 Patas)
                </span>
                <span className="block font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                  48 – 53 CM APROX.
                </span>
              </div>

              <div className="absolute bottom-3 left-2 lg:bottom-gutter-lg lg:left-gutter-md bg-light-surface-container-lowest/95 lg:bg-light-surface-container-lowest border border-light-outline-variant px-2 py-1 lg:px-gutter-sm lg:py-gutter-xs rounded-sm">
                <span className="block font-label text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
                  Largo Nariz–Cola
                </span>
                <span className="block font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                  75 – 85 CM APROX.
                </span>
              </div>

              <div className="absolute top-2 left-2 lg:top-gutter-md lg:left-gutter-md bg-light-surface-container-low/95 lg:bg-light-surface-container-low border border-light-outline-variant px-2 py-1 lg:px-gutter-sm lg:py-gutter-xs rounded-sm">
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                  2 PATAS: 100 – 115 CM
                </span>
              </div>
            </div>

            {/* Technical Callout Lines & Floating Tags: 2-Leg Upright Stance */}
            <div
              id="overlay-two-legs"
              className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ease-out ${
                !isFour ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <svg
                className="w-full h-full"
                viewBox="0 0 600 800"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <line x1="300" y1="142" x2="520" y2="142" stroke="#954524" strokeWidth="1.25" />
                <line x1="512" y1="142" x2="512" y2="710" stroke="#954524" strokeWidth="1.25" />
                <line x1="504" y1="142" x2="520" y2="142" stroke="#954524" strokeWidth="1.25" />
                <line x1="504" y1="710" x2="520" y2="710" stroke="#954524" strokeWidth="1.25" />
                <circle cx="300" cy="142" r="4" fill="#954524" />
                <line x1="255" y1="355" x2="100" y2="355" stroke="#221A17" strokeWidth="1.25" strokeDasharray="4 4" />
                <circle cx="255" cy="355" r="4" fill="#221A17" />
              </svg>

              <div className="absolute top-[13%] right-2 lg:top-[14%] lg:right-gutter-md bg-light-surface-container-lowest/95 lg:bg-light-surface-container-lowest border border-light-primary px-2 py-1 lg:px-gutter-sm lg:py-gutter-xs rounded-sm">
                <span className="block font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
                  Parada en 2 Patas
                </span>
                <span className="block font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                  100 – 115 CM (1.0–1.15 M)
                </span>
              </div>

              <div className="absolute top-[40%] left-2 lg:left-gutter-md bg-light-surface-container-lowest/95 lg:bg-light-surface-container-lowest border border-light-on-surface px-2 py-1 lg:px-gutter-sm lg:py-gutter-xs rounded-sm">
                <span className="block font-label text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
                  Largo del Cuerpo
                </span>
                <span className="block font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                  55 – 63 CM APROX.
                </span>
              </div>

              <div className="absolute top-2 left-2 lg:top-gutter-md lg:left-gutter-md bg-light-surface-container-low/95 lg:bg-light-surface-container-low border border-light-outline-variant px-2 py-1 lg:px-gutter-sm lg:py-gutter-xs rounded-sm">
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                  CRUZ 4 PATAS: 48 – 53 CM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Caption Strip */}
        <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md">
          <span
            id="left-caption-primary"
            className="font-body text-body-md text-light-on-surface-variant"
            data-design-text-token="body-md"
          >
            LUNA  · Mestiza (Pastor Belga Malinois × Calupoh)
          </span>
          <span
            id="left-caption-secondary"
            className="font-mono text-mono-sm tabular-nums text-light-on-surface shrink-0 whitespace-nowrap"
            data-design-text-token="mono-sm"
          >
            15 KG
          </span>
        </div>
      </div>
    </div>
  );
}
