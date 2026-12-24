import { useEffect, useRef } from 'react';

export default function QrPassportModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inDialog =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inDialog) {
      onClose();
    }
  };

  return (
    <dialog
      id="pet-qr-modal"
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      data-component-id="modal-standard"
      data-component-type="modal"
      data-component-variant="standard"
      aria-labelledby="modal-qr-title"
      aria-describedby="modal-qr-desc"
      className="bg-light-surface text-light-on-surface border border-light-outline-variant rounded-sm p-gutter-xl max-w-md w-full m-auto"
    >
      <header className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md mb-gutter-lg">
        <div>
          <h2 id="modal-qr-title" className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
            Shinguetzu — Pasaporte Digital
          </h2>
          <p id="modal-qr-desc" className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs" data-design-text-token="body-md">
            Escanea para ver ficha de identificación y contacto directo del dueño.
          </p>
        </div>
        <button
          id="close-qr-modal-x"
          data-component-id="button-icon"
          data-component-type="button"
          data-component-variant="icon"
          type="button"
          aria-label="Cerrar diálogo"
          onClick={onClose}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      <div className="flex flex-col items-center gap-gutter-md py-gutter-md">
        {/* Centered Crisp SVG QR Code Matrix */}
        <div className="p-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-sm">
          <svg
            width="192"
            height="192"
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Código QR del Pasaporte de Shinguetzu"
          >
            <rect width="21" height="21" fill="#FFFFFF" />
            {/* Top-left finder */}
            <rect x="0" y="0" width="7" height="7" fill="#221A17" />
            <rect x="1" y="1" width="5" height="5" fill="#FFFFFF" />
            <rect x="2" y="2" width="3" height="3" fill="#221A17" />
            {/* Top-right finder */}
            <rect x="14" y="0" width="7" height="7" fill="#221A17" />
            <rect x="15" y="1" width="5" height="5" fill="#FFFFFF" />
            <rect x="16" y="2" width="3" height="3" fill="#221A17" />
            {/* Bottom-left finder */}
            <rect x="0" y="14" width="7" height="7" fill="#221A17" />
            <rect x="1" y="15" width="5" height="5" fill="#FFFFFF" />
            <rect x="2" y="16" width="3" height="3" fill="#221A17" />
            {/* Center warm accent alignment square */}
            <rect x="9" y="9" width="3" height="3" fill="#954524" />
            {/* Data modules */}
            <rect x="8" y="0" width="1" height="1" fill="#221A17" />
            <rect x="10" y="0" width="2" height="1" fill="#221A17" />
            <rect x="9" y="1" width="1" height="2" fill="#221A17" />
            <rect x="11" y="2" width="2" height="1" fill="#221A17" />
            <rect x="8" y="4" width="2" height="1" fill="#221A17" />
            <rect x="11" y="4" width="1" height="2" fill="#221A17" />
            <rect x="8" y="6" width="1" height="1" fill="#221A17" />
            <rect x="10" y="6" width="1" height="1" fill="#221A17" />
            <rect x="12" y="6" width="1" height="1" fill="#221A17" />
            <rect x="0" y="8" width="2" height="1" fill="#221A17" />
            <rect x="3" y="8" width="2" height="1" fill="#221A17" />
            <rect x="6" y="8" width="2" height="1" fill="#221A17" />
            <rect x="13" y="8" width="2" height="1" fill="#221A17" />
            <rect x="16" y="8" width="3" height="1" fill="#221A17" />
            <rect x="20" y="8" width="1" height="2" fill="#221A17" />
            <rect x="1" y="10" width="2" height="1" fill="#221A17" />
            <rect x="4" y="10" width="1" height="2" fill="#221A17" />
            <rect x="6" y="10" width="2" height="1" fill="#221A17" />
            <rect x="13" y="10" width="1" height="2" fill="#221A17" />
            <rect x="15" y="10" width="2" height="1" fill="#221A17" />
            <rect x="18" y="10" width="1" height="2" fill="#221A17" />
            <rect x="0" y="12" width="1" height="1" fill="#221A17" />
            <rect x="2" y="12" width="2" height="1" fill="#221A17" />
            <rect x="6" y="12" width="1" height="1" fill="#221A17" />
            <rect x="8" y="13" width="2" height="1" fill="#221A17" />
            <rect x="11" y="13" width="2" height="1" fill="#221A17" />
            <rect x="14" y="13" width="2" height="2" fill="#221A17" />
            <rect x="17" y="13" width="2" height="1" fill="#221A17" />
            <rect x="20" y="13" width="1" height="2" fill="#221A17" />
            <rect x="8" y="15" width="1" height="2" fill="#221A17" />
            <rect x="10" y="15" width="2" height="1" fill="#221A17" />
            <rect x="13" y="16" width="2" height="1" fill="#221A17" />
            <rect x="16" y="15" width="1" height="3" fill="#221A17" />
            <rect x="18" y="16" width="2" height="2" fill="#221A17" />
            <rect x="9" y="18" width="2" height="1" fill="#221A17" />
            <rect x="12" y="18" width="2" height="2" fill="#221A17" />
            <rect x="8" y="20" width="2" height="1" fill="#221A17" />
            <rect x="11" y="20" width="1" height="1" fill="#221A17" />
            <rect x="15" y="19" width="2" height="2" fill="#221A17" />
            <rect x="19" y="19" width="2" height="2" fill="#221A17" />
          </svg>
        </div>
        <span className="font-mono text-mono-md tabular-nums text-light-on-surface" data-design-text-token="mono-md">
          ID FICHA · SHIN-2026-GT08
        </span>
        <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant" data-design-text-token="mono-sm">
          PLACA COLLAR · LUNA 3574-1144
        </span>
      </div>

      <footer className="flex justify-end gap-gutter-md pt-gutter-md border-t border-light-outline-variant mt-gutter-md">
        <button
          id="close-qr-modal-done"
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center bg-light-on-surface text-light-surface px-gutter-lg py-gutter-sm rounded-sm uppercase tracking-widest hover:bg-light-primary transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg" data-design-text-token="label-lg">
            Cerrar Pasaporte
          </span>
        </button>
      </footer>
    </dialog>
  );
}
