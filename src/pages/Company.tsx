import { useState } from 'react';
import { Link, useSearchParams } from "react-router-dom";
import { ShieldCheck, Wrench, Truck, Settings2, Search, Clock, MapPin, Phone, Mail } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { site } from '../data/site';
import { products } from '../data/products';
import { clients, industries, services } from '../data/content';
import type { ClientCategory } from '../types';
import { ProductImage } from '../components/products/ProductImage';
import { QuoteForm } from '../components/forms/QuoteForm';
import { ContactForm } from '../components/forms/ContactForm';
import { LoginForm } from '../components/forms/LoginForm';
import { Container, CTASection, PageHero, SectionHeading } from '../components/ui';

export function About() {
  useSeo('About IMSET', 'IMSET is a manufacturer, distributor and service provider of scientific laboratory equipment, focused on biosafety cabinets.');
  const rows = [
    { title: 'Quality and certifications', text: `IMSET states certification to ${site.certifications.join(', ')}. Certificates are available on request.`, img: '/images/about-2.jpg' },
    { title: 'Installation experience', text: 'More than 5,500 biosafety cabinet installations across India.', img: '/images/about-3.jpg' },
  ];
  const values = [
    { icon: ShieldCheck, title: 'Quality', text: 'A quality-focused approach to manufacturing.' },
    { icon: Settings2, title: 'Customisation', text: 'Equipment configured around your application.' },
    { icon: Wrench, title: 'Service', text: 'Maintenance and technical support after delivery.' },
    { icon: Truck, title: 'Reliability', text: 'Dependable delivery and installation.' },
  ];
  return (
    <>
      <PageHero title="About IMSET" text="Supporting science through reliable laboratory equipment." crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
      <Container className="space-y-16 py-16">
        {rows.map((r, i) => (
          <div key={r.title} className="grid items-center gap-10 lg:grid-cols-2">
            <div className={`overflow-hidden rounded-sm border border-slate-200 ${i % 2 ? 'lg:order-2' : ''}`}>
              <ProductImage src={r.img} alt={r.title} className="aspect-[4/3] w-full" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{r.title}</h2>
              <p className="mt-4 leading-relaxed text-ink/85">{r.text}</p>
            </div>
          </div>
        ))}
      </Container>
      <section className="bg-mist py-16">
        <Container>
          <SectionHeading title="Our values" center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-sm border border-slate-200 bg-white p-6">
                <Icon className="text-teal" aria-hidden />
                <h3 className="mt-3 font-extrabold text-navy">{title}</h3>
                <p className="mt-1 text-sm text-ink/80">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}

export function Services() {
  useSeo('Services — Maintenance, Decontamination & Installation', 'Annual maintenance, preventive maintenance, decontamination, IQ/OQ/PQ support and installation for laboratory equipment.');
  return (
    <>
      <PageHero title="Services" text="Complete laboratory support beyond the equipment itself." crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
      <Container className="grid gap-6 py-14 md:grid-cols-2">
        {services.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 rounded-sm border border-slate-200 p-6">
            <h2 className="text-xl font-extrabold text-navy">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-ink/85">{s.description}</p>
          </section>
        ))}
      </Container>
    </>
  );
}

