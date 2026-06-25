import { useState } from 'react';
import { FiImage } from 'react-icons/fi';

/**
 * Drop-in replacement for <img>. If the image fails to load (because
 * you haven't added the file yet), it shows a clean placeholder instead
 * of a broken-image icon, telling you exactly what file to add.
 */
export default function SmartImage({ src, alt = '', className = '', imgClassName = '', compact = false, ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (compact) {
      return (
        <div
          className={`flex items-center gap-1.5 border border-dashed border-ci-line bg-ci-steel/60 text-ci-graphite px-2 ${className}`}
        >
          <FiImage className="text-sm shrink-0" aria-hidden="true" />
          <span className="font-mono text-[10px] truncate">add logo</span>
        </div>
      );
    }
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 border border-dashed border-ci-line bg-ci-steel/60 text-ci-graphite p-6 text-center ${className}`}
      >
        <FiImage className="text-2xl" aria-hidden="true" />
        <p className="font-mono text-[11px] leading-snug break-all">
          Add image: <span className="text-ci-concrete">{src}</span>
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} ${imgClassName}`}
      {...rest}
    />
  );
}
