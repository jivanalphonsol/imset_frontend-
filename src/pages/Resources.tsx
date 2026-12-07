import { QuoteLink } from "../components/forms/EnquiryModal";
import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { drawCaptcha, makeCode } from '../components/forms/captcha';
import { site } from '../data/site';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronLeft, ChevronRight, Download, FileText, Loader2, Mail, Phone, RefreshCw, X } from 'lucide-react';
import { downloadCatalogueFile, downloadUrl, listPublicCatalogues, resolvePdf, submitCatalogueDownload, type Catalogue, type CatalogueDownloadForm } from '../services/catalogue';
import { useSeo } from '../hooks/useSeo';
import { articles, faqs, galleryItems } from '../data/content';
import { ProductImage } from '../components/products/ProductImage';
import { Breadcrumbs, Container, CTASection, FAQAccordion, PageHero } from '../components/ui';
import NotFound from './NotFound';

export function ResourcesIndex() {
  useSeo('Resources', 'Product gallery, catalogues, FAQs and technical articles from IMSET.');
  const items = [
    { to: '/gallery', title: 'Product Gallery', text: 'Browse equipment images.' },
    { to: '/catalogues', title: 'Product Catalogues', text: 'Brochures and catalogues.' },
    { to: '/faqs', title: 'FAQs', text: 'Answers to common questions.' },
    { to: '/blog', title: 'Blog & Articles', text: 'Technical articles.' },
  ];
  return (
    <>
      <PageHero title="Resources" crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources' }]} />
      <Container className="grid gap-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => (
          <Link key={i.to} to={i.to} className="rounded-lg border border-slate-200 p-6 hover:shadow-md">
            <h2 className="font-extrabold text-navy">{i.title}</h2>
            <p className="mt-1 text-sm text-ink/80">{i.text}</p>
          </Link>
        ))}
      </Container>
    </>
  );
}

