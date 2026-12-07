import { QuoteLink } from "./forms/EnquiryModal";
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronDown } from 'lucide-react';
import type { Faq } from '../types';

/** Fades/slides children in when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  from = 'up',
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  from?: 'up' | 'left' | 'right' | 'zoom';
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const dir = from === 'up' ? '' : `rs-${from}`;
  return (
    <div
      ref={ref}
      style={{ ['--d' as string]: `${delay}ms` }}
      className={`rs ${dir} ${shown ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/** Counts up to a number when scrolled into view; non-numeric text renders as-is. */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^([\d,]+)(.*)$/);
  const target = match ? Number(match[1].replace(/,/g, '')) : 0;
  const suffix = match ? match[2] : '';
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!match || !el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setN(target);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const timer = window.setInterval(() => {
        const p = Math.min(1, (performance.now() - start) / 1600);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p >= 1) window.clearInterval(timer);
      }, 30);
    });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {n.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center,
  light,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-teal">{eyebrow}</p>
      )}
      <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/80' : 'text-ink/80'}`}>{text}</p>}
    </div>
  );
}

const btnBase =
  'shine-btn inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2';
const btnStyles = {
  primary: `${btnBase} bg-brand text-white hover:bg-brand-dark`,
  accent: `${btnBase} bg-teal text-white hover:bg-teal/90`,
  outline: `${btnBase} border border-brand text-brand hover:bg-brand/5`,
  light: `${btnBase} bg-white text-navy hover:bg-mist`,
  ghostLight: `${btnBase} border border-white/50 text-white hover:bg-white/10`,
};

export function ButtonLink({
  to,
  variant = 'primary',
  children,
  className = '',
}: {
  to: string;
  variant?: keyof typeof btnStyles;
  children: ReactNode;
  className?: string;
}) {
  if (to.startsWith("/request-quote")) {
    return (
      <QuoteLink product={new URLSearchParams(to.split("?")[1] ?? "").get("product") ?? ""} className={`${btnStyles[variant]} ${className}`}>
        {children}
      </QuoteLink>
    );
  }
  return (
    <Link to={to} className={`${btnStyles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink/70">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            {item.to ? (
              <Link to={item.to} className="hover:text-brand hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-navy">
                {item.label}
              </span>
            )}
            {i < items.length - 1 && <ChevronRight size={14} aria-hidden />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ title, text, crumbs }: { title: string; text?: string; crumbs: { label: string; to?: string }[] }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#14385a] to-brand">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="drift absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal/30 blur-3xl" aria-hidden />
      <Container className="relative py-14 sm:py-20">
        <div className="[&_*]:!text-white/80 [&_a:hover]:!text-white [&_[aria-current]]:!text-white">
          <Breadcrumbs items={crumbs} />
        </div>
        <h1 className="reveal mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
        {text && <p className="reveal mt-4 max-w-2xl text-lg leading-relaxed text-white/80" style={{ animationDelay: '120ms' }}>{text}</p>}
        <div className="mt-6 h-1 w-24 origin-left rounded bg-teal" style={{ animation: 'draw-line 0.9s 0.2s ease both' }} aria-hidden />
      </Container>
    </section>
  );
}

export function CTASection({
  title = 'Looking for the Right Laboratory Equipment?',
  text = 'Share your laboratory requirements with our team and enquire about suitable equipment and configurations.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="drift absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand/40 blur-3xl" aria-hidden />
      <div className="drift absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-teal/30 blur-3xl" style={{ animationDelay: '-6s' }} aria-hidden />
      <Container className="relative py-20 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">{text}</p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink to="/request-quote" variant="accent" className="pulse-ring">Request a Quote</ButtonLink>
            <ButtonLink to="/contact" variant="ghostLight">Contact Our Team</ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function FAQAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="grid gap-4">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={item.question} delay={(i % 5) * 80} from={i % 2 ? 'right' : 'left'}>
            <div className={`group relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${isOpen ? 'border-teal/60 shadow-xl shadow-brand/15' : 'border-slate-200 shadow-sm hover:-translate-y-0.5 hover:border-teal/50 hover:shadow-lg hover:shadow-brand/10'}`}>
              <span className={`absolute inset-y-0 left-0 w-1.5 origin-top bg-gradient-to-b from-navy via-brand to-[#72d0f5] transition-transform duration-500 ${isOpen ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'}`} aria-hidden />
              <h3>
                <button
                  type="button"
                  id={`faq-btn-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`flex w-full items-center gap-4 px-5 py-4 text-left font-bold transition-colors duration-300 sm:px-6 ${isOpen ? 'bg-gradient-to-r from-mist to-white text-brand' : 'text-navy hover:text-brand'}`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-extrabold transition duration-500 ${isOpen ? 'rotate-[360deg] bg-gradient-to-br from-brand to-teal text-white shadow-md shadow-brand/30' : 'bg-mist text-brand group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-teal group-hover:text-white'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">{item.question}</span>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? 'rotate-180 bg-brand text-white' : 'bg-mist text-brand group-hover:bg-[#72d0f5]/40'}`}>
                    <ChevronDown size={18} aria-hidden />
                  </span>
                </button>
              </h3>
              <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    aria-hidden={!isOpen}
                    className={`px-5 pb-5 pl-[4.75rem] pt-1 leading-relaxed text-ink/85 transition duration-500 sm:pl-[5.25rem] sm:pr-6 ${isOpen ? 'translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
                  >
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
