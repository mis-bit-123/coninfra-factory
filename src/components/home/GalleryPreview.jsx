import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import SectionHeading from '../shared/SectionHeading.jsx';
import ScanFrame from '../shared/ScanFrame.jsx';
import SmartImage from '../shared/SmartImage.jsx';
import AuroraBackground from '../shared/AuroraBackground.jsx';
import { galleryItems } from '../../data/galleryData.js';

const preview = galleryItems.slice(0, 6);

export default function GalleryPreview() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden" style={{ background: '#080808' }}>
      <AuroraBackground variant="subtle" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Factory & Work"
            title="A Closer Look"
            description="Photos from inside the plant and out at customer sites."
          />
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wide text-white/70 border-b border-ci-red pb-1 hover:text-ci-red transition-colors shrink-0"
          >
            View Full Gallery <FiArrowUpRight />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {preview.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group"
            >
              <ScanFrame label={item.caption}>
                <div
                  className="overflow-hidden transition-all duration-300 group-hover:shadow-[0_8px_32px_rgba(200,16,46,0.2)]"
                >
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    className="aspect-[4/3] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </ScanFrame>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