export function Gallery() {
  useSeo('Product Gallery', 'Gallery of IMSET laboratory equipment.');
  const cats = ['All', ...Array.from(new Set(galleryItems.map((g) => g.category)))];
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState<number | null>(null);
  const list = galleryItems.filter((g) => cat === 'All' || g.category === cat);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % list.length));
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + list.length) % list.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, list.length]);

  return (
    <>
      <PageHero title="Product Gallery" text="Placeholder imagery until official photographs are added." crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources', to: '/resources' }, { label: 'Gallery' }]} />
      <Container className="py-12">
        <div role="group" aria-label="Filter gallery" className="mb-6 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm font-bold ${cat === c ? 'border-brand bg-brand text-white' : 'border-slate-300 text-navy hover:border-brand'}`}>{c}</button>
          ))}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((g, i) => (
            <li key={g.id}>
              <button type="button" onClick={() => setOpen(i)} className="block w-full overflow-hidden rounded-lg border border-slate-200 text-left" aria-label={`Open ${g.title}`}>
                <ProductImage src={g.image} alt={g.alt} className="aspect-[4/3] w-full" />
                <span className="block p-3 text-sm font-bold text-navy">{g.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
      {open !== null && list[open] && (
        <div role="dialog" aria-modal="true" aria-label={list[open].title} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4">
          <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-4 top-4 text-white"><X size={28} /></button>
          <button type="button" aria-label="Previous image" onClick={() => setOpen((open - 1 + list.length) % list.length)} className="absolute left-3 text-white"><ChevronLeft size={36} /></button>
          <div className="w-full max-w-3xl overflow-hidden rounded-lg bg-white">
            <ProductImage src={list[open].image} alt={list[open].alt} className="aspect-[4/3] w-full" eager />
            <p className="p-4 font-bold text-navy">{list[open].title}</p>
          </div>
          <button type="button" aria-label="Next image" onClick={() => setOpen((open + 1) % list.length)} className="absolute right-3 text-white"><ChevronRight size={36} /></button>
        </div>
      )}
    </>
  );
}

export function Catalogues() {
  useSeo('Product Catalogues', 'Download IMSET product catalogues and brochures.');
  const [items, setItems] = useState<Catalogue[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [preview, setPreview] = useState<{ title: string; url: string; name: string; file: string } | null>(null);

  useEffect(() => {
    let alive = true;
    listPublicCatalogues()
      .then((l) => alive && setItems(l))
      .catch(() => alive && setFailed(true))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <PageHero title="Product Catalogues" crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources', to: '/resources' }, { label: 'Catalogues' }]} />
      <Container className="py-12">
        {loading ? (
          <p role="status" className="text-center text-ink/70">Loading catalogues…</p>
        ) : items.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((c) => {
              const file = c.pdfFile || c.pdfFileName || '';
              return (
                <li key={c.productCatalog_Id}>
                  <a
                    href={file ? downloadUrl(file) : undefined}
                    onClick={async (e) => {
                      if (!file || e.ctrlKey || e.metaKey || e.shiftKey) return;
                      e.preventDefault();
                      const pdf = await resolvePdf(c);
                      if (pdf) setPreview({ title: c.title, ...pdf });
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-brand"><FileText size={22} /></span>
                    <span className="text-xs font-bold uppercase tracking-wide text-brand">Catalogue</span>
                    <span className="text-lg font-extrabold text-navy">{c.title}</span>
                    {c.description && <span className="text-sm leading-relaxed text-ink/80">{c.description}</span>}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-brand group-hover:underline"><Download size={15} /> View PDF</span>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 p-8">
            <p className="font-bold text-navy">{failed ? 'We could not load the catalogues right now.' : 'No downloadable catalogues are published yet.'}</p>
            <p className="mt-2 text-sm text-ink/80">{failed ? 'Please try again later, or request a catalogue from our team.' : 'In the meantime, request a catalogue from our team.'}</p>
            <QuoteLink className="mt-4 inline-block rounded-md bg-brand px-5 py-3 text-sm font-bold text-white">Request a catalogue</QuoteLink>
          </div>
        )}
      </Container>
      {preview && <PdfPreview {...preview} onClose={() => setPreview(null)} />}
    </>
  );
}

function PdfPreview({ title, url, name, file, onClose }: { title: string; url: string; name: string; file: string; onClose: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<'preview' | 'form' | 'success'>('preview');
  const [form, setForm] = useState<CatalogueDownloadForm>({ name: '', companyinstituteName: '', emailid: '', mobilenumber: '', city: '' });
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const [code, setCode] = useState(() => makeCode());
  const [captchaErr, setCaptchaErr] = useState('');
  const refresh = useCallback(() => setCode(makeCode()), []);
  useEffect(() => drawCaptcha(canvas.current, code), [code, step]);

  const set =(k: keyof CatalogueDownloadForm) => (e: ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    const entered = String(new FormData(e.currentTarget as HTMLFormElement).get('captcha') ?? '').trim();
    if (entered.toUpperCase() !== code) {
      setCaptchaErr('CAPTCHA does not match. Please try again.');
      refresh();
      return;
    }
    setCaptchaErr('');
    if (!/^[0-9]{10}$/.test(form.mobilenumber.trim())) return setErr('Please enter a valid 10-digit mobile number.');
    setBusy(true);
    setErr('');
    try {
      const text = await submitCatalogueDownload({ name: form.name.trim(), companyinstituteName: form.companyinstituteName.trim(), emailid: form.emailid.trim(), mobilenumber: form.mobilenumber.trim(), city: form.city.trim() });
      setMsg(text);
      setStep('success');
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Could not submit. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  async function download() {
    setBusy(true);
    setErr('');
    try {
      await downloadCatalogueFile(file, name);
    } catch {
      setErr('Could not download the catalogue. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  const submitBtn = 'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0069ad] to-[#2fa6e0] px-9 py-3 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:from-navy hover:to-[#0069ad] disabled:opacity-60 sm:w-auto sm:min-w-[150px]';
  const lettersOnly = (e: ChangeEvent<HTMLInputElement>) => {
    e.currentTarget.value = e.currentTarget.value.replace(/[^\p{L} ]/gu, '').replace(/^ +/, '').replace(/ {2,}/g, ' ');
    set(e.currentTarget.name as keyof CatalogueDownloadForm)(e);
  };

  if (step === 'preview') {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#051428]/60 p-3 backdrop-blur-[3px] sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <div role="dialog" aria-modal="true" aria-label={title} className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
            <h3 className="truncate text-lg font-extrabold text-navy">{title}</h3>
            <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mist text-navy hover:bg-sky-100"><X size={16} /></button>
          </div>
          <div className="relative min-h-0 flex-1 bg-slate-100">
            {!loaded && <p role="status" className="absolute inset-0 grid place-items-center text-sm text-ink/70">Loading catalogue…</p>}
            <iframe title={title} src={`${url}#toolbar=0&navpanes=0`} onLoad={() => setLoaded(true)} className="h-full w-full border-0" />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-3">
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-brand hover:underline">Open in new tab</a>
            <button type="button" onClick={() => setStep('form')} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0069ad] to-[#2fa6e0] px-5 py-2 text-sm font-bold text-white"><Download size={15} /> Download</button>
          </div>
        </div>
      </div>
    );
  }

  // Form + success: same look as the "Get an Enquiry" quote form.
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-[#051428]/55 p-3 backdrop-blur-[3px] sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="cd-title" className="m-auto grid w-full max-w-[940px] overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-[280px_1fr]">
        <aside className="relative hidden flex-col gap-3.5 overflow-hidden bg-gradient-to-br from-navy via-[#0069ad] to-[#2fa6e0] p-8 text-white md:flex">
          <span className="pointer-events-none absolute -right-20 -top-14 h-56 w-56 rounded-full bg-[#72d0f5]/20" aria-hidden />
          <span className="pointer-events-none absolute -bottom-12 -left-16 h-44 w-44 rounded-full bg-[#72d0f5]/20" aria-hidden />
          <span className="relative z-10 self-start rounded-xl bg-white px-4 py-2.5 shadow-lg">
            <img src="/images/imset-logo.png" alt="IMSET" className="block h-11 w-auto" />
          </span>
          <h3 id="cd-title" className="relative z-10 mt-2 text-2xl font-extrabold">Download Catalogue</h3>
          <p className="relative z-10 text-sm leading-relaxed text-sky-100">{site.tagline}</p>
          <ul className="relative z-10 grid gap-2.5 text-sm">
            {['Detailed product specifications', 'Quick response from our experts', 'Installation & maintenance support'].map((t) => (
              <li key={t} className="relative pl-7 before:absolute before:left-0 before:top-0 before:grid before:h-[18px] before:w-[18px] before:place-items-center before:rounded-full before:bg-[#72d0f5] before:text-[11px] before:font-extrabold before:text-navy before:content-['✓']">{t}</li>
            ))}
          </ul>
          <div className="relative z-10 mt-auto grid gap-1.5 border-t border-white/20 pt-4 text-sm">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-[#72d0f5]"><Phone size={14} /> {site.phone}</a>
            <a href={`mailto:${site.salesEmail}`} className="inline-flex items-center gap-2 break-all hover:text-[#72d0f5]"><Mail size={14} /> {site.salesEmail}</a>
          </div>
        </aside>

        <div className="relative min-w-0 bg-white">
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-mist text-navy transition hover:rotate-90 hover:bg-sky-100">
            <X size={16} />
          </button>
          {step === 'form' && (
            <button type="button" onClick={() => { setErr(''); setStep('preview'); }} className="absolute left-4 top-3 z-10 inline-flex h-9 items-center gap-1 rounded-full bg-mist pl-2 pr-3.5 text-sm font-bold text-navy transition hover:bg-sky-100">
              <ChevronLeft size={16} /> Back to preview
            </button>
          )}

          {step === 'success' ? (
            <div className="grid justify-items-center gap-4 px-7 py-16 text-center">
              <CheckCircle2 className="text-teal" size={40} />
              <h4 className="text-xl font-extrabold text-navy">Submitted successfully</h4>
              <p className="max-w-sm text-ink/90">{msg} Click the button below to download the catalogue.</p>
              {err && <p role="alert" className="text-sm font-semibold text-red-600">{err}</p>}
              <button type="button" onClick={download} disabled={busy} className={submitBtn}>
                {busy ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />} {busy ? 'Downloading…' : 'Download'}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid grid-cols-1 gap-4 p-5 pt-16 sm:grid-cols-12 sm:gap-x-4 sm:gap-y-[18px] sm:px-7 sm:pb-7">
              <QField label="Name" className="sm:col-span-6"><input name="name" required maxLength={60} pattern="[\p{L}]+( [\p{L}]+)*" title="Name can contain letters and spaces only" value={form.name} onChange={lettersOnly} placeholder="Name" autoComplete="name" className={quoteInputCls} /></QField>
              <QField label="Company / Institute Name" className="sm:col-span-6"><input name="companyinstituteName" required maxLength={100} pattern="[\p{L}]+( [\p{L}]+)*" title="Company / Institute name can contain letters and spaces only" value={form.companyinstituteName} onChange={lettersOnly} placeholder="Company / Institute Name" autoComplete="organization" className={quoteInputCls} /></QField>
              <QField label="Email ID" className="sm:col-span-6"><input name="emailid" type="email" required maxLength={100} pattern="[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}" title="Enter a valid email address, e.g. name@company.com" value={form.emailid} onChange={(e) => { e.currentTarget.setCustomValidity(''); setForm((f) => ({ ...f, emailid: e.target.value.replace(/\s/g, '') })); }} onInvalid={(e) => e.currentTarget.setCustomValidity(e.currentTarget.value ? 'Enter a valid email address, e.g. name@company.com' : 'Please enter your email ID')} placeholder="Email ID" autoComplete="email" className={quoteInputCls} /></QField>
              <QField label="Mobile Number" className="sm:col-span-6"><input name="mobilenumber" type="tel" inputMode="numeric" required maxLength={10} pattern="[0-9]{10}" title="Enter a valid 10-digit mobile number" value={form.mobilenumber} onChange={(e) => { e.currentTarget.setCustomValidity(''); setForm((f) => ({ ...f, mobilenumber: e.target.value.replace(/\D/g, '').slice(0, 10) })); }} onInvalid={(e) => e.currentTarget.setCustomValidity(e.currentTarget.value ? 'Enter a valid 10-digit mobile number' : 'Please enter your mobile number')} placeholder="Mobile Number" autoComplete="tel" className={quoteInputCls} /></QField>
              <QField label="City" className="sm:col-span-12"><input name="city" required maxLength={60} value={form.city} onChange={lettersOnly} placeholder="City" autoComplete="address-level2" className={quoteInputCls} /></QField>
              <div className="flex items-center gap-3 sm:col-span-6">
                <canvas ref={canvas} width={170} height={52} aria-label="CAPTCHA code" className="max-w-full rounded-lg border border-sky-200" />
                <button type="button" onClick={refresh} aria-label="Refresh CAPTCHA" className="grid h-10 w-10 place-items-center rounded-full text-brand transition hover:rotate-180 hover:bg-sky-50">
                  <RefreshCw size={20} />
                </button>
              </div>
              <QField label="Captcha" className="sm:col-span-6">
                <input name="captcha" required autoComplete="off" placeholder="Please Enter captcha" className={quoteInputCls} />
                {captchaErr && <em role="alert" className="text-[13px] font-medium not-italic text-red-600">{captchaErr}</em>}
              </QField>
              {err && <p role="alert" className="text-sm font-semibold text-red-600 sm:col-span-12">{err}</p>}
              <div className="flex justify-center sm:col-span-12">
                <button type="submit" disabled={busy} className={submitBtn}>
                  {busy && <Loader2 size={16} className="animate-spin" />}
                  {busy ? 'Sending…' : 'Submit'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const quoteInputCls =
  'min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-slate-400 outline-none transition hover:border-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/20';

function QField({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className={`grid content-start gap-1.5 ${className}`}>
      <span className="text-sm font-bold text-navy">{label} <b className="text-red-600">*</b></span>
      {children}
    </label>
  );
}

export function Faqs() {
  useSeo('Frequently Asked Questions', 'Answers about biosafety cabinets, laminar airflow, customisation, maintenance and quotations.');
  return (
    <>
      <PageHero title="FAQs" crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources', to: '/resources' }, { label: 'FAQs' }]} />
      <Container className="max-w-3xl py-12"><FAQAccordion items={faqs} /></Container>
    </>
  );
}

export function Blog() {
  useSeo('Blog & Technical Articles', 'Technical articles about biosafety cabinets and laboratory equipment (demo content).');
  const cats = ['All', ...Array.from(new Set(articles.map((a) => a.category)))];
  const [cat, setCat] = useState('All');
  const list = articles.filter((a) => cat === 'All' || a.category === cat);
  return (
    <>
      <PageHero title="Blog & Articles" text="Demo content — to be replaced with approved articles." crumbs={[{ label: 'Home', to: '/' }, { label: 'Resources', to: '/resources' }, { label: 'Blog' }]} />
      <Container className="py-12">
        <div role="group" aria-label="Filter articles" className="mb-6 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm font-bold ${cat === c ? 'border-brand bg-brand text-white' : 'border-slate-300 text-navy hover:border-brand'}`}>{c}</button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {list.map((a) => (
            <article key={a.slug} className="rounded-lg border border-slate-200 p-6">
              <p className="text-xs font-bold uppercase text-teal">{a.category} · <time dateTime={a.date}>{a.date}</time> · Demo</p>
              <h2 className="mt-2 text-lg font-extrabold text-navy"><Link to={`/blog/${a.slug}`} className="hover:text-brand">{a.title}</Link></h2>
              <p className="mt-2 text-sm text-ink/80">{a.excerpt}</p>
            </article>
          ))}
        </div>
      </Container>
    </>
  );
}

export function BlogPost() {
  const { slug = '' } = useParams();
  const article = articles.find((a) => a.slug === slug);
  useSeo(article ? article.title : 'Article not found', article ? article.excerpt : 'Article not found.');
  if (!article) return <NotFound />;
  const related = articles.filter((a) => a.slug !== slug).slice(0, 2);
  return (
    <Container className="max-w-3xl py-12">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Blog', to: '/blog' }, { label: article.title }]} />
      <p className="mt-6 text-xs font-bold uppercase text-teal">{article.category} · <time dateTime={article.date}>{article.date}</time></p>
      <h1 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">{article.title}</h1>
      <p className="mt-3 rounded bg-amber-50 px-3 py-2 text-xs text-amber-900">Demo content — not an approved IMSET publication.</p>
      <div className="mt-6 space-y-4 leading-relaxed text-ink/90">{article.body.map((p) => <p key={p}>{p}</p>)}</div>
      <h2 className="mt-12 text-xl font-extrabold text-navy">Related articles</h2>
      <ul className="mt-3 space-y-2">{related.map((r) => <li key={r.slug}><Link to={`/blog/${r.slug}`} className="font-bold text-brand hover:underline">{r.title}</Link></li>)}</ul>
    </Container>
  );
}

export function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const privacy = kind === 'privacy';
  useSeo(privacy ? 'Privacy Policy' : 'Terms and Conditions', privacy ? 'How IMSET handles enquiry data.' : 'Terms for using the IMSET website.');
  return (
    <>
      <PageHero title={privacy ? 'Privacy Policy' : 'Terms and Conditions'} crumbs={[{ label: 'Home', to: '/' }, { label: privacy ? 'Privacy Policy' : 'Terms and Conditions' }]} />
      <Container className="max-w-3xl space-y-4 py-12 leading-relaxed text-ink/90">
        <p className="rounded bg-amber-50 px-3 py-2 text-sm text-amber-900">Placeholder text. IMSET should replace this with its approved legal wording before launch.</p>
        {privacy ? (
          <p>Information submitted through the enquiry forms is used to respond to your request. Details of storage, retention and your rights will be confirmed by IMSET.</p>
        ) : (
          <p>Product information on this website is for general guidance. Specifications and availability are confirmed in IMSET’s written quotation.</p>
        )}
      </Container>
      <CTASection />
    </>
  );
}
