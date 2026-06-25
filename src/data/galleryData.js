// ==========================================================================
// GALLERY DATA
// Each entry points to a file under /public/images/<category>/...
// Drop a photo with the matching filename into that folder and it
// appears on the site automatically — no code changes needed.
// Add/remove entries here to add/remove photos from the gallery.
// ==========================================================================

export const galleryItems = [
  // ---- Factory site ----
  {
    id: 'factory-00',
    category: 'work',
    src: '/images/work/Site-image-Best-one.jpg',
    alt: 'Coninfra best site image',
    caption: 'Coninfra Premium Site Operations',
  },
  {
    id: 'factory-01',
    category: 'factory',
    src: '/images/factory/Photo from Factory.jpg',
    alt: 'Coninfra factory, Sanand GIDC',
    caption: 'Unit 1 — Sanand GIDC, Ahmedabad',
  },
  {
    id: 'factory-02',
    category: 'factory',
    src: '/images/factory/IMG_20260528_174534_082 - Sanand Factory.jpg',
    alt: 'Coninfra Sanand factory',
    caption: 'Main fabrication shop floor — Sanand',
  },
  {
    id: 'factory-03',
    category: 'factory',
    src: '/images/factory/RAW-MAT-2 - CMPL Bakrol Factory.jpg',
    alt: 'Raw material storage at CMPL Bakrol factory',
    caption: 'Raw material yard — Bakrol Factory',
  },
  {
    id: 'factory-04',
    category: 'factory',
    src: '/images/factory/Raw-Material- Sanand Factory.jpg',
    alt: 'Raw material at Sanand factory',
    caption: 'Raw material storage — Sanand',
  },
  {
    id: 'factory-05',
    category: 'factory',
    src: '/images/factory/Dispatch-New.jpg',
    alt: 'Dispatch yard with finished equipment',
    caption: 'Dispatch yard',
  },
  {
    id: 'factory-06',
    category: 'factory',
    src: '/images/factory/Photo from -Site.jpg',
    alt: 'Coninfra site operations',
    caption: 'On-site operations',
  },
  {
    id: 'factory-07',
    category: 'factory',
    src: '/images/factory/Fourbeen-Work.jpeg',
    alt: 'Fabrication work at Coninfra factory',
    caption: 'Fabrication & welding bay',
  },

  // ---- Work / on-site photos ----
  {
    id: 'work-01',
    category: 'work',
    src: '/images/work/Fourbeen-Work.jpeg',
    alt: 'Fourbeen work on customer site',
    caption: 'Site installation — Fourbeen project',
  },
  {
    id: 'work-02',
    category: 'work',
    src: '/images/work/IMG_20260506_171738_601 - Sanand Factory.jpg',
    alt: 'Coninfra engineering team on site',
    caption: 'Engineering team — Sanand site',
  },
  {
    id: 'work-03',
    category: 'work',
    src: '/images/work/Photo from -Site.jpg',
    alt: 'Coninfra plant at customer site',
    caption: 'Plant commissioning & handover',
  },
  {
    id: 'work-04',
    category: 'work',
    src: '/images/work/Work-product-2.jpg',
    alt: 'Coninfra work product on site',
    caption: 'Completed project delivery',
  },

  // ---- Products in detail ----
  {
    id: 'product-01',
    category: 'products',
    src: '/images/products/asphalt-batch-mix-plant.jpg',
    alt: 'Asphalt Batch Mix Plant',
    caption: 'Asphalt Batch Mix Plant',
  },
  {
    id: 'product-02',
    category: 'products',
    src: '/images/products/concrete-batching-plant.jpg',
    alt: 'Concrete Batching Plant',
    caption: 'Concrete Batching Plant',
  },
  {
    id: 'product-03',
    category: 'products',
    src: '/images/products/bitumen-pressure-distributor.jpg',
    alt: 'Bitumen Pressure Distributor',
    caption: 'Bitumen Pressure Distributor',
  },
  {
    id: 'product-04',
    category: 'products',
    src: '/images/products/hydraulic-road-sweeper.jpg',
    alt: 'Hydraulic Road Sweeper',
    caption: 'Hydraulic Road Sweeper',
  },
];

export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'factory', label: 'Factory' },
  { id: 'work', label: 'Work Sites' },
  { id: 'products', label: 'Products' },
];

// ==========================================================================
// VIDEO DATA
// Put .mp4 files in /public/videos/ and reference them here.
// poster = a still frame shown before the video plays.
// ==========================================================================
export const videoItems = [
  {
    id: 'video-01',
    title: 'Factory Walkthrough',
    description: 'A full walkthrough of our Sanand manufacturing unit, shop floor to dispatch yard.',
    src: '/videos/Site-Video-1.-comp-3.mp4',
    poster: '/images/factory/Site-Video-1.-comp-3.mp4',
  },
  {
    id: 'video-02',
    title: 'Asphalt Plant in Action',
    description: 'A Coninfra asphalt batch mix plant running at full capacity.',
    src: '/videos/plant-in-action.mp4',
    poster: '/images/factory/Photo from Factory.jpg',
  },
  {
    id: 'video-03',
    title: 'On-Site Installation',
    description: 'Our team commissioning a plant at a customer project site.',
    src: '/videos/site-installation.mp4',
    poster: '/images/work/Photo from -Site.jpg',
  },
];
