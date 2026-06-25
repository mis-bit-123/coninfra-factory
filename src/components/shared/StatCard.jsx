import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp.js';

export default function StatCard({ value, label }) {
  const { ref, display } = useCountUp(value);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-1 border-l-2 border-ci-red pl-5 group"
    >
      <span
        className="font-display font-bold text-4xl sm:text-5xl text-white tabular transition-colors duration-300 group-hover:text-ci-red"
        style={{ textShadow: '0 0 40px rgba(200,16,46,0.3)' }}
      >
        {display}
      </span>
      <span className="font-mono text-xs uppercase tracking-wider text-ci-graphite">{label}</span>
    </motion.div>
  );
}
