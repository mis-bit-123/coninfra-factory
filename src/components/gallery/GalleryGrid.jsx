import { useState } from 'react';
import { motion } from 'framer-motion';
import ScanFrame from '../shared/ScanFrame.jsx';
import SmartImage from '../shared/SmartImage.jsx';
import Lightbox from './Lightbox.jsx';
import { galleryItems, galleryCategories } from '../../data/galleryData.js';

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(null);

  const filtered =
    activeCategory === 'all' ? galleryItems : galleryItems.filter((item) => item.category === activeCategory);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-12">
        {galleryCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`font-mono text-xs uppercase tracking-wider px-5 py-2.5 border transition-all duration-200 ${
              activeCategory === cat.id
                ? 'bg-ci-red border-ci-red text-white shadow-[0_0_16px_rgba(200,16,46,0.35)]'
                : 'border-ci-line text-ci-graphite hover:border-ci-red hover:text-white'
            }`}
            style={
              activeCategory !== cat.id
                ? { background: 'rgba(255,255,255,0.02)' }
                : {}
            }
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => setActiveIndex(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
            className="text-left group"
          >
            <ScanFrame label={item.caption}>
              <div className="overflow-hidden transition-all duration-300 group-hover:shadow-[0_8px_32px_rgba(200,16,46,0.18)]">
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[4/3] w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </ScanFrame>
          </motion.button>
        ))}
      </div>

      <Lightbox
        item={activeItem}
        onClose={() => setActiveIndex(null)}
        onPrev={() => setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length)}
        onNext={() => setActiveIndex((i) => (i + 1) % filtered.length)}
      />
    </div>
  );
}
