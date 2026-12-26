import { RAIL_ITEMS } from '../data/shinguetzu.js';

export default function EditorialScrollRail({ activeId, onNavigate }) {
  return (
    <nav
      id="editorial-scroll-rail"
      aria-label="Índice editorial"
      className="fixed right-2 lg:right-gutter-lg top-1/2 -translate-y-1/2 z-30 flex flex-col items-center lg:items-end gap-2 lg:gap-gutter-md bg-light-surface/95 border border-light-outline-variant lg:border-0 lg:bg-transparent px-1 py-2 lg:p-0 rounded-full lg:rounded-sm"
    >
      {RAIL_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-rail-target={item.id}
            aria-label={`Sección ${item.num} ${item.label}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.id);
            }}
            className={`rail-link group flex flex-col lg:flex-row items-center gap-0.5 lg:gap-gutter-xs px-0.5 py-0.5 lg:px-0 transition-colors duration-state-change ${
              isActive
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span className="font-mono text-mono-sm tabular-nums leading-none lg:leading-normal" data-design-text-token="mono-sm">
              {item.num}
              <span className="hidden lg:inline">/{item.label}</span>
            </span>
            <span
              className={`rail-tick block h-0.5 lg:h-px rounded-full lg:rounded-none transition-all duration-state-change ${
                isActive
                  ? 'w-2.5 lg:w-4 bg-light-primary'
                  : 'w-1.5 lg:w-2 bg-light-outline-variant group-hover:bg-light-primary'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
