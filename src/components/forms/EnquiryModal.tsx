import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, Info, Loader2, Mail, Phone, RefreshCw, X } from 'lucide-react';
import { products } from '../../data/products';
import { site } from '../../data/site';
import { submitQuotationLead } from '../../services/lead';
import { getBuyTypes, getEquipmentTypes, getQuantities, type DropdownItem } from '../../services/dropdown';

import { drawCaptcha, makeCode } from './captcha';

interface Result { ok: boolean; message: string }


// ---- context -------------------------------------------------------------
interface Ctx { open: (productSlug?: string) => void }
const EnquiryContext = createContext<Ctx>({ open: () => {} });
// eslint-disable-next-line react-refresh/only-export-components
export const useEnquiry = () => useContext(EnquiryContext);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ product: string } | null>(null);
  const open = useCallback((product = '') => setState({ product }), []);
  const close = useCallback(() => setState(null), []);
  const value = useMemo(() => ({ open }), [open]);
  return (
    <EnquiryContext.Provider value={value}>
      {children}
      {state && <EnquiryModal defaultProduct={state.product} onClose={close} />}
    </EnquiryContext.Provider>
  );
}

// ---- modal ---------------------------------------------------------------
const inputCls =
  'min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-slate-400 outline-none transition hover:border-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/20';
const selectCls = `${inputCls} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23596' stroke-width='2'/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[position:right_14px_center] bg-no-repeat pr-9`;

function L({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className={`grid content-start gap-1.5 ${className}`}>
      <span className="text-sm font-bold text-navy">{label} <b className="text-red-600">*</b></span>
      {children}
    </label>
  );
}

