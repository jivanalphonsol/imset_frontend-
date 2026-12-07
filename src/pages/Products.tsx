import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { products, productCategories } from '../data/products';
import { ProductGrid } from '../components/products/ProductCard';
import { Container, PageHero } from '../components/ui';

export default function Products() {
  useSeo('Biosafety Cabinets & Laboratory Equipment', 'Browse IMSET biosafety cabinets, vertical laminar airflow, PCR workstations and membrane filtration solutions.');
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const cat = params.get('category') ?? '';

  const filtered = useMemo(
    () =>
      products.filter(
        (p) => (!cat || p.category === cat) && (!q || p.name.toLowerCase().includes(q.trim().toLowerCase())),
      ),
    [q, cat],
  );

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  return (
    <>
      <PageHero
        title="Products"
        text="Biosafety cabinets and controlled-airflow equipment for laboratories, healthcare and research."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <label htmlFor="product-search" className="mb-1 block text-sm font-semibold text-navy">Search products</label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
                <input
                  id="product-search"
                  type="search"
                  value={q}
                  onChange={(e) => update('q', e.target.value)}
                  placeholder="e.g. Class II A2"
                  className="w-full rounded-sm border border-slate-300 py-2.5 pl-9 pr-3 text-sm sm:w-72"
                />
              </div>
            </div>
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {['', ...productCategories].map((c) => (
                <button
                  key={c || 'all'}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => update('category', c)}
                  className={`rounded-full border px-4 py-1.5 text-sm font-bold ${cat === c ? 'border-brand bg-brand text-white' : 'border-slate-300 text-navy hover:border-brand'}`}
                >
                  {c || 'All'}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between text-sm" aria-live="polite">
            <p>{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>
            {(q || cat) && (
              <button type="button" onClick={() => setParams({}, { replace: true })} className="font-bold text-brand hover:underline">
                Clear filters
              </button>
            )}
          </div>

          {filtered.length ? (
            <ProductGrid products={filtered} />
          ) : (
            <p className="rounded-sm border border-dashed border-slate-300 p-10 text-center text-ink/70">No products match your search.</p>
          )}
        </Container>
      </section>
    </>
  );
}
