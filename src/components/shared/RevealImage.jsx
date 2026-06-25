import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * RevealImage — scroll-linked 3D entrance, in the spirit of SpaceX's
 * scroll storytelling. As the element scrolls into view, it slides in
 * from the chosen side with a perspective tilt and settles flat.
 *
 * from: 'left' | 'right' | 'bottom' (which side it travels in from)
 * distance: how far (px) it travels
 */
export default function RevealImage({ children, from = 'left', distance = 140, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'start 0.35'],
  });

  const xStart = from === 'left' ? -distance : from === 'right' ? distance : 0;
  const yStart = from === 'bottom' ? distance * 0.6 : 0;
  const rotateStart = from === 'left' ? 18 : from === 'right' ? -18 : 0;

  const x = useTransform(scrollYProgress, [0, 1], [xStart, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [yStart, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [rotateStart, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className={className} style={{ perspective: 1200 }}>
      <motion.div style={{ x, y, rotateY, scale, opacity, transformStyle: 'preserve-3d' }}>
        {children}
      </motion.div>
    </div>
  );
}
