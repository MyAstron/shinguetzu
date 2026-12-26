export default function RoutinesPlate() {
  return (
    <div className="lg:col-span-6 lg:sticky lg:top-[32px]">
      <div className="editorial-hover-box w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden">
        {/* Top Frame Metadata Bar */}
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant bg-light-surface-container-lowest">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="inline-block w-2 h-2 rounded-full bg-light-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm uppercase text-light-on-surface truncate" data-design-text-token="mono-sm">
              Placa C · Ciclos Diarios
            </span>
          </div>
          <span
            className="font-mono text-mono-sm uppercase text-light-primary px-gutter-sm py-gutter-xs border border-light-outline-variant rounded-sm bg-light-surface shrink-0"
            data-design-text-token="mono-sm"
          >
            Sec. 03
          </span>
        </div>

        {/* Routines Visual Body */}
        <div id="stage-cycles" className="bg-light-surface p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
          {/* Top: Minimalist Dog Food Bowl Visual */}
          <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
                Nutrición Diaria
              </span>
              <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant" data-design-text-token="mono-sm">
                2 TAZAS / TIEMPO
              </span>
            </div>
            <div className="flex items-center gap-gutter-lg">
              <svg className="w-24 h-16 shrink-0" viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M30 28C36 16 48 12 60 12C72 12 84 16 90 28" stroke="#954524" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="48" cy="21" r="2.2" fill="#954524" />
                <circle cx="60" cy="18" r="2.2" fill="#954524" />
                <circle cx="71" cy="22" r="2.2" fill="#954524" />
                <ellipse cx="60" cy="30" rx="38" ry="6" fill="#FCEAE5" stroke="#221A17" strokeWidth="1.5" />
                <path d="M22 30L14 64C14 67.5 34.6 70 60 70C85.4 70 106 67.5 106 64L98 30" stroke="#221A17" strokeWidth="1.5" fill="#FFF1EC" />
                <path d="M20 50H100" stroke="#DBC1B8" strokeWidth="1" />
              </svg>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                  05:00 &amp; 12:00
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  Concentrado + complementos naturales (85% si hay hueso crudo).
                </span>
              </div>
            </div>
          </div>

          {/* Middle: Sleep Cycle Indicator Graphic */}
          <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
                Ciclo de Sueño Nocturno
              </span>
              <span className="font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                ~9–10 HRS
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                <span data-design-text-token="mono-sm">19:00–21:00</span>
                <span className="text-light-primary" data-design-text-token="mono-sm">
                  DESCANSO
                </span>
                <span data-design-text-token="mono-sm">05:00–06:00</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex">
                <div className="w-1/6 bg-light-surface-container" />
                <div className="w-4/6 bg-light-on-surface" />
                <div className="w-1/6 bg-light-surface-container" />
              </div>
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                Sin cama fija · Siempre busca compañía para dormir.
              </span>
            </div>
          </div>

          {/* Bottom: Walk Schedule Badge */}
          <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
                Rutina de Paseos
              </span>
              <span className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                20 min – Varias horas
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                Correa corta con carros · Larga en espacios amplios
              </span>
            </div>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                directions_run
              </span>
              <span className="font-mono text-mono-sm tabular-nums uppercase" data-design-text-token="mono-sm">
                ~10 KM/H
              </span>
            </span>
          </div>
        </div>

        {/* Caption Strip */}
        <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md">
          <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
            2 Comidas · Sueño Nocturno · Paseos
          </span>
          <span className="font-mono text-mono-sm tabular-nums text-light-on-surface shrink-0 whitespace-nowrap" data-design-text-token="mono-sm">
            ~10 KM/H
          </span>
        </div>
      </div>
    </div>
  );
}
