import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * Animates a numeric string like "250+" or "12" counting up from 0
 * once it scrolls into view. Returns the current display string.
 */
export function useCountUp(rawValue, duration = 1.6) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [display, setDisplay] = useState('0');

  const numericMatch = String(rawValue).match(/[\d.]+/);
  const target = numericMatch ? parseFloat(numericMatch[0]) : 0;
  const suffix = numericMatch ? String(rawValue).slice(numericMatch[0].length) : '';
  const prefix = numericMatch ? String(rawValue).slice(0, String(rawValue).indexOf(numericMatch[0])) : '';

  useEffect(() => {
    if (!isInView) return;

    let start = null;
    let frameId;

    const step = (timestamp) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const current = Math.round(eased * target);
      setDisplay(`${prefix}${current}${suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, target]);

  return { ref, display };
}
