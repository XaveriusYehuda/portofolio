import { useEffect, useRef, useState } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';

export default function LightboxModal({ project, lang, copy, onClose }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const panelRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    setIndex(0);
    setZoomed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    if (panelRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      anime({
        targets: panelRef.current,
        opacity: [0, 1],
        scale: [0.94, 1],
        duration: 320,
        easing: 'easeOutExpo',
      });
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setZoomed(false);
        setIndex((prev) => (prev + 1) % project.photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setIndex((prev) => (prev - 1 + project.photos.length) % project.photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  useEffect(() => {
    if (!imgRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    anime({
      targets: imgRef.current,
      opacity: [0.35, 1],
      scale: [0.98, 1],
      duration: 240,
      easing: 'easeOutQuad',
    });
  }, [index]);

  if (!project) return null;

  const currentPhoto = project.photos[index];
  const hasMultiple = project.photos.length > 1;
  const categoryLabel =
    typeof project.category === 'string'
      ? project.category
      : project.category?.[lang] || '';

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="lightbox-panel">
        <div className="lightbox-header">
          <div>
            <div className="lightbox-sub">
              {categoryLabel} • {project.tag || project.client}
            </div>
            <h3 className="lightbox-title">{project.title}</h3>
          </div>

          <div className="lightbox-actions">
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => setZoomed((prev) => !prev)}
            >
              {zoomed ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span>{zoomed ? copy.lightbox.fit : copy.lightbox.actual}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={copy.lightbox.close}
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="lightbox-stage">
          {hasMultiple && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav--prev"
              aria-label={copy.lightbox.prev}
              onClick={() => {
                setZoomed(false);
                setIndex((prev) => (prev - 1 + project.photos.length) % project.photos.length);
              }}
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <img
            ref={imgRef}
            src={currentPhoto.src}
            alt={currentPhoto.caption}
            className={`lightbox-img ${zoomed ? 'lightbox-img--zoomed' : ''}`}
            onClick={() => setZoomed((prev) => !prev)}
          />

          {hasMultiple && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav--next"
              aria-label={copy.lightbox.next}
              onClick={() => {
                setZoomed(false);
                setIndex((prev) => (prev + 1) % project.photos.length);
              }}
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        <div className="lightbox-footer">
          <div className="lightbox-caption-row">
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{currentPhoto.caption}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#94a3b8' }}>
              {index + 1} / {project.photos.length}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {project.summary[lang]}
          </p>

          {hasMultiple && (
            <div className="lightbox-thumbs">
              {project.photos.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  className={`lightbox-thumb ${idx === index ? 'lightbox-thumb--active' : ''}`}
                  onClick={() => {
                    setZoomed(false);
                    setIndex(idx);
                  }}
                >
                  <img src={photo.src} alt={photo.caption} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