function EnquiryModal({ defaultProduct, onClose }: { defaultProduct: string; onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [code, setCode] = useState(() => makeCode());
  const [err, setErr] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [result, setResult] = useState<Result | null>(null);

  const defaultName = products.find((p) => p.slug === defaultProduct)?.name.toLowerCase();
  const [qtyOpts, setQtyOpts] = useState<DropdownItem[]>([]);
  const [typeOpts, setTypeOpts] = useState<DropdownItem[]>([]);
  const [whenOpts, setWhenOpts] = useState<DropdownItem[]>([]);

  // Bind dropdowns from the API (option value = id, label = displayText).
  useEffect(() => {
    let alive = true;
    const bind = (load: () => Promise<DropdownItem[]>, set: (v: DropdownItem[]) => void) =>
      load()
        .then((items) => {
          if (alive) set(items);
        })
        .catch(() => {});
    bind(getQuantities, setQtyOpts);
    bind(getEquipmentTypes, setTypeOpts);
    bind(getBuyTypes, setWhenOpts);
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => drawCaptcha(canvas.current, code), [code, status]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    box.current?.querySelector('input')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const refresh = useCallback(() => setCode(makeCode()), []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? '').trim();
    if (get('captcha').toUpperCase() !== code) {
      setErr('CAPTCHA does not match. Please try again.');
      refresh();
      return;
    }
    setErr('');
    setStatus('loading');
    const res = await submitQuotationLead({
      companyName: get('company'),
      contactName: get('name'),
      email: get('email'),
      mobileNo: get('phone').replace(/[\s+]/g, ''),
      equipmentId: get('type'),
      buyTypeId: get('when'),
      quantityId: get('qty'),
      message: get('specs'),
    });
    setResult(res);
    setStatus('done');
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-[#051428]/55 p-3 backdrop-blur-[3px] sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby="eq-title"
        className="m-auto grid w-full max-w-[940px] overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-[280px_1fr]"
      >
        <aside className="relative hidden flex-col gap-3.5 overflow-hidden bg-gradient-to-br from-navy via-[#0069ad] to-[#2fa6e0] p-8 text-white md:flex">
          <span className="pointer-events-none absolute -right-20 -top-14 h-56 w-56 rounded-full bg-[#72d0f5]/20" aria-hidden />
          <span className="pointer-events-none absolute -bottom-12 -left-16 h-44 w-44 rounded-full bg-[#72d0f5]/20" aria-hidden />
          <span className="relative z-10 self-start rounded-xl bg-white px-4 py-2.5 shadow-lg">
            <img src="/images/imset-logo.png" alt="IMSET" className="block h-11 w-auto" />
          </span>
          <h3 id="eq-title" className="relative z-10 mt-2 text-2xl font-extrabold">Get an Enquiry</h3>
          <p className="relative z-10 text-sm leading-relaxed text-sky-100">{site.tagline}</p>
          <ul className="relative z-10 grid gap-2.5 text-sm">
            {['Quick response from our experts', 'Installation & maintenance support', 'Quality tested before dispatch'].map((t) => (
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

          {status === 'done' && result ? (
            <div className="grid justify-items-center gap-4 px-7 py-16 text-center">
              {result.ok ? <CheckCircle2 className="text-teal" size={36} /> : <Info className="text-brand" size={36} />}
              <p className="max-w-sm text-ink/90">{result.message}</p>
              <button type="button" onClick={onClose} className="rounded-xl bg-gradient-to-r from-[#0069ad] to-[#2fa6e0] px-8 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25">Close</button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid grid-cols-1 gap-4 p-5 pt-12 sm:grid-cols-12 sm:gap-x-4 sm:gap-y-[18px] sm:px-7 sm:pb-7">
              <L label="Company Name" className="sm:col-span-6"><input name="company" required maxLength={100} pattern="[\p{L}]+( [\p{L}]+)*" title="Company name can contain letters and spaces only" placeholder="Company Name" autoComplete="organization" onChange={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^\p{L} ]/gu, '').replace(/^ +/, '').replace(/ {2,}/g, ' '); }} className={inputCls} /></L>
              <L label="Contact Name" className="sm:col-span-6"><input name="name" required maxLength={60} pattern="[\p{L}]+( [\p{L}]+)*" title="Contact name can contain letters and spaces only" placeholder="Contact Name" autoComplete="name" onChange={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^\p{L} ]/gu, '').replace(/^ +/, '').replace(/ {2,}/g, ' '); }} className={inputCls} /></L>
              <L label="Email" className="sm:col-span-4"><input name="email" type="email" required pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}" title="Enter a valid email address, e.g. name@company.com" placeholder="Email" autoComplete="email" className={inputCls} /></L>
              <L label="Contact No" className="sm:col-span-4"><input name="phone" type="tel" inputMode="numeric" required maxLength={10} pattern="[0-9]{10}" title="Enter a valid 10-digit contact number" placeholder="Contact no" autoComplete="tel" onChange={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '').slice(0, 10); }} className={inputCls} /></L>
              <L label="Quantity" className="sm:col-span-4">
                <select name="qty" required defaultValue="" className={selectCls}>
                  <option value="" disabled>-Select Quantity-</option>
                  {qtyOpts.map((q) => <option key={q.id} value={q.id}>{q.displayText}</option>)}
                </select>
              </L>
              <L label="Equipment Type" className="sm:col-span-6">
                <select key={typeOpts.length} name="type" required defaultValue={typeOpts.find((t) => t.displayText.toLowerCase() === defaultName)?.id ?? ''} className={selectCls}>
                  <option value="" disabled>--Select Equipment Type--</option>
                  {typeOpts.map((t) => <option key={t.id} value={t.id}>{t.displayText}</option>)}
                </select>
              </L>
              <L label="How Soon You Will Buy" className="sm:col-span-6">
                <select name="when" required defaultValue="" className={selectCls}>
                  <option value="" disabled>-How soon you will buy-</option>
                  {whenOpts.map((q) => <option key={q.id} value={q.id}>{q.displayText}</option>)}
                </select>
              </L>
              <L label="Specifications" className="sm:col-span-12"><textarea name="specs" rows={3} required placeholder="Add your specifications" className={`${inputCls} min-h-24 resize-y`} /></L>

              <div className="flex items-center gap-3 sm:col-span-6">
                <canvas ref={canvas} width={170} height={52} aria-label="CAPTCHA code" className="max-w-full rounded-lg border border-sky-200" />
                <button type="button" onClick={refresh} aria-label="Refresh CAPTCHA" className="grid h-10 w-10 place-items-center rounded-full text-brand transition hover:rotate-180 hover:bg-sky-50">
                  <RefreshCw size={20} />
                </button>
              </div>
              <L label="Captcha" className="sm:col-span-6">
                <input name="captcha" required autoComplete="off" placeholder="Please Enter captcha" className={inputCls} />
                {err && <em role="alert" className="text-[13px] font-medium not-italic text-red-600">{err}</em>}
              </L>

              <div className="flex justify-center sm:col-span-12">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0069ad] to-[#2fa6e0] px-9 py-3 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:from-navy hover:to-[#0069ad] disabled:opacity-60 sm:w-auto sm:min-w-[150px]"
                >
                  {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
                  {status === 'loading' ? 'Sending…' : 'Submit'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function QuoteLink({ product = '', className, children }: { product?: string; className?: string; children: ReactNode }) {
  const { open } = useEnquiry();
  return (
    <button type="button" onClick={() => open(product)} className={className}>
      {children}
    </button>
  );
}
