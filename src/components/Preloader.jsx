import { useEffect, useState } from 'react';

const MIN_DISPLAY_MS = 1100;
const FADE_DURATION_MS = 420;

export default function Preloader({ onFinish }) {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    let fadeTimer;
    let finishTimer;
    let triggered = false;

    const triggerFadeOut = () => {
      if (triggered) return;
      triggered = true;
      const elapsed = Date.now() - startTime;
      const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);

      fadeTimer = window.setTimeout(() => {
        setFading(true);
        finishTimer = window.setTimeout(() => {
          setHidden(true);
          if (typeof onFinish === 'function') {
            onFinish();
          }
        }, FADE_DURATION_MS);
      }, wait);
    };

    if (document.readyState === 'complete') {
      triggerFadeOut();
    } else {
      window.addEventListener('load', triggerFadeOut, { once: true });
      // Fallback in case a slow external resource delays window.load
      fadeTimer = window.setTimeout(triggerFadeOut, 3000);
    }

    return () => {
      window.removeEventListener('load', triggerFadeOut);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish]);

  if (hidden) return null;

  return (
    <div
      id="editorial-preloader"
      role="status"
      aria-live="polite"
      aria-label="Cargando perfil de Shinguetzu"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-light-surface transition-opacity duration-500 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-gutter-md">
        <div className="relative w-44 h-28 flex items-end justify-center overflow-hidden">
          <svg
            className="preloader-dog w-40 h-24 overflow-visible"
            viewBox="0 0 160 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Subtle ground track */}
            <line
              className="preloader-ground"
              x1="10"
              y1="86"
              x2="150"
              y2="86"
              stroke="#DBC1B8"
              strokeWidth="1.5"
              strokeDasharray="10 8"
              strokeLinecap="round"
            />

            <g className="preloader-body">
              {/* Back-far leg */}
              <g className="preloader-leg preloader-leg-back-far">
                <path
                  d="M52 54 L44 68 L36 81"
                  stroke="#382E2B"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Front-far leg */}
              <g className="preloader-leg preloader-leg-front-far">
                <path
                  d="M99 52 L112 67 L122 80"
                  stroke="#382E2B"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Curled tail */}
              <g className="preloader-tail">
                <path
                  d="M44 46 C31 38, 22 25, 31 18 C37 14, 43 20, 38 26"
                  stroke="#221A17"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* Torso & chest */}
              <path
                d="M42 46 C50 38, 86 36, 104 42 C110 44, 111 55, 101 58 C84 62, 58 60, 44 55 C40 53, 39 49, 42 46 Z"
                fill="#221A17"
              />

              {/* Neck */}
              <path d="M95 43 L108 26 L120 34 L106 53 Z" fill="#221A17" />

              {/* Subtle terracotta collar accent */}
              <path
                d="M101 38 L113 43"
                stroke="#954524"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Head & muzzle */}
              <path
                d="M106 26 C112 20, 124 21, 129 27 L141 31 C143 32, 142 36, 138 37 L125 38 C118 39, 111 36, 106 32 Z"
                fill="#221A17"
              />

              {/* Ear back */}
              <path
                className="preloader-ear-back"
                d="M111 24 L110 10 L119 21 Z"
                fill="#382E2B"
              />
              {/* Ear front */}
              <path
                className="preloader-ear-front"
                d="M115 24 L120 9 L126 23 Z"
                fill="#221A17"
              />

              {/* Subtle amber eye highlight */}
              <circle cx="123" cy="29" r="1.4" fill="#B45D3A" />

              {/* Back-near leg */}
              <g className="preloader-leg preloader-leg-back-near">
                <path
                  d="M48 54 L36 69 L28 82"
                  stroke="#221A17"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Front-near leg */}
              <g className="preloader-leg preloader-leg-front-near">
                <path
                  d="M103 52 L117 66 L128 81"
                  stroke="#221A17"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </svg>
        </div>

        <div className="flex flex-col items-center gap-gutter-xs">
          <span
            className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant"
            data-design-text-token="mono-sm"
          >
            Shinguetzu · Cargando
          </span>
          <div className="w-32 h-px bg-light-outline-variant overflow-hidden">
            <div className="preloader-progress h-full w-1/2 bg-light-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
