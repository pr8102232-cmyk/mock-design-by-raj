import { useEffect, useRef, useState } from 'react';
import { ASSET_BASE } from '../config/siteConfig';

export default function ConceptBoardLightbox({
  src = `${ASSET_BASE}/living-room-concept-board.webp`,
  alt = 'Living room concept board featuring a perspective sketch, furniture floor plan, mood board material palette and key design elements',
  caption = 'Mood board, furniture layout & sketch',
  loading = 'lazy',
}) {
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function handleOpen(event) {
    event.preventDefault();
    setOpen(true);
  }

  return (
    <>
      <figure className="concept-board">
        <a
          href={src}
          onClick={handleOpen}
          className="concept-board-trigger"
          aria-label="Open the full-size concept board"
        >
          <img loading={loading} src={src} width="1536" height="1024" alt={alt} />
        </a>
        <figcaption>
          {caption}
          <button type="button" className="concept-board-link" onClick={() => setOpen(true)}>
            View full size
          </button>
        </figcaption>
      </figure>

      {open && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          onClick={() => setOpen(false)}
        >
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeBtnRef}
              type="button"
              className="lightbox-close"
              onClick={() => setOpen(false)}
              aria-label="Close full-size concept board"
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <img src={src} alt={alt} className="lightbox-image" />
          </div>
        </div>
      )}
    </>
  );
}
