import { Link } from 'react-router-dom';
import { Headset, Users, SprayCan, Truck, Award, Wrench, Settings2, ShieldCheck, ClipboardCheck, ArrowRight, FlaskConical, Microscope, Leaf, Dna, Stethoscope, Utensils, Factory, GraduationCap } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { site } from '../data/site';
import { products } from '../data/products';
import { services, faqs, clients } from '../data/content';
import { ProductGrid } from '../components/products/ProductCard';
import { ProductImage } from '../components/products/ProductImage';
import { ButtonLink, Container, CountUp, CTASection, FAQAccordion, Reveal, SectionHeading } from '../components/ui';

const benefits = [
  { icon: Award, title: 'Quality-focused manufacturing', text: 'Cabinets built under an ISO 9001:2015 quality system.' },
  { icon: Settings2, title: 'Application-specific configurations', text: 'Customised cabinets configured around your workflow.' },
  { icon: Wrench, title: 'Installation & technical support', text: 'Expert help from delivery through commissioning.' },
  { icon: ClipboardCheck, title: 'Preventive maintenance', text: 'Planned servicing and annual maintenance contracts.' },
  { icon: ShieldCheck, title: 'Testing & validation support', text: 'IQ / OQ / PQ support where offered.' },
];

const galleries = [
  {
    eyebrow: 'Highlights',
    title: 'Features',
    cols: 'lg:grid-cols-5',
    items: [
      { label: 'BSC LCD Display', img: '/images/features/bsc-lcd-display-1.png' },
      { label: 'BSC LCD Display', img: '/images/features/bsc-lcd-display-2.png' },
      { label: 'Touchscreen Display', img: '/images/features/touchscreen-display-1.png' },
      { label: 'Touchscreen Display', img: '/images/features/touchscreen-display-2.png' },
      { label: 'Water Proof Socket', img: '/images/features/waterproof-socket.png' },
    ],
  },
  {
    eyebrow: 'Accessories',
    title: 'Membrane Filtration Technique (MFT) Assembly Set Up',
    cols: 'lg:grid-cols-4',
    items: [
      { label: 'Filter Holder Manifolds (SS), Oil Free Vacuum Pump, Polypropylene Waste Bottle, Funnel, Silicone tube', img: '/images/features/filter-holder-manifolds.jpeg' },
      { label: 'Filter Holder Manifold (SS)', img: '/images/features/filter-holder-manifold.jpeg' },
      { label: 'Membrane Filtration Technique (MFT) Assembly Set Up', img: '/images/features/mft-assembly.jpeg' },
      { label: 'Cellulose Nitrite Membrane', img: '/images/features/cellulose-nitrite-membrane.jpeg' },
    ],
  },
];

const industryTiles = [
  { icon: FlaskConical, title: 'Pharmaceutical Research', text: 'Sterile preparation and research workflows.' },
  { icon: Dna, title: 'Biomedical Research', text: 'Cell culture and molecular biology.' },
  { icon: Leaf, title: 'Environmental Research', text: 'Specialised and customised setups.' },
  { icon: Microscope, title: 'Life Sciences', text: 'Day-to-day laboratory containment.' },
  { icon: Stethoscope, title: 'Diagnostics & Healthcare', text: 'Safe handling of clinical samples.' },
  { icon: Utensils, title: 'Food & Beverage Testing', text: 'Clean zones for microbiological testing.' },
  { icon: Factory, title: 'Industrial Processes', text: 'Controlled environments for process work.' },
  { icon: GraduationCap, title: 'Schools & Universities', text: 'Teaching and research laboratories.' },
];

const steps = [
  'Tell us your application.',
  'Discuss the required equipment.',
  'Receive a suitable product proposal and quotation.',
  'Coordinate delivery, installation and support as applicable.',
];

