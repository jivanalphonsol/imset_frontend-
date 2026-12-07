import { QuoteLink } from "../components/forms/EnquiryModal";
import { useState, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle2, Download, Layers, ListChecks, Microscope, Settings2, ShieldCheck } from 'lucide-react';
import { getProduct, products } from '../data/products';
import { useSeo } from '../hooks/useSeo';
import { ProductImage } from '../components/products/ProductImage';
import { ProductGrid } from '../components/products/ProductCard';
import { Breadcrumbs, Container, Reveal } from '../components/ui';
import NotFound from './NotFound';

function InfoCard({ icon, title, delay, children }: { icon: ReactNode; title: string; delay: number; children: ReactNode }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-teal/50 hover:shadow-xl hover:shadow-brand/15">
        <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand via-teal to-[#72d0f5] transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-brand transition duration-300 group-hover:rotate-6 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-teal group-hover:text-white">{icon}</span>
          <h2 className="text-lg font-extrabold text-navy transition-colors group-hover:text-brand">{title}</h2>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </Reveal>
  );
}

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm text-ink/85">
      {items.map((a) => (
        <li key={a} className="flex gap-2.5 transition-transform duration-200 hover:translate-x-1">
          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-teal" aria-hidden />
          <span>{a}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProductDetail() {
  const { slug = '' } = useParams();
  const product = getProduct(slug);
  const [active, setActive] = useState(0);
  useSeo(
    product ? `${product.name} — IMSET` : 'Product not found',
    product ? product.shortDescription : 'The requested product could not be found.',
  );
  if (!product) return <NotFound />;
  const related = product.related.map((s) => products.find((p) => p.slug === s)).filter((p) => !!p);
  const images = product.images.length ? product.images : [''];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#0d4a75] to-brand">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="drift absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#72d0f5]/25 blur-3xl" aria-hidden />
        <div className="drift absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-teal/25 blur-3xl" style={{ animationDelay: '-6s' }} aria-hidden />
        <Container className="relative py-8 sm:py-10">
          <div className="[&_*]:!text-white/80 [&_a:hover]:!text-white [&_[aria-current]]:!text-white">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: product.name }]} />
          </div>

          <div className="mt-8 grid items-center gap-10 pb-6 lg:grid-cols-2">
            <Reveal from="left">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/25 backdrop-blur">
                  <ShieldCheck size={13} aria-hidden /> {product.category}
                </span>
                <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">{product.name}</h1>
                <div className="mt-4 h-1 w-24 origin-left rounded bg-[#72d0f5]" style={{ animation: 'draw-line 0.9s 0.2s ease both' }} aria-hidden />
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{product.overview}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <QuoteLink product={product.slug} className="shine-btn rounded-xl bg-white px-7 py-3.5 text-center text-sm font-bold text-navy shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#72d0f5] hover:shadow-xl">Request a Quote</QuoteLink>
                  {product.brochureUrl && (
                    <a href={product.brochureUrl} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/60 px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:border-[#72d0f5] hover:bg-[#72d0f5]/20" download>
                      <Download size={16} aria-hidden /> Download brochure
                    </a>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal from="right" delay={120}>
              <div>
                <div className="float-y group relative mx-auto max-w-lg">
                  <span className="pulse-ring absolute inset-6 rounded-3xl" aria-hidden />
                  <div className="relative overflow-hidden rounded-3xl bg-white p-4 shadow-2xl shadow-black/30 ring-1 ring-white/40 transition duration-500 group-hover:shadow-[0_30px_60px_-12px_rgba(114,208,245,0.55)]">
                    <ProductImage src={images[active]} alt={product.name} eager className="aspect-[4/3] w-full rounded-2xl transition duration-700 ease-out group-hover:scale-110" />
                  </div>
                </div>
                {images.length > 1 && (
                  <div className="mt-4 flex justify-center gap-2">
                    {images.map((img, i) => (
                      <button key={img} type="button" aria-label={`Show image ${i + 1}`} aria-pressed={active === i} onClick={() => setActive(i)} className={`h-16 w-20 overflow-hidden rounded-lg border-2 bg-white transition hover:-translate-y-0.5 hover:border-[#72d0f5] ${active === i ? 'border-[#72d0f5]' : 'border-transparent opacity-80'}`}>
                        <ProductImage src={img} alt="" className="h-full w-full" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
        <svg className="relative block w-full text-white" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden>
          <path d="M0 40V18C240 0 480 0 720 14s480 20 720 4v18Z" fill="currentColor" />
        </svg>
      </section>

      {/* Details */}
      <Container className="grid gap-6 py-10 md:grid-cols-2">
        <InfoCard icon={<Microscope size={22} />} title="Applications" delay={0}>
          <Ticks items={product.applications} />
        </InfoCard>
        <InfoCard icon={<ListChecks size={22} />} title="Key features" delay={90}>
          <Ticks items={product.features} />
        </InfoCard>
        <InfoCard icon={<Settings2 size={22} />} title="Technical specifications" delay={0}>
          {product.specifications.length ? (
            <table className="w-full text-sm">
              <tbody>
                {product.specifications.map((s) => (
                  <tr key={s.label} className="border-t border-slate-100 transition-colors hover:bg-mist">
                    <th scope="row" className="py-2 pr-4 text-left font-semibold text-navy">{s.label}</th>
                    <td>{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-sm text-ink/75">Verified specifications are available on request. <QuoteLink product={product.slug} className="font-bold text-brand underline decoration-teal/40 underline-offset-2 hover:text-teal">Ask our team</QuoteLink>.</p>
          )}
        </InfoCard>
        <InfoCard icon={<Layers size={22} />} title="Configurations & customisation" delay={90}>
          <Ticks items={product.configurations} />
        </InfoCard>
      </Container>

      {/* Enquiry strip */}
      <Container className="pb-4">
        <Reveal from="zoom">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy via-brand to-teal p-8 text-center text-white shadow-xl shadow-brand/25 sm:p-10">
            <div className="bg-dots absolute inset-0 opacity-40" aria-hidden />
            <h2 className="relative text-2xl font-extrabold sm:text-3xl">Interested in the {product.name}?</h2>
            <p className="relative mx-auto mt-2 max-w-xl text-white/85">Share your requirements and our team will get back to you with suitable options and a quotation.</p>
            <QuoteLink product={product.slug} className="shine-btn relative mt-6 inline-block rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-navy shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#72d0f5]">Request a Quote</QuoteLink>
          </div>
        </Reveal>
      </Container>

      <Container className="py-12">
        <Reveal>
          <h2 className="mb-6 text-2xl font-extrabold text-navy">Related products</h2>
        </Reveal>
        <ProductGrid products={related} />
      </Container>
    </>
  );
}
