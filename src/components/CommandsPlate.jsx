import { VOICE_COMMANDS } from '../data/shinguetzu.js';

export default function CommandsPlate() {
  return (
    <div className="lg:col-span-6 lg:sticky lg:top-[32px]">
      <div className="editorial-hover-box w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden">
        {/* Top Frame Metadata Bar */}
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant bg-light-surface-container-lowest">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="inline-block w-2 h-2 rounded-full bg-light-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm uppercase text-light-on-surface truncate" data-design-text-token="mono-sm">
              Placa E · Guía Rápida de Voz
            </span>
          </div>
          <span
            className="font-mono text-mono-sm uppercase text-light-primary px-gutter-sm py-gutter-xs border border-light-outline-variant rounded-sm bg-light-surface shrink-0"
            data-design-text-token="mono-sm"
          >
            Sec. 05
          </span>
        </div>

        {/* Commands Visual Body */}
        <div id="stage-commands" className="bg-light-surface p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
          <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
                Guía Rápida de Voz
              </span>
              <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant" data-design-text-token="mono-sm">
                EN / ES
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              Háblale con tono calmo y firme.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {VOICE_COMMANDS.map((cmd) => (
              <div
                key={cmd.title}
                className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex items-center justify-between gap-gutter-sm"
              >
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                  {cmd.title}
                </span>
                <div className="flex flex-wrap justify-end gap-gutter-xs">
                  {cmd.cues.map((cue) => (
                    <span
                      key={cue}
                      className="cmd-cue-tag px-gutter-sm py-gutter-xs rounded-full border border-light-outline-variant bg-light-surface font-mono text-mono-sm text-light-on-surface"
                      data-design-text-token="mono-sm"
                    >
                      {cue}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Caption Strip */}
        <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md">
          <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
            Comandos bilingües (ES / EN) · Voz calma
          </span>
          <span className="font-mono text-mono-sm tabular-nums text-light-on-surface shrink-0 whitespace-nowrap" data-design-text-token="mono-sm">
            5 ÓRDENES
          </span>
        </div>
      </div>
    </div>
  );
}
