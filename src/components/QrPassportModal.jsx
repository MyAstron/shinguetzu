import { useCallback, useEffect, useState } from 'react';
import QRCode from 'qrcode';

const PRODUCTION_QR_URL = 'https://myastron.github.io/shinguetzu/';
const BACKGROUND_IMAGE_SRC = './images/image_1.png';
const FADE_DURATION_MS = 280;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function generatePassportCanvasBlob() {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Solid base fill matching editorial charcoal
  ctx.fillStyle = '#221A17';
  ctx.fillRect(0, 0, width, height);

  // Draw blurred 4-leg portrait cover-cropped
  try {
    const img = await loadImage(BACKGROUND_IMAGE_SRC);
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    const bleed = 64; // prevents translucent blur edges
    let drawW;
    let drawH;
    let offsetX;
    let offsetY;

    if (imgRatio > canvasRatio) {
      drawH = height + bleed * 2;
      drawW = drawH * imgRatio;
      offsetX = (width - drawW) / 2;
      offsetY = -bleed;
    } else {
      drawW = width + bleed * 2;
      drawH = drawW / imgRatio;
      offsetX = -bleed;
      offsetY = (height - drawH) / 2;
    }

    ctx.save();
    if ('filter' in ctx) {
      ctx.filter = 'blur(26px)';
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    ctx.restore();
  } catch {
    // Keep solid charcoal base if image cannot be decoded
  }

  // Warm dark translucent veil for high contrast
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, 'rgba(34, 26, 23, 0.58)');
  gradient.addColorStop(0.5, 'rgba(34, 26, 23, 0.48)');
  gradient.addColorStop(1, 'rgba(34, 26, 23, 0.68)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Subtle editorial inner hairline frame
  ctx.strokeStyle = 'rgba(255, 248, 246, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  // 1. Top title: "Shinguetzu:"
  ctx.fillStyle = '#FFF8F6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 96px "Playfair Display", Georgia, serif';
  ctx.fillText('Shinguetzu:', width / 2, 230);

  // 2. Centered crisp QR code box
  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, PRODUCTION_QR_URL, {
    width: 600,
    margin: 4,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#221A17',
      light: '#FFFFFF',
    },
  });

  const qrBoxSize = 660;
  const qrBoxX = (width - qrBoxSize) / 2;
  const qrBoxY = 355;

  // Soft shadow + white rounded backing
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 16);
  ctx.fill();
  ctx.restore();

  // Sharp QR rendering inside white card
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(qrCanvas, qrBoxX + 30, qrBoxY + 30, qrBoxSize - 60, qrBoxSize - 60);

  // 3. Bottom subtitle: "Luna"
  ctx.fillStyle = '#FFF8F6';
  ctx.font = 'italic 500 84px "Playfair Display", Georgia, serif';
  ctx.fillText('Luna', width / 2, 1145);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('No se pudo generar la imagen del pasaporte QR.'));
      },
      'image/png',
      1.0
    );
  });
}

