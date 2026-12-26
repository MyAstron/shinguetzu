import { ROUTINE_TIMELINE } from '../data/shinguetzu.js';
import ShareSectionButton from './ShareSectionButton.jsx';

export default function RoutinesSection() {
  return (
    <div className="lg:col-span-6">
      <section id="section-cycles" className="editorial-reveal flex flex-col gap-gutter-lg scroll-mt-8">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              data-design-text-token="headline-lg"
            >
              Alimentación, Sueño y Paseos
            </h2>
            <ShareSectionButton sectionId="section-cycles" label="Alimentación, Sueño y Paseos" />
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose" data-design-text-token="body-md">
            Ritmo diario constante con dos comidas principales, complementos naturales y paseos adaptados a su energía y temperamento.
          </p>
        </div>

        {/* Editorial Timeline */}
        <ol className="relative border-l border-light-outline-variant ml-gutter-sm pl-gutter-lg flex flex-col gap-gutter-lg">
          {ROUTINE_TIMELINE.map((item) => (
            <li key={item.title} className="relative">
              <span
                className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-light-surface ${item.dotClass}`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                <h3 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                  {item.title}
                </h3>
                <span
                  className={`font-mono text-mono-sm tabular-nums ${
                    item.accent ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                  data-design-text-token="mono-sm"
                >
                  {item.time}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs" data-design-text-token="body-md">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Complementos, Premios y Precauciones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-sm"
          >
            <header className="flex items-baseline justify-between gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                Complementos y Premios
              </h3>
              <span className="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">
                Dieta
              </span>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              Huevo hervido (sin aceite ni condimentos), banano y plátano crudo, arroz hervido estilo japonés, avena/mosh tibia, huesos crudos (mín. 24 h congelados), menudos y pescuezos de pollo. Premios: Panchos (Cemaco).
            </p>
          </article>

          <article
            data-component-id="card-elevated"
            data-component-type="card"
            data-component-variant="elevated"
            className="h-full bg-light-surface-container-low border border-light-error rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-sm"
          >
            <header className="flex items-baseline justify-between gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                Precaución Alimentaria
              </h3>
              <span className="font-mono text-mono-sm uppercase text-light-error" data-design-text-token="mono-sm">
                Evitar
              </span>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
              Evitar picos y uñas de patas de pollo (solo seguros si la punta está recortada; en caso de duda, mejor evitarlos).
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
