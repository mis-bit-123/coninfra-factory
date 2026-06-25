import { motion } from 'framer-motion';
import { FiTool } from 'react-icons/fi';
import SectionHeading from '../shared/SectionHeading.jsx';
import AuroraBackground from '../shared/AuroraBackground.jsx';
import { productCategories } from '../../data/siteContent.js';

export default function ProductsShowcase() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden" style={{ background: '#0a0a0a' }}>
      <AuroraBackground variant="subtle" grid />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Manufacture"
          title="Built In-House, Start to Finish"
          description="A full range of road construction equipment, designed and fabricated at our own units."
          className="mb-14"
        />

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-px" style={{ background: 'rgba(200,16,46,0.08)' }}>
          {productCategories.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              className="relative p-7 flex items-start gap-4 group transition-all duration-200 cursor-default"
              style={{ background: '#0a0a0a' }}
            >
              {/* Hover red left flash */}
              <span className="absolute left-0 top-0 h-full w-0.5 bg-ci-red scale-y-0 group-hover:scale-y-100 transition-transform duration-200 origin-top" />
              {/* Hover background */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: 'rgba(200,16,46,0.04)' }} />
              <FiTool className="relative z-10 text-ci-red text-xl mt-0.5 shrink-0" />
              <span className="relative z-10 text-white/80 group-hover:text-white font-medium leading-snug transition-colors duration-200">
                {name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
