import type { QuoteFormValues } from '../types';

export interface SubmitResult {
  ok: boolean;
  /** True when no backend is configured; nothing was delivered. */
  demo: boolean;
  message: string;
}

// Set VITE_ENQUIRY_ENDPOINT to a real API/CRM/email endpoint to enable delivery.
const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;

export async function submitEnquiry(values: QuoteFormValues): Promise<SubmitResult> {
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 700));
    return {
      ok: true,
      demo: true,
      message:
        'Demo mode: no enquiry backend is configured, so this message was NOT sent. Please email or call IMSET directly.',
    };
  }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { ok: true, demo: false, message: 'Thank you. Your enquiry has been sent to the IMSET team.' };
  } catch {
    return { ok: false, demo: false, message: 'We could not send your enquiry. Please try again or contact us directly.' };
  }
}
