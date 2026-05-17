// ──────────────────────────────────────────────────────
// Ferrari Sport Cars — Model Data
// Images served from /public directory
// ──────────────────────────────────────────────────────

export const models = [
  {
    id: 'ferrari-488-pista',
    slug: '488-pista',
    name: '488 Pista',
    category: 'Range',
    badge: 'V8 Turbo',
    tagline: 'The Most Powerful V8 in Ferrari History.',
    description:
      'Derived directly from Ferrari\'s racing DNA, the 488 Pista is the most track-focused V8 production car ever built. Its 3.9-litre twin-turbocharged engine delivers 720 CV of pure mechanical poetry.',
    imagePath: '/images/488 Pista/',
    imageFiles: [
      '488 - 1 (1).jpg',
      '488 - 2.jpg',
      '488 - 3.jpg',
      '488 - 4.jpg',
      '488 - 5.jpg',
    ],
    heroFile: '488 - 5.jpg',
    heroImageAlt: 'Ferrari 488 Pista — front three-quarter view',
    specs: [
      { label: 'Max Power', value: '720', unit: 'CV' },
      { label: '0–100 km/h', value: '2.85', unit: 's' },
      { label: 'Top Speed', value: '340', unit: 'km/h' },
      { label: 'Engine', value: '3.9L', unit: 'V8 Turbo' },
    ],
  },
  {
    id: 'ferrari-f40',
    slug: 'f40',
    name: 'Ferrari F40',
    category: 'Classiche',
    badge: 'Icona',
    tagline: 'The Last Ferrari Enzo Approved.',
    description:
      'Born to celebrate Ferrari\'s 40th anniversary in 1987, the F40 is the purest expression of the Prancing Horse. No ABS, no power steering, no compromise — just 478 CV and a raw connection between driver and machine.',
    imagePath: '/images/F40/',
    imageFiles: [
      'F40 - BG.jpeg',
      'F40 - Depan.jpeg',
      'F40 - Samping.jpeg',
      'F40 - Detail.jpeg',
      'F40 - Belakang.jpeg',
      'F40 - Belakang2.jpeg',
    ],
    heroFile: 'F40 - Depan.jpeg',
    heroImageAlt: 'Ferrari F40 — front view',
    specs: [
      { label: 'Max Power', value: '478', unit: 'CV' },
      { label: '0–100 km/h', value: '3.9', unit: 's' },
      { label: 'Top Speed', value: '324', unit: 'km/h' },
      { label: 'Engine', value: '2.9L', unit: 'V8 Turbo' },
    ],
  },
  {
    id: 'laferrari-aperta',
    slug: 'laferrari-aperta',
    name: 'LaFerrari Aperta',
    category: 'Special Series',
    badge: 'Hybrid · Limited',
    tagline: 'The Pinnacle of Open-Top Performance.',
    description:
      'The open-top variant of LaFerrari, the Aperta represents the absolute apex of Ferrari\'s road car programme. Its HY-KERS hybrid system combines a 6.3-litre V12 with an electric motor for a combined output of 963 CV.',
    imagePath: '/images/Laferrari Aperta/',
    imageFiles: [
      'Laferrari Aperta.jpeg',
      'Laferrari Aperta2.jpeg',
      'Laferrari Aperta3.jpeg',
      'Laferrari Aperta4.jpeg',
      'Laferrari Aperta5.jpeg',
      'Laferrari Aperta6.jpeg',
    ],
    heroFile: 'Laferrari Aperta2.jpeg',
    heroImageAlt: 'LaFerrari Aperta — side profile',
    specs: [
      { label: 'Max Power', value: '963', unit: 'CV' },
      { label: '0–100 km/h', value: '< 3', unit: 's' },
      { label: 'Top Speed', value: '350+', unit: 'km/h' },
      { label: 'Engine', value: '6.3L', unit: 'V12 Hybrid' },
    ],
  },
]

// Helper — returns full public URL for a model's hero image
export function getHeroImage(model) {
  return model.imagePath + model.heroFile
}

// Helper — returns array of public URLs for all gallery images
export function getGallery(model) {
  return model.imageFiles.map((f) => model.imagePath + f)
}

// Mega-menu model list
export const megaMenuModels = [
  { name: '488 Pista', slug: '488-pista', category: 'Range' },
  { name: 'Ferrari F40', slug: 'f40', category: 'Classiche' },
  { name: 'LaFerrari Aperta', slug: 'laferrari-aperta', category: 'Special Series' },
]
