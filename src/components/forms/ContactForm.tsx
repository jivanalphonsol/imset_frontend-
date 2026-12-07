import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Loader2, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { submitContactLead, type LeadResult } from '../../services/lead';

interface Values {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  message: string;
  captcha: string;
}
type Errors = Partial<Record<keyof Values, string>>;

/** Keep letters only (no digits, spaces or symbols). */
const lettersOnly = (s: string) => s.replace(/[^\p{L}]/gu, '');

const empty: Values = { firstName: '', lastName: '', mobile: '', email: '', message: '', captcha: '' };

const inputCls =
  'w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15 outline-none transition';

// Easily-confused characters (0/O, 1/I) are left out.
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function makeCode(len = 6) {
  const buf = new Uint32Array(len);
  crypto.getRandomValues(buf);
  return Array.from(buf, (n) => CHARS[n % CHARS.length]).join('');
}

function drawCaptcha(canvas: HTMLCanvasElement, code: string) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#e3f2fb');
  grad.addColorStop(1, '#cfe8f7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.fillStyle = `rgba(26,147,209,${0.1 + Math.random() * 0.15})`;
    ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.font = '800 30px Inter, Arial, sans-serif';
  ctx.textBaseline = 'middle';
  const step = (w - 24) / code.length;
  [...code].forEach((c, i) => {
    ctx.save();
    ctx.translate(14 + i * step, h / 2 + (Math.random() * 8 - 4));
    ctx.rotate((Math.random() - 0.5) * 0.45);
    ctx.fillStyle = '#0a3a5c';
    ctx.fillText(c, 0, 0);
    ctx.restore();
  });
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(10,58,92,0.45)';
    ctx.lineWidth = 1.4;
    ctx.moveTo(0, Math.random() * h);
    ctx.bezierCurveTo(w * 0.3, Math.random() * h, w * 0.6, Math.random() * h, w, Math.random() * h);
    ctx.stroke();
  }
}

function validate(v: Values, code: string): Errors {
  const e: Errors = {};
  if (!v.firstName.trim()) e.firstName = 'Enter your first name.';
  else if (!/^\p{L}+$/u.test(v.firstName.trim())) e.firstName = 'First name can contain letters only.';
  if (!v.lastName.trim()) e.lastName = 'Enter your last name.';
  else if (!/^\p{L}+$/u.test(v.lastName.trim())) e.lastName = 'Last name can contain letters only.';
  if (!v.mobile.trim()) e.mobile = 'Enter your mobile number.';
  else if (!/^\d{10}$/.test(v.mobile)) e.mobile = 'Enter a valid 10-digit mobile number.';
  if (!v.email.trim()) e.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!v.message.trim()) e.message = 'Enter your message.';
  if (!v.captcha.trim()) e.captcha = 'Enter the CAPTCHA.';
  else if (v.captcha.trim().toUpperCase() !== code) e.captcha = 'CAPTCHA does not match. Try again.';
  return e;
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-bold text-navy">
        {label} <span aria-hidden className="text-red-600">*</span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'failed'>('idle');
  const [result, setResult] = useState<LeadResult | null>(null);
  const [code, setCode] = useState(() => makeCode());
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) drawCaptcha(canvasRef.current, code);
  }, [code, status]);

  const refresh = useCallback(() => {
    setCode(makeCode());
    setValues((p) => ({ ...p, captcha: '' }));
  }, []);

  function set<K extends keyof Values>(key: K, value: string) {
    setValues((p) => ({ ...p, [key]: value }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot) return;
    const found = validate(values, code);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      const el = document.getElementById(`c-${first}`) as HTMLInputElement | null;
      el?.focus();
      if (first === 'email' && el) {
        // Native browser pop-up bubble for the email format error.
        el.setCustomValidity(found.email ?? '');
        el.reportValidity();
        el.setCustomValidity('');
      }
      if (found.captcha) refresh();
      return;
    }
    setStatus('loading');
    const res = await submitContactLead({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      mobileNo: values.mobile.trim(),
      message: values.message.trim(),
    });
    setResult(res);
    setStatus(res.ok ? 'done' : 'failed');
    if (res.ok) setValues(empty);
    refresh();
  }

  if (status === 'done' && result) {
    return (
      <div role="status" className="rounded-xl border border-teal/40 bg-teal/5 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 shrink-0 text-teal" />
          <div>
            <p className="font-bold text-navy">Message sent</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/85">{result.message}</p>
            <button type="button" onClick={() => setStatus('idle')} className="mt-4 text-sm font-bold text-brand hover:underline">
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  const aria = (k: keyof Values) => ({
    'aria-invalid': errors[k] ? (true as const) : undefined,
    'aria-describedby': errors[k] ? `c-${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
      <div className="hidden" aria-hidden>
        <label>
          Leave empty
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <Field id="c-firstName" label="First Name" error={errors.firstName}>
        <input id="c-firstName" className={inputCls} placeholder="Enter First Name" autoComplete="given-name" value={values.firstName} onChange={(e) => set('firstName', lettersOnly(e.target.value))} {...aria('firstName')} />
      </Field>
      <Field id="c-lastName" label="Last Name" error={errors.lastName}>
        <input id="c-lastName" className={inputCls} placeholder="Enter Last Name" autoComplete="family-name" value={values.lastName} onChange={(e) => set('lastName', lettersOnly(e.target.value))} {...aria('lastName')} />
      </Field>
      <Field id="c-mobile" label="Mobile Number" error={errors.mobile}>
        <input id="c-mobile" type="tel" className={inputCls} placeholder="Enter Mobile Number" autoComplete="tel" inputMode="numeric" maxLength={10} value={values.mobile} onChange={(e) => set('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} {...aria('mobile')} />
      </Field>
      <Field id="c-email" label="Email Address" error={errors.email}>
        <input id="c-email" type="email" className={inputCls} placeholder="Enter Email Address" autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} {...aria('email')} />
      </Field>
      <Field id="c-message" label="Message" error={errors.message}>
        <textarea id="c-message" rows={3} className={`${inputCls} h-[calc(100%-2rem)] min-h-24 resize-y`} placeholder="Enter your Message" value={values.message} onChange={(e) => set('message', e.target.value)} {...aria('message')} />
      </Field>
      <Field id="c-captcha" label="Enter CAPTCHA" error={errors.captcha}>
        <div className="flex items-center gap-3">
          <canvas ref={canvasRef} width={194} height={48} role="img" aria-label="CAPTCHA image" className="h-[48px] w-[194px] rounded-lg border border-slate-200" />
          <button type="button" onClick={refresh} className="inline-flex items-center gap-1.5 rounded-lg border border-brand/20 bg-mist px-4 py-2.5 text-sm font-semibold text-brand hover:bg-brand/10">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
        <input id="c-captcha" className={`${inputCls} mt-2`} placeholder="Enter CAPTCHA" autoComplete="off" value={values.captcha} onChange={(e) => set('captcha', e.target.value)} {...aria('captcha')} />
      </Field>

      {status === 'failed' && result && (
        <p role="alert" className="flex items-center gap-2 text-sm font-semibold text-red-600 sm:col-span-2">
          <AlertCircle size={16} /> {result.message}
        </p>
      )}

      <div className="flex justify-center sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-dark to-teal px-10 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:brightness-110 disabled:opacity-60"
        >
          {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
          {status === 'loading' ? 'Sending…' : 'Submit Message'}
        </button>
      </div>
    </form>
  );
}
