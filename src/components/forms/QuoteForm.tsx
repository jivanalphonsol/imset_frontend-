import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { products } from '../../data/products';
import { services } from '../../data/content';
import { submitEnquiry, type SubmitResult } from '../../services/enquiry';
import type { QuoteFormValues } from '../../types';

type Errors = Partial<Record<keyof QuoteFormValues, string>>;

export function validate(v: QuoteFormValues, withService: boolean): Errors {
  const e: Errors = {};
  if (!v.organisation.trim()) e.organisation = 'Enter your company or organisation name.';
  if (!v.contactPerson.trim()) e.contactPerson = 'Enter the contact person’s name.';
  if (!v.email.trim()) e.email = 'Enter your business email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  const digits = v.mobile.replace(/[\s()-]/g, '').replace(/^\+/, '');
  if (!v.mobile.trim()) e.mobile = 'Enter your mobile number.';
  else if (/india/i.test(v.country) || !v.country.trim()) {
    const local = digits.replace(/^91(?=\d{10}$)/, '');
    if (!/^[6-9]\d{9}$/.test(local)) e.mobile = 'Enter a valid 10-digit Indian mobile number.';
  } else if (!/^\d{7,15}$/.test(digits)) e.mobile = 'Enter a valid mobile number (7–15 digits).';
  if (!v.country.trim()) e.country = 'Enter your country.';
  if (!v.city.trim()) e.city = 'Enter your city.';
  if (!withService && !v.product) e.product = 'Select a product of interest.';
  if (withService && !v.service) e.service = 'Select the service you need.';
  if (!v.requirements.trim()) e.requirements = 'Briefly describe your application or requirements.';
  if (!v.consent) e.consent = 'Please accept the Privacy Policy to continue.';
  return e;
}

const inputCls =
  'w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brand';

function Field({ id, label, error, required, children }: { id: string; label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-navy">
        {label} {required && <span aria-hidden className="text-red-600">*</span>}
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

export function QuoteForm({ defaultProduct = '', withService = false }: { defaultProduct?: string; withService?: boolean }) {
  const [values, setValues] = useState<QuoteFormValues>({
    organisation: '',
    contactPerson: '',
    email: '',
    mobile: '',
    country: 'India',
    city: '',
    product: defaultProduct,
    service: '',
    requirements: '',
    contactMethod: 'Email',
    consent: false,
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'failed'>('idle');
  const [result, setResult] = useState<SubmitResult | null>(null);

  function set<K extends keyof QuoteFormValues>(key: K, value: QuoteFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot) return; // bots fill hidden fields
    const found = validate(values, withService);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus('loading');
    const res = await submitEnquiry(values);
    setResult(res);
    setStatus(res.ok ? 'done' : 'failed');
  }

  if (status === 'done' && result) {
    return (
      <div role="status" className="rounded-lg border border-teal/40 bg-teal/5 p-6">
        <div className="flex items-start gap-3">
          {result.demo ? <Info className="mt-0.5 shrink-0 text-brand" /> : <CheckCircle2 className="mt-0.5 shrink-0 text-teal" />}
          <div>
            <p className="font-bold text-navy">{result.demo ? 'Demo form — not sent' : 'Enquiry sent'}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/85">{result.message}</p>
            <button type="button" onClick={() => setStatus('idle')} className="mt-4 text-sm font-bold text-brand hover:underline">
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const ariaFor = (k: keyof QuoteFormValues) => ({
    'aria-invalid': errors[k] ? (true as const) : undefined,
    'aria-describedby': errors[k] ? `f-${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Honeypot spam trap — hidden from people and assistive tech */}
      <div className="hidden" aria-hidden>
        <label>
          Leave empty
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <Field id="f-organisation" label="Company / Organisation" required error={errors.organisation}>
        <input id="f-organisation" className={inputCls} value={values.organisation} onChange={(e) => set('organisation', e.target.value)} autoComplete="organization" {...ariaFor('organisation')} />
      </Field>
      <Field id="f-contactPerson" label="Contact Person" required error={errors.contactPerson}>
        <input id="f-contactPerson" className={inputCls} value={values.contactPerson} onChange={(e) => set('contactPerson', e.target.value)} autoComplete="name" {...ariaFor('contactPerson')} />
      </Field>
      <Field id="f-email" label="Business Email" required error={errors.email}>
        <input id="f-email" type="email" className={inputCls} value={values.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" {...ariaFor('email')} />
      </Field>
      <Field id="f-mobile" label="Mobile Number" required error={errors.mobile}>
        <input id="f-mobile" type="tel" className={inputCls} value={values.mobile} onChange={(e) => set('mobile', e.target.value)} autoComplete="tel" {...ariaFor('mobile')} />
      </Field>
      <Field id="f-country" label="Country" required error={errors.country}>
        <input id="f-country" className={inputCls} value={values.country} onChange={(e) => set('country', e.target.value)} autoComplete="country-name" {...ariaFor('country')} />
      </Field>
      <Field id="f-city" label="City" required error={errors.city}>
        <input id="f-city" className={inputCls} value={values.city} onChange={(e) => set('city', e.target.value)} autoComplete="address-level2" {...ariaFor('city')} />
      </Field>

      {withService ? (
        <Field id="f-service" label="Service Requirement" required error={errors.service}>
          <select id="f-service" className={inputCls} value={values.service} onChange={(e) => set('service', e.target.value)} {...ariaFor('service')}>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>{s.title}</option>
            ))}
          </select>
        </Field>
      ) : (
        <Field id="f-product" label="Product of Interest" required error={errors.product}>
          <select id="f-product" className={inputCls} value={values.product} onChange={(e) => set('product', e.target.value)} {...ariaFor('product')}>
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>{p.name}</option>
            ))}
          </select>
        </Field>
      )}
      <Field id="f-contactMethod" label="Preferred Contact Method">
        <select id="f-contactMethod" className={inputCls} value={values.contactMethod} onChange={(e) => set('contactMethod', e.target.value)}>
          <option>Email</option>
          <option>Phone call</option>
          <option>WhatsApp</option>
        </select>
      </Field>

      <div className="sm:col-span-2">
        <Field id="f-requirements" label="Application / Requirements" required error={errors.requirements}>
          <textarea id="f-requirements" rows={4} className={inputCls} value={values.requirements} onChange={(e) => set('requirements', e.target.value)} {...ariaFor('requirements')} />
        </Field>
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-2 text-sm">
          <input id="f-consent" type="checkbox" className="mt-1" checked={values.consent} onChange={(e) => set('consent', e.target.checked)} {...ariaFor('consent')} />
          <span>
            I agree to the <Link to="/privacy-policy" className="font-semibold text-brand underline">Privacy Policy</Link> and consent to being contacted about my enquiry.
          </span>
        </label>
        {errors.consent && <p id="f-consent-error" role="alert" className="mt-1 text-xs font-semibold text-red-600">{errors.consent}</p>}
      </div>

      {status === 'failed' && result && (
        <p role="alert" className="flex items-center gap-2 text-sm font-semibold text-red-600 sm:col-span-2">
          <AlertCircle size={16} /> {result.message}
        </p>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
        >
          {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
          {status === 'loading' ? 'Sending…' : 'Submit Enquiry'}
        </button>
      </div>
    </form>
  );
}
