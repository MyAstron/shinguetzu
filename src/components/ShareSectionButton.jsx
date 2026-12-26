import { useState } from 'react';

function copyTextFallback(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}

export default function ShareSectionButton({ sectionId, label = 'Compartir' }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?sec=${encodeURIComponent(
      sectionId
    )}`;

    let didCopy = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(shareUrl);
        didCopy = true;
      } catch {
        didCopy = copyTextFallback(shareUrl);
      }
    } else {
      didCopy = copyTextFallback(shareUrl);
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`Copiar enlace de la sección ${label}`}
      className={`inline-flex items-center gap-1.5 px-gutter-sm py-gutter-xs rounded-sm border font-mono text-mono-sm uppercase transition-colors duration-state-change shrink-0 ${
        copied
          ? 'border-light-primary bg-light-secondary-container text-light-on-secondary-container'
          : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
      }`}
    >
      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
        {copied ? 'check' : 'link'}
      </span>
      <span data-design-text-token="mono-sm">{copied ? 'Copiado' : 'Compartir'}</span>
    </button>
  );
}
