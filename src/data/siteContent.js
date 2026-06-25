// ==========================================================================
// SITE CONTENT — edit this file to update text across the whole site.
// Facts below (addresses, phone numbers, product names) are taken from
// www.coninfra.in. Update freely as your details change.
// ==========================================================================

export const company = {
  name: 'Coninfra Machinery Pvt. Ltd.',
  shortName: 'Coninfra',
  tagline: 'Construction Equipment Manufacturer & Exporter',
  heroHeadline: 'Inside the Factory We Builds the Trust.',
  heroSub:
    'From raw steel to a finished asphalt plant — take a look at how Coninfra equipment comes to life at our Ahmedabad manufacturing units.',
  certification: 'ISO 9001:2015 Certified',
  phones: ['+91 90999 41311', '+91 90999 41336'],
  email: 'sales@coninfra.in',
  website: 'https://www.coninfra.in',
  social: {
    facebook: 'https://www.facebook.com/ConinfraMachinery/',
    linkedin: 'https://www.linkedin.com/company/coninframachinery/',
    youtube: 'https://www.youtube.com/@coninframachinery',
    instagram: 'https://www.instagram.com/coninframachinery/',
    twitter: 'https://twitter.com/ConinfraPvtLtd',
  },
};

export const locations = [
  {
    id: 'office',
    label: 'Registered Office',
    lines: [
      '504, Sahitya Business Park,',
      'Nr. Keshav Hero Showroom, S P Ring Road,',
      'Nikol, Ahmedabad, Gujarat – 382350, India',
    ],
    mapsQuery: 'Sahitya Business Park Nikol Ahmedabad Gujarat 382350',
  },
  {
    id: 'unit1',
    label: 'Unit 1 — Manufacturing Plant',
    lines: [
      'Plot No. E-377 & 378, Sanand-II,',
      'Industrial Estate, BOL GIDC,',
      'Sanand, Ahmedabad – 382110, Gujarat, India',
    ],
    mapsQuery: 'Sanand II Industrial Estate BOL GIDC Sanand Ahmedabad',
  },
];

// Stations shown in the "From Steel to Site" scroll sequence on the home page.
// This is a genuine production sequence, which is why it's numbered.
export const processStations = [
  {
    id: '01',
    title: 'Raw Material & Cutting',
    description:
      'Steel plate and structural sections are inspected and cut to size, the starting point for every plant we build.',
    image: '/images/factory/Raw Material.jpg',
  },
  {
    id: '02',
    title: 'Fabrication & Welding',
    description:
      'Chassis, bins, and drums are fabricated and welded by our in-house team to exact engineering tolerances.',
    image: '/images/factory/RAW-MAT-2 - CMPL Bakrol Factory.jpg',
  },
  {
    id: '03',
    title: 'Assembly',
    description:
      'Mechanical, hydraulic, and electrical systems come together as each unit is built up on the shop floor.',
    image: '/images/factory/Assembly.jpg',
  },
  {
    id: '04',
    title: 'Testing & Quality Check',
    description:
      'Every unit is run and tested before it ships, in line with our ISO 9001:2015 quality process.',
    image: '/images/factory/Dispatch-New.jpg',
  },
  {
    id: '05',
    title: 'Dispatch',
    description:
      'Finished equipment is loaded and dispatched to project sites across India and overseas.',
    image: '/images/factory/Testing.jpg',
  },
];

export const productCategories = [
  'Asphalt Batch Mix Plant',
  'Asphalt Drum Mix Plant',
  'Mobile Drum Mix Plant',
  'Bitumen Pressure Distributor',
  'Concrete Batching Plants',
  'Cement Batching Plant',
  'Counter Flow Drum Mix Plant',
  'Hydraulic Road Sweeper',
  'Bitumen Drum Melting Unit – Decanter',
  'Sensor Paver Finisher',
  'Wet Mix Macadam Plants',
  'Road Marking Machine',
];

// Stats strip on the home page — these are placeholders.
// EDIT ME: replace `value` with your real, current numbers before publishing.
export const stats = [
  { label: 'Installations Globally', value: '250+' },
  { label: 'Team Strength', value: '150+' },
  { label: 'Happy Clients', value: '180+' },
  { label: 'Countries Served', value: '12+' },
];

export const principles = [
  {
    id: '1',
    title: 'Professionalism',
    description: 'We strive to provide exceptional service by being friendly, responsive, and reliable.',
  },
  {
    id: '2',
    title: 'Perfection',
    description: 'We place the utmost importance on accuracy and strive for precision.',
  },
  {
    id: '3',
    title: 'Persistence',
    description:
      'We assess ourselves continuously and upgrade with the changing environment in the construction equipment manufacturing industry.',
  },
];

export const values = {
  vision:
    'To stand as a premier firm in the infrastructure products sector, growing our reputation nationally and internationally, while staying a trustworthy, straightforward, and accomplished company.',
  values:
    'Integrity, innovation, and excellence in every endeavor — with a focus on customer satisfaction, operational excellence, and sustainable practice.',
  goals: [
    'Become a leading global manufacturer in the construction machinery sector',
    'Maintain and grow our brand-leading status in the construction machinery market',
    'Prioritize customer and employee satisfaction',
    'Continuous product development and innovation',
    'Focus on the highest quality at every stage',
  ],
};

export const promoter = {
  name: 'Mr. Saumil Shah',
  role: 'Founder & Managing Director',
  degree: 'MBA',
  photo: '/images/about/saumil-shah.jpg',
  bio: [
    'Mr. Saumil Shah returned to India in 2006 after completing his MBA in the USA, with a vision to build a world-class manufacturing facility for the road construction industry.',
    'With over 14 years in the sector, he has led Coninfra\u2019s growth domestically and in export markets, building joint ventures and technical alliances along the way.',
    'Under his leadership, the company has expanded into concrete construction equipment, continuing to push for new products and reliable, comprehensive solutions for customers.',
  ],
};

export const aboutIntro = [
  'Coninfra Machinery Pvt. Ltd. is a construction equipment manufacturer and exporter based in Ahmedabad, Gujarat, with a product range spanning asphalt plants, concrete batching plants, bitumen sprayers, road sweepers, and drum melting units.',
  'We\u2019re a family-owned company built across two generations, with a manufacturing process that takes every unit through inspection, fabrication, assembly, and testing under our ISO 9001:2015 quality system.',
];
