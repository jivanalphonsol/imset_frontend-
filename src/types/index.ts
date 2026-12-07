export type ProductCategory = 'Biosafety Cabinets' | 'Laminar Air Flow' | 'Workstations' | 'Filtration';

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  overview: string;
  applications: string[];
  features: string[];
  /** Only verified specifications. Leave empty until IMSET confirms the data. */
  specifications: { label: string; value: string }[];
  configurations: string[];
  /** Image paths under /public/images. Missing files fall back to a placeholder illustration. */
  images: string[];
  /** Real brochure URL, only when a genuine file exists. */
  brochureUrl?: string;
  related: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'wrench' | 'shield' | 'spray' | 'clipboard' | 'truck' | 'book';
}

export interface Industry {
  id: string;
  title: string;
  summary: string;
  detail: string;
  productSlugs: string[];
}

export type ClientCategory =
  | 'Pharmaceuticals & Biotechnology'
  | 'Hospitals & Healthcare'
  | 'Research Institutions'
  | 'Universities';

export interface Client {
  name: string;
  location?: string;
  logo?: string;
  category: ClientCategory;
  featured?: boolean;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  body: string[];
  demo: true;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  alt: string;
  image: string;
}

export interface QuoteFormValues {
  organisation: string;
  contactPerson: string;
  email: string;
  mobile: string;
  country: string;
  city: string;
  product: string;
  service: string;
  requirements: string;
  contactMethod: string;
  consent: boolean;
}