export default function QrPassportModal({ isOpen, onClose }) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);
  const [qrSvg, setQrSvg] = useState('');
  const [isSharing, setIsSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState('');

  // Generate real scannable SVG QR once
  useEffect(() => {
    let active = true;
    QRCode.toString(PRODUCTION_QR_URL, {
      type: 'svg',
      margin: 4,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#221A17',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {
        if (active) setQrSvg('');
      });

    return () => {
      active = false;
    };
  }, []);

  // Smooth fade-in / fade-out mount lifecycle
  useEffect(() => {
    let frameId;
    let closeTimer;

    if (isOpen) {
      setShouldRender(true);
      setShareFeedback('');
      frameId = window.requestAnimationFrame(() => {
        frameId = window.requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    } else {
      setIsVisible(false);
      closeTimer = window.setTimeout(() => {
        setShouldRender(false);
      }, FADE_DURATION_MS);
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [isOpen]);

  // Close on Escape key + lock background scroll while open
  useEffect(() => {
    if (!shouldRender) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [shouldRender, onClose]);

  const handleShareQr = useCallback(async () => {
    if (isSharing) return;
    setIsSharing(true);
    setShareFeedback('');

    try {
      const blob = await generatePassportCanvasBlob();
      const file = new File([blob], 'Shinguetzu-QR.png', { type: 'image/png' });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] }) &&
        typeof navigator.share === 'function'
      ) {
        await navigator.share({
          files: [file],
          title: 'Shinguetzu - Luna',
          text: `Pasaporte digital de Shinguetzu (Luna): ${PRODUCTION_QR_URL}`,
        });
        setShareFeedback('Pasaporte compartido.');
      } else {
        // Fallback: download PNG automatically
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Shinguetzu-QR.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        setShareFeedback('Imagen descargada: Shinguetzu-QR.png');
      }
    } catch (err) {
      // Ignore user cancellation from native share sheet
      if (err && err.name === 'AbortError') {
        setShareFeedback('');
      } else {
        setShareFeedback('No se pudo compartir. Intenta nuevamente.');
      }
    } finally {
      setIsSharing(false);
    }
  }, [isSharing]);

  if (!shouldRender) return null;

  return (
    <div
      id="pet-qr-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-qr-title"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#221A17]/65 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Passport Card: click stops propagation so only outside backdrop closes */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-[360px] sm:max-w-[390px] rounded-md overflow-hidden border border-white/25 shadow-2xl transition-all duration-300 ease-out ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {/* Blurred 4-leg portrait background */}
        <img
          src={BACKGROUND_IMAGE_SRC}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-md pointer-events-none select-none"
        />
        {/* Translucent editorial veil for crisp legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#221A17]/60 via-[#221A17]/48 to-[#221A17]/70 pointer-events-none"
        />

        {/* Exact vertical content order: Shinguetzu: -> QR -> Luna -> Compartir QR */}
        <div className="relative z-10 flex flex-col items-center text-center px-7 py-9 sm:px-8 sm:py-10 gap-5">
          {/* 1. Título superior */}
          <h2
            id="modal-qr-title"
            className="font-display text-[38px] sm:text-[42px] leading-tight font-semibold text-[#FFF8F6] tracking-tight drop-shadow-sm"
          >
            Shinguetzu:
          </h2>

          {/* 2. Cuadro del QR nítido y escaneable */}
          <div className="p-3 sm:p-4 bg-white rounded-sm shadow-xl border border-white/80">
            {qrSvg ? (
              <div
                className="qr-svg-container w-48 h-48 sm:w-56 sm:h-56 max-w-full aspect-square bg-white"
                role="img"
                aria-label={`Código QR escaneable hacia ${PRODUCTION_QR_URL}`}
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
            ) : (
              <div className="w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center font-mono text-mono-sm text-light-on-surface-variant">
                Generando QR…
              </div>
            )}
          </div>

          {/* 3. Subtítulo / pie inferior */}
          <p className="font-display italic text-[30px] sm:text-[34px] leading-none font-medium text-[#FFF8F6] drop-shadow-sm">
            Luna
          </p>

          {/* 4. Botón Compartir QR */}
          <div className="flex flex-col items-center gap-2 w-full pt-1">
            <button
              id="share-qr-card-btn"
              type="button"
              onClick={handleShareQr}
              disabled={isSharing}
              className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded-sm uppercase tracking-widest hover:bg-light-primary-container active:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors duration-state-change disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isSharing ? 'hourglass_empty' : 'share'}
              </span>
              <span className="font-label text-label-lg whitespace-nowrap" data-design-text-token="label-lg">
                {isSharing ? 'Generando…' : 'Compartir QR'}
              </span>
            </button>

            {shareFeedback && (
              <span
                role="status"
                aria-live="polite"
                className="font-mono text-mono-sm text-[#FFF8F6]/90 bg-[#221A17]/65 px-3 py-1 rounded-sm"
              >
                {shareFeedback}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
