import { useEffect } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SmartImage from '../shared/SmartImage.jsx';

export default function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-ci-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 text-ci-concrete text-2xl hover:text-ci-red"
      >
        <FiX />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous image"
        className="absolute left-3 sm:left-8 text-ci-concrete text-3xl hover:text-ci-red"
      >
        <FiChevronLeft />
      </button>

      <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
        <SmartImage
          src={item.src}
          alt={item.alt}
          className="w-full max-h-[80vh]"
          imgClassName="w-full max-h-[80vh] object-contain"
        />
        <p className="mt-4 text-center font-mono text-sm text-ci-graphite uppercase tracking-wide">{item.caption}</p>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next image"
        className="absolute right-3 sm:right-8 text-ci-concrete text-3xl hover:text-ci-red"
      >
        <FiChevronRight />
      </button>
    </div>
  );
}
