import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import '../styles/Lightbox.css';

export default function Lightbox({ images = [], initialIndex = 0, title = 'Gallery preview', onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight' && images.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [images.length, onClose]);

  if (!images.length) return null;

  const activeItem = images[currentIndex];
  const imgSrc = typeof activeItem === 'string' ? activeItem : activeItem?.url || activeItem?.src;
  const imgCaption = typeof activeItem === 'string' ? null : activeItem?.alt || activeItem?.caption;

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return createPortal(
    <div
      className="lightbox-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close gallery viewer"
      >
        <X size={20} strokeWidth={2.2} aria-hidden="true" />
      </button>

      {images.length > 1 && (
        <button
          type="button"
          className="lightbox-arrow lightbox-arrow-left"
          onClick={handlePrev}
          aria-label="Previous image"
        >
          <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
        </button>
      )}

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-image-wrapper">
          <img
            src={imgSrc}
            alt={imgCaption || `${title} — photo ${currentIndex + 1}`}
            className="lightbox-image"
          />
        </div>
        <div className="lightbox-meta-bar">
          {imgCaption && <span className="lightbox-caption">{imgCaption}</span>}
          <span className="lightbox-counter">
            <span className="current">{currentIndex + 1}</span>
            <span className="divider">/</span>
            <span className="total">{images.length}</span>
          </span>
        </div>
      </div>

      {images.length > 1 && (
        <button
          type="button"
          className="lightbox-arrow lightbox-arrow-right"
          onClick={handleNext}
          aria-label="Next image"
        >
          <ChevronRight size={22} strokeWidth={2.2} aria-hidden="true" />
        </button>
      )}
    </div>,
    document.body
  );
}