export default function Home() {
  useSeo(
    'IMSET — Biosafety Cabinet Manufacturer in India',
    'IMSET manufactures biosafety cabinets, laminar airflow systems and PCR workstations for laboratories, healthcare, pharma and research in India.',
  );
  const marqueeClients = clients.filter((c) => c.logo);
  const half = Math.ceil(marqueeClients.length / 2);
  const marqueeRows = [marqueeClients.slice(0, half), marqueeClients.slice(half)];
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#eef8fd] text-navy">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-white lg:block" aria-hidden />
        <Container className="relative grid items-center gap-12 py-8 lg:grid-cols-2 lg:py-10">
          <div>
            <span className="reveal inline-flex items-center gap-1.5 rounded-full border border-teal/40 bg-white px-3 py-1 text-xs font-bold text-teal">
              <ShieldCheck size={14} aria-hidden /> ISO 9001:2015 certified
            </span>
            <h1 className="reveal mt-5 text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-2xl" style={{ animationDelay: '120ms' }}>
              Precision-Engineered <span className="text-teal">Laboratory Safety</span> Solutions
            </h1>
            <p className="reveal mt-5 max-w-xl text-lg leading-relaxed text-ink/80" style={{ animationDelay: '240ms' }}>
              Advanced biosafety cabinets and controlled-airflow systems designed for laboratories, healthcare facilities, pharmaceutical manufacturing, and scientific research.
            </p>
            <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '360ms' }}>
              <ButtonLink to="/products" variant="accent">Explore Our Products <ArrowRight size={16} aria-hidden /></ButtonLink>
              <ButtonLink to="/request-quote" variant="outline">Request a Quote</ButtonLink>
            </div>
          </div>
          <div className="hero-img-in" style={{ animationDelay: '300ms' }}>
            <div className="float-y">
              <div className="hero-img-hover">
                <ProductImage src="/images/hero-pp.png" alt="IMSET Biosafety Cabinet" eager className="aspect-[4/3] w-full !bg-transparent" />
              </div>
            </div>
          </div>
        </Container>
        
      </section>

      {/* STATS */}
      <section aria-label="Company highlights" className="relative z-10 -mt-2 bg-white">
        <Container className="grid gap-6 pb-12 pt-4 sm:grid-cols-3">
          {site.stats.map((s, i) => {
            const Icon = [ShieldCheck, Headset, Users][i % 3];
            return (
              <Reveal key={s.label} delay={i * 120} from="zoom" className="h-full">
                <div className="card-lift group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-8 text-center shadow-sm">
                  {/* hover fill in logo colours */}
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-br from-navy via-brand to-teal transition-transform duration-500 ease-out group-hover:scale-y-100" aria-hidden />
                  <span className="drift absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#72d0f5]/25 blur-2xl" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-[#72d0f5] transition-transform duration-700 group-hover:scale-x-100" aria-hidden />
                  <div className="relative">
                    <span className="float-y relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-teal text-white shadow-lg shadow-brand/30 transition duration-500 group-hover:rotate-[360deg] group-hover:bg-white group-hover:from-white group-hover:to-white group-hover:text-brand" style={{ animationDelay: `${i * -1.5}s` }}>
                      <span className="pulse-ring absolute inset-0 rounded-2xl" aria-hidden />
                      <Icon size={26} aria-hidden />
                    </span>
                    <p className="mt-5 text-4xl font-extrabold tracking-tight text-brand transition-colors duration-300 group-hover:text-white sm:text-5xl"><CountUp value={s.value} /></p>
                    <span className="mx-auto mt-3 block h-0.5 w-10 rounded bg-teal/60 transition-all duration-500 group-hover:w-20 group-hover:bg-[#72d0f5]" aria-hidden />
                    <p className="mt-3 text-sm font-semibold text-ink/75 transition-colors duration-300 group-hover:text-white/90">{s.label.trim()}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </Container>
      </section>

      {/* ABOUT US */}
      <section id="about" className="relative overflow-hidden bg-gradient-to-b from-white via-mist/70 to-white py-12 sm:py-16">
        <div className="drift absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#72d0f5]/20 blur-3xl" aria-hidden />
        <Container className="relative grid items-center gap-10 lg:grid-cols-2">
          <Reveal from="left">
            <div className="group relative space-y-4 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-justify leading-relaxed text-ink/90 shadow-xl shadow-brand/10 transition duration-500 hover:-translate-y-1 hover:border-teal/50 hover:shadow-2xl hover:shadow-brand/20 sm:p-9">
              <span className="absolute inset-y-0 left-0 w-1.5 origin-top scale-y-50 bg-gradient-to-b from-navy via-brand to-[#72d0f5] transition-transform duration-700 group-hover:scale-y-100" aria-hidden />
              <div className="text-left"><SectionHeading eyebrow="About Us" title="Pioneer Manufacturers of Biosafety Cabinets" /></div>
              <div className="flex flex-wrap gap-2 text-left">
                {['CE Certified', 'ISO 9001:2015', 'GMP Certified'].map((b, i) => (
                  <span key={b} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3.5 py-1.5 text-xs font-bold text-navy ring-1 ring-teal/25 transition duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-brand hover:to-teal hover:text-white hover:ring-transparent" style={{ animation: `fade-up 0.6s ${0.3 + i * 0.12}s ease both` }}>
                    <ShieldCheck size={13} aria-hidden /> {b}
                  </span>
                ))}
              </div>
              <p>
                We <strong>IMSET</strong> are pioneer manufacturers of Biosafety Cabinets with LCD Display. We have done more than 5,500+ installations for Biosafety Cabinets all over India. We are Manufacturers, Distributors and Service Providers of a vast range of Scientific Equipment like Biosafety Cabinets. IMSET is a CE &amp; ISO 9001:2015, GMP certified company. We highly appreciate offering products that provide optimum functionality and are long lasting. Our products are highly appreciated by clients for their perfect finishing and ease of use. We ensure that products made by us are durable and of superior quality and functionality. We have a large storage capacity in our warehouse facility post manufacturing of the products; moreover, our warehouse ensures the safe storage of products till their final dispatch.
              </p>
              <p>
                Our company focuses on offering products that are safe and easy to use and offer efficient performance. Since our commencement, we have believed in the strategy of offering quality products at a reasonable price. A team of well-trained and experienced professionals concentrate hard on maintaining the quality of the products. On completion of production, each product is stringently tested on defined parameters, in order to deliver the finest quality products at the client’s doorstep.
              </p>
            </div>
          </Reveal>
          <Reveal from="right" delay={120}>
            <div className="group relative mx-auto max-w-md">
              <span className="drift absolute inset-4 rounded-full bg-gradient-to-br from-[#72d0f5]/50 via-brand/20 to-transparent blur-2xl" aria-hidden />
              <span className="pulse-ring absolute inset-10 rounded-full" aria-hidden />
              <div className="float-y relative">
                <img src="/images/about-us-cabinet-v2.webp" alt="IMSET stainless steel biosafety cabinet" loading="lazy" className="relative mx-auto max-h-[640px] w-auto max-w-full object-contain drop-shadow-[0_24px_30px_rgba(10,58,92,0.25)] transition duration-700 ease-out group-hover:scale-105 group-hover:drop-shadow-[0_30px_40px_rgba(11,123,189,0.4)]" />
              </div>
              <div className="absolute -bottom-2 left-0 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-slate-200 transition duration-300 group-hover:-translate-y-1 group-hover:ring-teal/50">
                <p className="text-2xl font-extrabold leading-none text-brand"><CountUp value="5,500+" /></p>
                <p className="mt-1 text-xs font-semibold text-ink/70">Installations across India</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* PRODUCTS */}
      <section className="relative py-16 sm:py-20">
        <div className="bg-dots absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              eyebrow="Products"
              title="Laboratory Equipment Engineered for Confidence"
              text="Explore laboratory safety and controlled-environment solutions for a wide range of scientific applications."
            />
          </Reveal>
          <div className="mt-10"><ProductGrid products={products} /></div>
        </Container>
      </section>

      {/* FEATURES & MFT */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-mist to-white py-16 sm:py-24">
        <div className="bg-dots absolute inset-0 opacity-50" aria-hidden />
        <div className="feat-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-teal/15 blur-3xl" aria-hidden />
        <div className="feat-blob absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-brand/15 blur-3xl [animation-delay:-6s]" aria-hidden />
        <Container className="relative space-y-20">
          {galleries.map((g) => (
            <div key={g.title}>
              <Reveal>
                <SectionHeading eyebrow={g.eyebrow} title={g.title} center />
                <div className="feat-line mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-brand to-teal" aria-hidden />
              </Reveal>
              <ul className={`mt-10 grid grid-cols-2 gap-5 sm:gap-6 ${g.cols}`}>
                {g.items.map((it, i) => (
                  <li key={it.img} className={g.items.length === 5 && i === 4 ? 'col-span-2 mx-auto w-full max-w-xs sm:col-span-1 sm:max-w-none lg:col-span-1' : ''}>
                    <Reveal from="zoom" delay={i * 90} className="h-full">
                      <figure className="feat-card group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-teal/50 hover:shadow-2xl hover:shadow-brand/20">
                        <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-teal transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
                        <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-mist to-white p-4">
                          <ProductImage src={it.img} alt={it.label} className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-110" />
                        </div>
                        <figcaption className="flex flex-1 items-center justify-center border-t border-slate-100 px-4 py-4 text-center text-sm font-bold leading-snug text-navy transition-colors duration-300 group-hover:text-brand">
                          {it.label}
                        </figcaption>
                      </figure>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      {/* WHY */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#06263f] via-navy to-[#0b5f94] py-20 text-white sm:py-28">
        <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(114,208,245,0.22),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(26,147,209,0.35),transparent_50%)]" aria-hidden />
        <div className="drift absolute -right-24 top-10 h-96 w-96 rounded-full bg-brand/40 blur-3xl" aria-hidden />
        <div className="drift absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-[#72d0f5]/20 blur-3xl" style={{ animationDelay: '-7s' }} aria-hidden />
        {/* floating bubbles (echo the logo) */}
        {[
          ['left-[8%] top-[18%] h-3 w-3', '0s'],
          ['left-[22%] bottom-[14%] h-2 w-2', '-3s'],
          ['left-[48%] top-[10%] h-2.5 w-2.5', '-5s'],
          ['right-[18%] top-[22%] h-3.5 w-3.5', '-2s'],
          ['right-[8%] bottom-[18%] h-2 w-2', '-4s'],
          ['right-[36%] bottom-[8%] h-3 w-3', '-6s'],
        ].map(([pos, delay]) => (
          <span key={pos} className={`float-y absolute rounded-full bg-[#72d0f5]/40 ring-1 ring-white/30 ${pos}`} style={{ animationDelay: delay }} aria-hidden />
        ))}
        {/* soft wave edges */}
        <svg className="absolute inset-x-0 top-0 block w-full text-white" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden>
          <path d="M0 0h1440v14C1200 36 960 40 720 24S240 0 0 18Z" fill="currentColor" />
        </svg>
        <svg className="absolute inset-x-0 bottom-0 block w-full text-white" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden>
          <path d="M0 40V22C240 4 480 0 720 16s480 22 720 6v18Z" fill="currentColor" />
        </svg>
        <Container className="relative">
          <Reveal><SectionHeading eyebrow="Why IMSET" title="Your Partner in Laboratory Safety" center light /></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 90} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#72d0f5]/70 hover:from-brand/50 hover:to-teal/20 hover:shadow-[0_22px_45px_-12px_rgba(114,208,245,0.45)]">
                  {/* shine sweep + bottom line + big number */}
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shine_0.9s_ease]" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand via-[#72d0f5] to-white transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
                  <span className="absolute right-4 top-3 text-4xl font-extrabold text-white/10 transition duration-500 group-hover:scale-110 group-hover:text-white/25" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                  <span className="float-y relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-teal text-white shadow-lg shadow-black/20 transition duration-500 group-hover:rotate-[360deg] group-hover:from-white group-hover:to-[#d6eefb] group-hover:text-brand" style={{ animationDelay: `${i * -1.2}s` }}>
                    <span className="pulse-ring absolute inset-0 rounded-2xl" aria-hidden />
                    <Icon size={26} aria-hidden />
                  </span>
                  <h3 className="relative mt-5 text-lg font-extrabold leading-snug transition-colors duration-300 group-hover:text-white">{title}</h3>
                  <span className="relative mt-2 block h-0.5 w-8 rounded bg-[#72d0f5] transition-all duration-500 group-hover:w-16" aria-hidden />
                  <p className="relative mt-3 text-sm leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-white/95">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ABOUT */}
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal from="left">
            <div className="relative">
              <div className="absolute -bottom-4 -left-4 h-full w-full rounded-sm border-2 border-teal/40" aria-hidden />
              <div className="relative overflow-hidden rounded-sm border border-slate-200 shadow-xl">
                <ProductImage src="/images/about-manufacturing.png" alt="Laboratory equipment manufacturing" className="aspect-[4/3] w-full" />
              </div>
              <div className="float-y absolute -right-3 -top-5 rounded-sm bg-teal px-4 py-3 text-white shadow-xl">
                <p className="text-2xl font-extrabold"><CountUp value="5,500+" /></p>
                <p className="text-xs font-semibold">installations</p>
              </div>
            </div>
          </Reveal>
          <Reveal from="right">
            <SectionHeading eyebrow="About IMSET" title="Supporting Science Through Reliable Equipment" />
            <p className="mt-4 leading-relaxed text-ink/85">
              IMSET manufactures, distributes and services scientific laboratory equipment, with a focus on biosafety cabinets and controlled-airflow solutions. With more than 5,500 biosafety cabinet installations across India, we work with hospitals, research institutes and industry.
            </p>
            <div className="mt-6"><ButtonLink to="/about">Discover IMSET</ButtonLink></div>
          </Reveal>
        </Container>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-mist py-16 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Industries" title="Serving Laboratories Across Sectors" /></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industryTiles.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 4) * 90} className="h-full">
                <div className="card-lift group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  {/* hover fill rising from the bottom, in logo colours */}
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-br from-navy via-brand to-teal transition-transform duration-500 ease-out group-hover:scale-y-100" aria-hidden />
                  <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#72d0f5]/25 blur-xl transition duration-500 group-hover:scale-150 group-hover:bg-white/20" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-[#72d0f5] transition-transform duration-700 group-hover:scale-x-100" aria-hidden />
                  <div className="relative text-center">
                    <span className="float-y relative mx-auto grid h-[68px] w-[68px] place-items-center rounded-2xl bg-gradient-to-br from-mist to-[#d6eefb] text-brand shadow-md shadow-brand/15 ring-1 ring-teal/20 transition duration-500 group-hover:rotate-[360deg] group-hover:from-white group-hover:to-white group-hover:text-brand group-hover:ring-white" style={{ animationDelay: `${(i % 4) * -1.3}s` }}>
                      <span className="pulse-ring absolute inset-0 rounded-2xl" aria-hidden />
                      <Icon size={36} strokeWidth={1.7} aria-hidden className="transition-transform duration-500 group-hover:scale-110" />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-navy transition-colors duration-300 group-hover:text-white">{title}</h3>
                    <span className="mx-auto mt-2 block h-0.5 w-8 rounded bg-teal/60 transition-all duration-500 group-hover:w-16 group-hover:bg-[#72d0f5]" aria-hidden />
                    <p className="mt-3 text-sm leading-relaxed text-ink/80 transition-colors duration-300 group-hover:text-white/90">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8"><Link to="/industries" className="font-bold text-brand hover:underline">Explore industries →</Link></div>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="py-16 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Services" title="Beyond Equipment — Complete Laboratory Support" /></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 5).map((s, i) => {
              const Icon = ({ amc: ClipboardCheck, preventive: Wrench, decontamination: SprayCan, iqoqpq: ShieldCheck, installation: Truck } as Record<string, typeof Wrench>)[s.id] ?? Settings2;
              return (
                <Reveal key={s.id} delay={(i % 3) * 110} from="zoom" className="h-full">
                  <div className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                    <span className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-br from-navy via-brand to-teal transition-transform duration-500 ease-out group-hover:scale-y-100" aria-hidden />
                    <span className="absolute inset-y-0 left-0 w-1.5 origin-top scale-y-50 bg-gradient-to-b from-brand to-[#72d0f5] transition-transform duration-500 group-hover:scale-y-100 group-hover:bg-white/60" aria-hidden />
                    <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#72d0f5]/25 blur-xl transition duration-500 group-hover:scale-150 group-hover:bg-white/20" aria-hidden />
                    <span className="absolute right-5 top-4 text-5xl font-extrabold text-brand/10 transition duration-500 group-hover:scale-110 group-hover:text-white/20" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                    <div className="relative flex flex-1 flex-col">
                      <span className="float-y relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-teal text-white shadow-lg shadow-brand/30 transition duration-500 group-hover:rotate-[360deg] group-hover:from-white group-hover:to-white group-hover:text-brand" style={{ animationDelay: `${i * -1.1}s` }}>
                        <span className="pulse-ring absolute inset-0 rounded-2xl" aria-hidden />
                        <Icon size={28} aria-hidden />
                      </span>
                      <h3 className="mt-5 text-lg font-extrabold leading-snug text-navy transition-colors duration-300 group-hover:text-white">{s.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/80 transition-colors duration-300 group-hover:text-white/90">{s.description}</p>
                      <Link to={`/services#${s.id}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand transition-colors duration-300 group-hover:text-white">
                        Learn more <ArrowRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-2" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CLIENTS MARQUEE */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist via-white to-mist py-16 sm:py-24">
        <div className="clients-orb -left-24 top-0" aria-hidden />
        <div className="clients-orb -bottom-24 -right-24 [animation-delay:-7s]" aria-hidden />
        <Container className="relative">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading eyebrow="Clients" title="Trusted Across Research, Healthcare and Industry" center />
              <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-bold text-navy">
                <span className="rounded-full border border-teal/30 bg-white px-4 py-1.5 shadow-sm">{clients.length}+ organisations</span>
                <span className="rounded-full border border-teal/30 bg-white px-4 py-1.5 shadow-sm">5,500+ installations</span>
              </div>
            </div>
          </Reveal>
        </Container>
        <div className="relative mt-12 space-y-6" aria-label="Our clients">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-mist to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-mist to-transparent" aria-hidden />
          {[marqueeRows[0], marqueeRows[1]].map((row, r) => (
            <div key={r} className="marquee">
              <ul className={`marquee-track flex w-max gap-5 py-4 ${r ? 'marquee-reverse' : ''}`}>
                {[...row, ...row].map((c, i) => (
                  <li key={`${c.name}-${i}`} aria-hidden={i >= row.length} className="group flex h-44 w-60 shrink-0 flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm transition-all duration-300 hover:z-20 hover:scale-110 hover:border-teal hover:shadow-xl">
                    <div className="grid flex-1 place-items-center">
                      <img src={`/images/clients/${c.logo}`} alt="" loading="lazy" className="client-logo max-h-24 w-48 object-contain" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs font-bold leading-tight text-navy/70 group-hover:text-navy">{c.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Container className="relative">
          <div className="mt-10 text-center">
            <Link to="/clients" className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-bold text-white shadow-lg shadow-brand/30 transition-all hover:-translate-y-0.5 hover:bg-brand-dark">
              View Our Clients <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="py-16 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="How it works" title="From Enquiry to Installation" /></Reveal>
          <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
            <div className="absolute left-[12.5%] right-[12.5%] top-5 hidden h-0.5 bg-slate-200 md:block" aria-hidden>
              <div className="h-full w-full origin-left bg-gradient-to-r from-brand to-teal" style={{ animation: 'draw-line 2.4s 0.4s ease both' }} />
            </div>
            {steps.map((s, i) => (
              <li key={s} className="relative text-center md:px-3"><Reveal delay={i * 140}>
                  <span className="relative z-10 mx-auto grid h-10 w-10 place-items-center rounded-full bg-brand font-extrabold text-white shadow-lg ring-4 ring-white">{i + 1}</span>
                  <p className="mt-4 font-semibold text-navy">{s}</p>
                </Reveal></li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-16 sm:py-24">
        <Container className="max-w-3xl">
          <Reveal><SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" /></Reveal>
          <Reveal delay={120} className="mt-8"><FAQAccordion items={faqs} /></Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
