import ShareSectionButton from './ShareSectionButton.jsx';

export default function LocationSection() {
  return (
    <div className="lg:col-span-6">
      <section id="section-location" className="editorial-reveal flex flex-col gap-gutter-lg scroll-mt-8">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              data-design-text-token="headline-lg"
            >
              Zona de Residencia y Dueño
            </h2>
            <ShareSectionButton sectionId="section-location" label="Zona de Residencia y Dueño" />
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose" data-design-text-token="body-md">
            Zona 8 de Mixco, San Cristóbal 2. Avenida principal libre (sin garita ni portón de entrada), frente a un edificio de apartamentos verde y al par de una barbería.
          </p>
        </div>

        {/* Owner Contact Action Card */}
        <article
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md"
        >
          <header className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
              Dueño Principal · Llamadas por saldo (prioritario)
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface" data-design-text-token="title-lg">
              Cristopher Sic
            </h3>
            <p className="font-mono text-mono-md tabular-nums text-light-on-surface-variant" data-design-text-token="mono-md">
              +502 3574 1144 · Instagram @just._sic
            </p>
          </header>
          <footer className="flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <a
              href="tel:+50235741144"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-on-surface text-light-surface px-gutter-lg py-gutter-md rounded-sm uppercase tracking-widest hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                Llamar por Saldo
              </span>
            </a>

            <a
              href="https://wa.me/50235741144"
              target="_blank"
              rel="noopener noreferrer"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-on-surface border border-light-on-surface px-gutter-lg py-gutter-md rounded-sm uppercase tracking-widest hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat_bubble
              </span>
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                WhatsApp
              </span>
            </a>

            <a
              href="https://instagram.com/just._sic"
              target="_blank"
              rel="noopener noreferrer"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-md rounded-sm uppercase tracking-widest hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                alternate_email
              </span>
              <span className="font-label text-label-lg" data-design-text-token="label-lg">
                @just._sic
              </span>
            </a>
          </footer>
        </article>

        {/* Backup Contact Row */}
        <div className="editorial-hover-box border border-light-outline-variant rounded-sm px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md bg-light-surface-container-lowest">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
              Contacto de Respaldo
            </span>
            <span className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
              María Elvira
            </span>
          </div>
          <a
            href="tel:+50241111185"
            className="inline-flex items-center gap-gutter-xs font-mono text-mono-md tabular-nums text-light-primary hover:underline"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span data-design-text-token="mono-md">+502 4111 1185</span>
          </a>
        </div>
      </section>
    </div>
  );
}
