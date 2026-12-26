import { VOICE_COMMANDS } from '../data/shinguetzu.js';
import ShareSectionButton from './ShareSectionButton.jsx';

export default function CommandsSection() {
  return (
    <div className="lg:col-span-6">
      <section id="section-commands" className="editorial-reveal flex flex-col gap-gutter-lg scroll-mt-8">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance"
              data-design-text-token="headline-lg"
            >
              Comandos Básicos
            </h2>
            <ShareSectionButton sectionId="section-commands" label="Comandos Básicos" />
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose" data-design-text-token="body-md">
            Responde principalmente a órdenes esenciales y aún está aprendiendo sus variaciones en inglés y español. Úsalos con voz tranquila y sin movimientos bruscos.
          </p>
        </div>

        <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
          {VOICE_COMMANDS.map((cmd) => (
            <div key={cmd.title} className="py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                {cmd.title}
              </span>
              <span className="font-mono text-mono-md text-light-primary" data-design-text-token="mono-md">
                {cmd.summary}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
