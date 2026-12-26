import { PROFILE_SPECS } from '../data/shinguetzu.js';
import ShareSectionButton from './ShareSectionButton.jsx';

export default function ProfileSection() {
  return (
    <section
      id="section-profile"
      className="editorial-reveal pb-gutter-xl lg:pb-section flex flex-col gap-gutter-lg scroll-mt-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <h2
          className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
          data-design-text-token="headline-lg"
        >
          Perfil e Identificación
        </h2>
        <ShareSectionButton sectionId="section-profile" label="Perfil e Identificación" />
      </div>

      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span
            data-component-id="badge-status"
            data-component-type="badge"
            data-component-variant="status"
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant"
          >
            <span className="material-symbols-outlined text-title-md text-light-tertiary" aria-hidden="true">
              home
            </span>
            <span className="font-label text-label-sm uppercase" data-design-text-token="label-sm">
              En Casa
            </span>
          </span>

          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container border border-light-error"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              priority_high
            </span>
            <span className="font-label text-label-sm uppercase" data-design-text-token="label-sm">
              No Esterilizada
            </span>
          </span>
        </div>

        <h1
          className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
          data-design-text-token="display-lg"
        >
          Shinguetzu, “Luna Nueva” (新月)
        </h1>
        <p
          className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose"
          data-design-text-token="body-lg"
        >
          Perra mestiza (Pastor Belga Malinois × Calupoh / Perro lobo de México) de pelaje negro sólido con brillo marrón muy sutil bajo la luz, ojos ámbar, orejas medianas erguidas y cola tupida enroscada en forma de rizo.
        </p>
      </div>

      {/* Aviso importante si alguien la encuentra */}
      <div className="editorial-hover-box bg-light-surface-container-low border border-light-primary rounded-sm p-gutter-md flex items-start gap-gutter-md">
        <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">
          campaign
        </span>
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
            Nota
          </span>
          <p className="font-body text-body-md text-light-on-surface text-pretty" data-design-text-token="body-md">
            Es muy nerviosa y desconfiada de desconocidos. No intentes perseguirla ni sujetarla bruscamente.
          </p>
        </div>
      </div>

      {/* Key Editorial Specs Grid */}
      <dl className="grid grid-cols-2 gap-x-gutter-lg gap-y-gutter-md pt-gutter-md border-t border-light-outline-variant">
        {PROFILE_SPECS.map((spec) => (
          <div key={spec.label} className="flex flex-col gap-gutter-xs">
            <dt className="font-label text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
              {spec.label}
            </dt>
            <dd
              className={
                spec.mono
                  ? 'font-mono text-mono-md tabular-nums text-light-on-surface'
                  : 'font-body text-body-md text-light-on-surface'
              }
              data-design-text-token={spec.mono ? 'mono-md' : 'body-md'}
            >
              {spec.value}
            </dd>
          </div>
        ))}
        <div className="col-span-2 flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
          <dt className="font-label text-label-sm uppercase text-light-on-surface-variant" data-design-text-token="label-sm">
            Señas Particulares y Collar
          </dt>
          <dd className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
            Mancha blanca pequeña en el pecho y pelo blanco en el vientre. Collar trenzado verde y amarillo con placa verde en forma de hueso grabada con “LUNA". Sin microchip ni pedigrí.
          </dd>
        </div>
      </dl>
    </section>
  );
}
