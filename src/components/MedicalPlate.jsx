import { MEDICAL_TIMELINE } from '../data/shinguetzu.js';

export default function MedicalPlate() {
  return (
    <div className="lg:col-span-6 lg:sticky lg:top-[32px]">
      <div className="editorial-hover-box w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden">
        {/* Top Frame Metadata Bar */}
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant bg-light-surface-container-lowest">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="inline-block w-2 h-2 rounded-full bg-light-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm uppercase text-light-on-surface truncate" data-design-text-token="mono-sm">
              Placa D · Historial Clínico
            </span>
          </div>
          <span
            className="font-mono text-mono-sm uppercase text-light-primary px-gutter-sm py-gutter-xs border border-light-outline-variant rounded-sm bg-light-surface shrink-0"
            data-design-text-token="mono-sm"
          >
            Sec. 04
          </span>
        </div>

        {/* Clinical Record Visual Body */}
        <div id="stage-medical" className="bg-light-surface p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
          {/* Veterinary Header Card */}
          <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
                Ficha Clínica · Shinguetzu
              </span>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container">
                <span className="font-mono text-mono-sm uppercase" data-design-text-token="mono-sm">
                  No Esterilizada
                </span>
              </span>
            </div>

            {/* Flea/Tick Highlight */}
            <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
                  Antipulgas Activo
                </span>
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface" data-design-text-token="mono-sm">
                  18 DIC 2026
                </span>
              </div>
              <span className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
                Pipeta antipulgas
              </span>
              <div className="w-full h-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
                <div className="w-4/5 h-full bg-light-primary" />
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant" data-design-text-token="mono-sm">
                Cobertura estimada: 30 días · Próxima dosis: 17 ENE 2027
              </span>
            </div>
          </div>

          {/* Vaccine & Clinical Timeline */}
          <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
              Línea de Tiempo Preventiva
            </span>
            <ol className="relative border-l border-light-outline-variant ml-gutter-xs pl-gutter-md flex flex-col gap-gutter-md">
              {MEDICAL_TIMELINE.map((item) => (
                <li key={item.title} className="relative">
                  <span
                    className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-light-surface-container-lowest ${item.dotClass}`}
                  />
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                      {item.title}
                    </span>
                    <span className={`font-mono text-mono-sm ${item.statusClass}`} data-design-text-token="mono-sm">
                      {item.status}
                    </span>
                  </div>
                  <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                    {item.description}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Vet Contact Strip */}
          <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
              Vet. Adrian Obregón
            </span>
            <span className="font-mono text-mono-sm tabular-nums text-light-primary shrink-0" data-design-text-token="mono-sm">
              +502 3095 0271
            </span>
          </div>
        </div>

        {/* Caption Strip */}
        <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md">
          <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
            Pipeta: 18 DIC 2026 
          </span>
          <span className="font-mono text-mono-sm tabular-nums text-light-on-surface shrink-0 whitespace-nowrap" data-design-text-token="mono-sm">
            NO ESTERILIZADA
          </span>
        </div>
      </div>
    </div>
  );
}
