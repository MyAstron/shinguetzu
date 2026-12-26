export default function QrActionButton({ onOpen }) {
  return (
    <div className="fixed top-3 right-3 lg:top-gutter-md lg:right-gutter-lg z-40">
      <button
        id="open-qr-modal-btn"
        data-component-id="button-with-icon"
        data-component-type="button"
        data-component-variant="with-icon"
        type="button"
        onClick={onOpen}
        className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary px-3 py-2 lg:px-gutter-md lg:py-gutter-sm rounded-sm uppercase tracking-widest hover:bg-light-primary-container active:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change shrink-0"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          qr_code_2
        </span>
        <span className="font-label text-label-sm lg:text-label-lg whitespace-nowrap" data-design-text-token="label-lg">
          Ver QR
        </span>
      </button>
    </div>
  );
}