export function Industries() {
  useSeo('Industries We Serve', 'How IMSET biosafety cabinets and airflow equipment support pharma, healthcare, academic, food testing and environmental laboratories.');
  return (
    <>
      <PageHero title="Industries" text="Equipment for different scientific environments." crumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]} />
      <Container className="space-y-6 py-14">
        {industries.map((ind) => (
          <section key={ind.id} id={ind.id} className="scroll-mt-28 rounded-sm border border-slate-200 p-6">
            <h2 className="text-xl font-extrabold text-navy">{ind.title}</h2>
            <p className="mt-2 leading-relaxed text-ink/85">{ind.detail}</p>
            <p className="mt-4 text-sm font-bold text-navy">Related products</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {ind.productSlugs.map((s) => (
                <li key={s}><Link to={`/products/${s}`} className="rounded-full border border-slate-300 px-3 py-1 text-sm font-semibold text-brand hover:border-brand">{products.find((p) => p.slug === s)?.name}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </Container>
      <CTASection />
    </>
  );
}

const clientCats: ('All' | ClientCategory)[] = ['All', 'Pharmaceuticals & Biotechnology', 'Hospitals & Healthcare', 'Research Institutions', 'Universities'];

const catStyle: Record<ClientCategory, string> = {
  'Pharmaceuticals & Biotechnology': 'bg-violet-50 text-violet-700',
  'Hospitals & Healthcare': 'bg-rose-50 text-rose-700',
  'Research Institutions': 'bg-emerald-50 text-emerald-700',
  Universities: 'bg-amber-50 text-amber-700',
};

function monogram(name: string) {
  return name.split(/[\s,&–-]+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
}

function ClientLogo({ name, logo, big }: { name: string; logo?: string; big?: boolean }) {
  return logo ? (
    <img src={`/images/clients/${logo}`} alt={`${name} logo`} loading="lazy" className={`client-logo w-full object-contain ${big ? 'h-28' : 'h-16'}`} />
  ) : (
    <span className={`client-logo grid place-items-center rounded-full bg-gradient-to-br from-brand to-teal font-extrabold text-white ${big ? 'h-20 w-20 text-2xl' : 'h-14 w-14 text-xl'}`} aria-hidden>{monogram(name)}</span>
  );
}

export function Clients() {
  useSeo('Our Clients', 'Hospitals, universities, research institutions and pharmaceutical organisations that use IMSET equipment.');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<(typeof clientCats)[number]>('All');
  const list = clients.filter((c) => (cat === 'All' || c.category === cat) && c.name.toLowerCase().includes(q.trim().toLowerCase()));
  const stats = [
    { n: clients.length, label: 'Organisations' },
    { n: clients.filter((x) => x.logo).length, label: 'Logos featured' },
    { n: clientCats.length - 1, label: 'Sectors served' },
  ];
  return (
    <>
      <PageHero title="Our Clients" text="Organisations across healthcare, research and industry that work with IMSET." crumbs={[{ label: 'Home', to: '/' }, { label: 'Our Clients' }]} />

      <section className="relative overflow-hidden bg-mist py-14">
        <div className="clients-orb -left-24 -top-24" aria-hidden />
        <div className="clients-orb -bottom-32 -right-20 [animation-delay:-6s]" aria-hidden />
        <Container className="relative">
          <ul className="grid gap-4 sm:grid-cols-3">
            {stats.map((s, i) => (
              <li key={s.label} style={{ animationDelay: `${i * 120}ms` }} className="client-card rounded-xl border border-white bg-white/80 p-6 text-center shadow-sm backdrop-blur">
                <p className="text-4xl font-extrabold text-brand">{s.n}+</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-navy/70">{s.label}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Directory</p>
            <h2 className="mt-1 text-3xl font-extrabold text-navy">Client directory</h2>
          </div>
          <p className="text-sm font-bold text-ink/60" aria-live="polite">Showing {list.length} of {clients.length}</p>
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="relative">
            <label htmlFor="client-search" className="sr-only">Search clients</label>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
            <input id="client-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search clients" className="w-full rounded-full border border-slate-300 py-2.5 pl-9 pr-4 text-sm transition-shadow focus:border-brand focus:shadow-[0_0_0_4px_rgba(26,147,209,0.15)] focus:outline-none sm:w-80" />
          </div>
          <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-2">
            {clientCats.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 ${cat === c ? 'border-brand bg-brand text-white shadow-md shadow-brand/30' : 'border-slate-300 text-navy hover:border-brand'}`}>{c}</button>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
          {list.map((c, i) => (
            <li key={`${cat}-${c.name}`} style={{ animationDelay: `${Math.min(i, 16) * 45}ms` }} className="client-card group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
              <span className="client-accent" aria-hidden />
              <div className="grid h-44 place-items-center border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white p-5">
                <ClientLogo name={c.name} logo={c.logo} big />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="font-extrabold leading-snug text-navy">{c.name}</p>
                {c.location && <p className="mt-1 text-xs text-ink/60">{c.location}</p>}
                <span className={`mt-3 w-fit rounded-full px-3 py-1 text-[11px] font-bold ${catStyle[c.category]}`}>{c.category}</span>
              </div>
            </li>
          ))}
        </ul>
        {!list.length && <p className="mt-8 rounded-xl bg-mist p-8 text-center text-ink/70">No clients match your search.</p>}
      </Container>
      <CTASection />
    </>
  );
}

export function Contact() {
  useSeo('Contact IMSET', 'Contact IMSET for biosafety cabinet and laboratory equipment enquiries.');
  return (
    <>
      <PageHero title="Contact Us" text="Talk to our team about your laboratory requirements." crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
      <Container className="grid gap-6 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <aside className="rounded-3xl bg-gradient-to-b from-[#0b2d54] to-[#12396b] p-6 text-white shadow-xl lg:p-7">
          <ul className="space-y-4">
            {[
              { icon: Clock, title: 'Business Hours', body: <>Monday – Saturday: 10:00 AM – 6:00 PM IST<br />Sunday: Closed</> },
              { icon: MapPin, title: 'Headquarters', body: site.address },
              { icon: Phone, title: 'Phone', body: <><a href={site.phoneHref} className="hover:underline">{site.phone}</a> · <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a></> },
              { icon: Mail, title: 'Email', body: <>{[site.salesEmail, site.secondaryEmail].map((m) => <a key={m} href={`mailto:${m}`} className="block break-all hover:underline">{m}</a>)}</> },
            ].map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10"><Icon size={20} /></span>
                <div>
                  <h2 className="text-base font-bold">{title}</h2>
                  <div className="mt-1 text-[15px] leading-relaxed text-white/80">{body}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="relative mt-5 overflow-hidden rounded-2xl">
            <iframe
              title="IMSET location map"
              src="https://www.google.com/maps?q=Grand+Square+Ghodbunder+Road+Thane&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-32 w-full border-0"
            />
            <a href="https://www.google.com/maps/search/?api=1&query=Grand+Square+Ghodbunder+Road+Thane" target="_blank" rel="noopener noreferrer" className="absolute left-3 top-3 rounded-md bg-white px-3 py-1.5 text-sm font-bold text-brand shadow">Open in Maps ↗</a>
          </div>
        </aside>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 lg:p-8">
          <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">You have any questions or need additional information?</h2>
          <div className="mb-5 mt-3 h-1 w-16 rounded bg-gradient-to-r from-brand to-transparent" />
          <ContactForm />
        </section>
      </Container>
    </>
  );
}

export function RequestQuote() {
  useSeo('Request a Quote', 'Request a quotation for IMSET biosafety cabinets and laboratory equipment.');
  const slug = useSearchParams()[0].get("product") ?? "";
  const valid = products.some((p) => p.slug === slug) ? slug : '';
  return (
    <>
      <PageHero title="Request a Quote" text="Tell us about your application and we will suggest suitable equipment." crumbs={[{ label: 'Home', to: '/' }, { label: 'Request a Quote' }]} />
      <Container className="max-w-3xl py-14">
        <div className="rounded-sm border border-slate-200 p-6">
          <QuoteForm defaultProduct={valid} key={valid} />
        </div>
      </Container>
    </>
  );
}

export function Login() {
  useSeo('Login', 'Sign in to IMSET.');
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f4fafe] via-[#eaf6fd] to-[#dff1fb]">
      <div className="drift absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#72d0f5]/20 blur-3xl" aria-hidden />
      <div className="drift absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-brand/10 blur-3xl" style={{ animationDelay: '-7s' }} aria-hidden />
      <Container className="relative py-16 sm:py-20">
        <div className="mx-auto w-full max-w-md rounded-3xl border border-white/70 bg-white p-6 shadow-xl shadow-brand/15 sm:p-8">
          <h1 className="text-center text-2xl font-extrabold text-navy sm:text-3xl">Login</h1>
          <div className="mx-auto mb-5 mt-3 h-1 w-16 rounded bg-gradient-to-r from-brand to-transparent" />
          <LoginForm />
        </div>
      </Container>
    </section>
  );
}
