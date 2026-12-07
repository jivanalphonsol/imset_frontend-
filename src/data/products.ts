import type { Product } from '../types';

// Specifications are intentionally empty until IMSET supplies verified data.
// Image paths point to /public/images — drop official photos in with the same names.
export const products: Product[] = [
  {
    slug: 'biosafety-cabinet-class-ii-a2',
    name: 'Biosafety Cabinet Class II A2',
    category: 'Biosafety Cabinets',
    shortDescription:
      'Recirculating Class II cabinet providing personnel, product and environmental protection for microbiological work.',
    overview:
      'A Class II A2 biosafety cabinet uses HEPA-filtered, controlled airflow to protect the operator, the sample and the surrounding laboratory. It suits routine work with agents that do not require volatile toxic chemical handling.',
    applications: ['Microbiology and cell culture', 'Diagnostic laboratories', 'Pharmaceutical and biomedical research', 'Teaching and research laboratories'],
    features: ['HEPA-filtered supply and exhaust air', 'Controlled inflow and downflow airflow', 'LCD display for operating information', 'Customisation options available on request'],
    specifications: [],
    configurations: ['Standard widths and finishes on request', 'Application-specific options — discuss with our team'],
    images: ['/images/bsc-class-ii-a2-ms.png'],
    related: ['biosafety-cabinet-class-ii-b2', 'biosafety-cabinet-class-iii', 'customized-biosafety-cabinet'],
  },
  {
    slug: 'biosafety-cabinet-class-ii-b2',
    name: 'Biosafety Cabinet Class II B2',
    category: 'Biosafety Cabinets',
    shortDescription:
      'Total-exhaust Class II cabinet for work involving hazardous chemicals alongside biological agents.',
    overview:
      'A Class II B2 cabinet exhausts all air through the building exhaust system rather than recirculating it, which makes it suitable for protocols where volatile chemicals are used together with biological material. Installation requires a suitable exhaust arrangement.',
    applications: ['Pharmaceutical research', 'Toxicology and chemical-biological protocols', 'Research laboratories with exhaust ducting'],
    features: ['Total-exhaust airflow design', 'HEPA-filtered air', 'Controlled airflow with operating display', 'Installation and technical support'],
    specifications: [],
    configurations: ['Configuration depends on laboratory exhaust provision — contact IMSET'],
    images: ['/images/bsc-class-ii-b2-ms.png'],
    related: ['biosafety-cabinet-class-ii-a2', 'customized-biosafety-cabinet', 'biosafety-cabinet-class-iii'],
  },
  {
    slug: 'biosafety-cabinet-class-iii',
    name: 'Biosafety Cabinet Class III',
    category: 'Biosafety Cabinets',
    shortDescription:
      'Gas-tight, glove-operated enclosure for the highest-containment biological work.',
    overview:
      'A Class III cabinet is a fully enclosed, glove-operated containment enclosure intended for work with high-risk agents. Requirements are specific to each facility, so these units are specified together with the customer.',
    applications: ['High-containment research', 'Specialised biological work under facility biosafety protocols'],
    features: ['Fully enclosed, glove-operated design', 'HEPA-filtered air', 'Specified to facility requirements'],
    specifications: [],
    configurations: ['Specified per facility — please enquire'],
    images: ['/images/bsc-class-iii-ms.png'],
    related: ['biosafety-cabinet-class-ii-a2', 'biosafety-cabinet-class-ii-b2', 'customized-biosafety-cabinet'],
  },
  {
    slug: 'customized-biosafety-cabinet',
    name: 'Customized Biosafety Cabinets',
    category: 'Biosafety Cabinets',
    shortDescription:
      'Cabinets configured around your laboratory layout, workflow and protocol requirements.',
    overview:
      'IMSET offers customisation of biosafety cabinets to suit specific laboratory spaces and applications. Share your workflow and constraints and our team will discuss a suitable configuration.',
    applications: ['Non-standard laboratory layouts', 'Application-specific workflows'],
    features: ['Configured to your requirements', 'Technical discussion before quotation', 'Installation and support'],
    specifications: [],
    configurations: ['Sizing, layout and options agreed during the enquiry'],
    images: ['/images/bsc-custom-new.png'],
    related: ['biosafety-cabinet-class-ii-a2', 'biosafety-cabinet-class-ii-b2', 'polypropylene-biosafety-cabinet'],
  },
  {
    slug: 'vertical-laminar-air-flow',
    name: 'Vertical Laminar Air Flow',
    category: 'Laminar Air Flow',
    shortDescription:
      'Clean-air workstation delivering HEPA-filtered vertical airflow to protect the product.',
    overview:
      'A vertical laminar airflow unit provides a clean working zone by passing HEPA-filtered air downward over the work surface. It protects the product or sample but does not provide operator protection, and is therefore not a substitute for a biosafety cabinet when handling infectious material.',
    applications: ['Sterile preparation and assembly', 'Tissue culture media preparation (non-infectious)', 'Quality control and electronics-grade clean work'],
    features: ['HEPA-filtered vertical airflow', 'Product-protection clean zone', 'Compact laboratory footprint'],
    specifications: [],
    configurations: ['Sizes and finishes on request'],
    images: ['/images/vertical-laf-new.png'],
    related: ['pcr-workstation', 'polypropylene-biosafety-cabinet', 'biosafety-cabinet-class-ii-a2'],
  },
  {
    slug: 'pcr-workstation',
    name: 'PCR Workstation',
    category: 'Workstations',
    shortDescription:
      'Controlled workstation for contamination-sensitive molecular biology preparation.',
    overview:
      'A PCR workstation provides a clean, controlled area for preparing amplification reactions, helping reduce the risk of sample and reagent contamination in molecular diagnostics and research.',
    applications: ['Molecular diagnostics', 'Genomics and biotechnology research', 'Reagent and master-mix preparation'],
    features: ['Clean working zone for sensitive preparation', 'Designed for molecular biology workflows'],
    specifications: [
      { label: 'Certification', value: 'ISO 9001:2015 certified company; CE marked; GMP certified' },
      { label: 'Size (L x D x H)', value: "2' x 2' x 2' / 3' x 2' x 2' / 4' x 2' x 2' (customisable)" },
      { label: 'Applicable standards', value: 'EN 61010-1:2010+A1:2019, EN 61326-1:2021, EN 12469:2000, IEC 60601-1-11:2015, 93/42/EEC, 2014/35/EU' },
      { label: 'Main body', value: 'Mild steel, epoxy powder coated' },
      { label: 'Work surface', value: 'Seamless, scratch-free 18 gauge stainless steel, grade 304' },
      { label: 'Working tray', value: 'Autoclavable, removable stainless steel work surface' },
      { label: 'Filter type', value: 'HEPA filter with integral metal guards and frame gaskets; 99.997% at 0.3 micron' },
      { label: 'Primary filter', value: 'Washable pre-filter on top to increase HEPA filter life' },
      { label: 'Ergonomic tilt', value: '10 degree ergonomic design' },
      { label: 'Front control panel', value: 'Keeps UV light and lamp from exposing the operator' },
      { label: 'Front sash door', value: 'Manual sliding sash in polycarbonate sheet or toughened glass, sloping front, height adjustable' },
      { label: 'UV interlock', value: 'Sash opening/closing integrated with UV ON/OFF; UV switches off when the sash is opened' },
      { label: 'Air velocity', value: '100 ft/min ± 10' },
      { label: 'Air volume', value: 'Up to 500 CFM' },
      { label: 'UV light', value: 'Germicidal, 254 nm, with timer programming' },
      { label: 'Electrical socket', value: 'Internal socket inside the chamber, 5/15 Amp' },
      { label: 'Illumination', value: 'Fluorescent tube light, intensity > 600 lux' },
      { label: 'LCD display', value: 'Controls fluorescent light, UV light and blower; audio and visual alarm for HEPA filter blockage and life; HEPA static pressure measurement' },
      { label: 'Sleep mode', value: 'Blower speed reduces by up to 30% when not in operation, saving energy and helping keep the work area sterile' },
      { label: 'Alarm system', value: 'Audio and visual alarm for air fluctuation, HEPA filter life and UV light life' },
      { label: 'Noise level', value: '< 65 dB' },
      { label: 'Power supply', value: '230 V ± 15%, 50 Hz ± 3%' },
      { label: 'Arm rest bar', value: 'Reduces contamination from outside and improves comfort' },
      { label: 'Drainage port', value: 'Beneath work surface for cleaning and spillage handling' },
      { label: 'Blower-motor assembly', value: 'Balanced aluminium centrifugal impeller, single phase 2800 RPM motor; double inlet blower reduces vibration and noise; positioned for even filter loading' },
    ],
    configurations: ['Options available on request'],
    images: ['/images/pcr-workstation-removebg.png'],
    related: ['vertical-laminar-air-flow', 'biosafety-cabinet-class-ii-a2', 'customized-biosafety-cabinet'],
  },
  {
    slug: 'polypropylene-biosafety-cabinet',
    name: 'Polypropylene Biosafety Cabinet',
    category: 'Biosafety Cabinets',
    shortDescription:
      'Polypropylene-construction cabinet and laminar airflow option for chemically demanding environments.',
    overview:
      'IMSET offers polypropylene biosafety cabinet and laminar airflow units for applications where a chemically resistant construction is preferred over stainless steel. Confirm suitability for your reagents with our team.',
    applications: ['Laboratories using corrosive reagents', 'Specialised chemical-resistant workflows'],
    features: ['Polypropylene construction', 'Biosafety cabinet and laminar airflow variants'],
    specifications: [],
    configurations: ['Enquire for available variants'],
    images: ['/images/polypropylene-bsc-new.jpg'],
    related: ['biosafety-cabinet-class-ii-a2', 'vertical-laminar-air-flow', 'customized-biosafety-cabinet'],
  },
  {
    slug: 'membrane-filtration-technique',
    name: 'Membrane Filtration Technique',
    category: 'Filtration',
    shortDescription:
      'Membrane filtration solutions for laboratory sample testing.',
    overview:
      'Membrane filtration is a laboratory technique used in sample testing. IMSET lists it among its product offerings; please contact the team for the available systems and configurations.',
    applications: ['Laboratory sample testing', 'Quality control'],
    features: ['Details available on enquiry'],
    specifications: [],
    configurations: ['Please enquire'],
    images: ['/images/membrane-filtration-v2.webp'],
    related: ['vertical-laminar-air-flow', 'pcr-workstation', 'biosafety-cabinet-class-ii-a2'],
  },
];

export const productCategories = Array.from(new Set(products.map((p) => p.category)));

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
