import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { MAP_CENTER } from '../data/shinguetzu.js';

export default function LocationPlate() {
  const mapContainerRef = useRef(null);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el) return;

    const zoneMap = L.map(el, {
      center: MAP_CENTER,
      zoom: 16,
      zoomControl: true,
      scrollWheelZoom: false,
      attributionControl: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(zoneMap);

    const tilePane = zoneMap.getPane('tilePane');
    if (tilePane) {
      tilePane.style.filter = 'grayscale(0.45) sepia(0.18) brightness(1.03)';
    }

    L.circle(MAP_CENTER, {
      radius: 100,
      color: '#954524',
      fillColor: '#954524',
      fillOpacity: 0.18,
      weight: 1.5,
    }).addTo(zoneMap);

    return () => {
      zoneMap.remove();
    };
  }, []);

  return (
    <div className="lg:col-span-6 lg:sticky lg:top-[32px]">
      <div className="w-full bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden">
        {/* Top Frame Metadata Bar */}
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline-variant bg-light-surface-container-lowest">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="inline-block w-2 h-2 rounded-full bg-light-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm uppercase text-light-on-surface truncate" data-design-text-token="mono-sm">
              Placa F · Zona de Residencia
            </span>
          </div>
          <span
            className="font-mono text-mono-sm uppercase text-light-primary px-gutter-sm py-gutter-xs border border-light-outline-variant rounded-sm bg-light-surface shrink-0"
            data-design-text-token="mono-sm"
          >
            SEC. 06
          </span>
        </div>

        {/* Interactive Map Visual Body */}
        <div id="stage-location" className="bg-light-surface p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md">
          <div className="relative w-full aspect-[4/3] min-h-[260px] lg:min-h-[340px] border border-light-outline-variant rounded-sm overflow-hidden bg-light-surface-container-lowest">
            <div
              id="leaflet-zone-map"
              ref={mapContainerRef}
              role="region"
              aria-label="Mapa de zona aproximada en un radio de 100 metros, Zona 8 de Mixco, San Cristóbal 2"
              className="w-full h-full z-10"
            />
            <div className="absolute top-gutter-sm left-gutter-sm z-20 bg-light-surface-container-lowest border border-light-primary px-gutter-sm py-gutter-xs rounded-sm pointer-events-none">
              <span className="block font-label text-label-sm uppercase text-light-primary" data-design-text-token="label-sm">
                Zona 8 de Mixco
              </span>
              <span className="block font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">
                San Cristóbal 2
              </span>
            </div>
          </div>

          <div className="editorial-hover-box bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs min-w-0">
              <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">
                shield
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                Área aproximada.
              </span>
            </div>
            <span className="font-mono text-mono-sm uppercase text-light-primary shrink-0" data-design-text-token="mono-sm">
              *
            </span>
          </div>
        </div>

        {/* Caption Strip */}
        <div className="px-gutter-md py-gutter-sm border-t border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md">
          <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
            Zona 8 de Mixco · San Cristóbal 2
          </span>
          <span className="font-mono text-mono-sm tabular-nums text-light-on-surface shrink-0 whitespace-nowrap" data-design-text-token="mono-sm">
            *
          </span>
        </div>
      </div>
    </div>
  );
}
