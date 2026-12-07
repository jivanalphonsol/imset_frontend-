import { QuoteLink } from "../forms/EnquiryModal";
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Product } from '../../types';
import { ProductImage } from './ProductImage';
import { Reveal } from '../ui';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card-lift group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-1 before:origin-left before:scale-x-0 before:bg-gradient-to-r before:from-navy before:via-brand before:to-[#72d0f5] before:transition-transform before:duration-500 hover:before:scale-x-100">
      <Link to={`/products/${product.slug}`} className="pc-media block overflow-hidden" tabIndex={-1} aria-hidden>
        <ProductImage
          src={product.images[0]}
          alt={product.name}
          className="aspect-[4/3] w-full !bg-transparent !object-contain p-3 transition duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:drop-shadow-[0_14px_14px_rgba(11,123,189,0.28)]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-teal transition-all duration-300 group-hover:tracking-[0.14em]">{product.category}</p>
        <h3 className="mt-1 text-lg font-extrabold text-navy transition-colors duration-300 group-hover:text-brand">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/80">{product.shortDescription}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <Link to={`/products/${product.slug}`} className="inline-flex items-center gap-1 text-sm font-bold text-brand transition-colors hover:text-navy">
            View Product <ArrowRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
          <QuoteLink product={product.slug} className="shine-btn rounded-lg border border-brand px-3 py-1.5 text-sm font-bold text-brand transition duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-r hover:from-brand hover:to-teal hover:text-white hover:shadow-lg hover:shadow-brand/30">Request a Quote</QuoteLink>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 4) * 110} from="zoom" className="h-full">
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  );
}
