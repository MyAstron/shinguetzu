import { MEDICAL_CARDS } from '../data/shinguetzu.js';
import ShareSectionButton from './ShareSectionButton.jsx';

export default function MedicalSection() {
  return (
    <div className="lg:col-span-6">
      <section id="section-medical" className="editorial-reveal flex flex-col gap-gutter-lg scroll-mt-8">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              data-design-text-token="headline-lg"
            >
              Vacunas y Antipulgas
            </h2>
            <ShareSectionButton sectionId="section-medical" label="Vacunas y Antipulgas" />
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose" data-design-text-token="body-md">
            Control preventivo vigente y contacto veterinario de cabecera.
          </p>
        </div>

        {/* Highlighted Flea & Tick Treatment Badge */}
        <div className="editorial-hover-box bg-light-surface-container-low border border-light-primary rounded-sm p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
              Último Tratamiento Antipulgas
            </span>
            <p className="font-title text-title-lg text-light-on-surface text-balance" data-design-text-token="title-lg">
              Pipeta antipulgas · Duración aprox. 30 días
            </p>
          </div>
          <span
            data-component-id="badge-status"
            data-component-type="badge"
            data-component-variant="status"
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant shrink-0 self-start sm:self-center"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              verified
            </span>
            <span className="font-mono text-mono-sm tabular-nums uppercase" data-design-text-token="mono-sm">
              18 DIC 2026
            </span>
          </span>
        </div>

        {/* Medical & Vaccine Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
          {MEDICAL_CARDS.map((card) => (
            <article
              key={card.title}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className={`h-full border rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-sm ${card.cardClass}`}
            >
              <header className="flex items-baseline justify-between gap-gutter-sm">
                <h3 className={`font-title text-title-md ${card.titleClass}`} data-design-text-token="title-md">
                  {card.title}
                </h3>
                <span className={`font-mono text-mono-sm ${card.badgeClass}`} data-design-text-token="mono-sm">
                  {card.badge}
                </span>
              </header>
              <div>
                <p className={`font-body text-body-md ${card.bodyClass}`} data-design-text-token="body-md">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
