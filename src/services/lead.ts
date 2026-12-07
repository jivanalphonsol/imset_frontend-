// Client for the IMSET API (C:\Imset API): api/Lead/SubmitContactLead.
const base = ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:5080').replace(/\/+$/, '');

export interface ContactLeadInput {
  firstName: string;
  lastName: string;
  email: string;
  mobileNo: string;
  message: string;
}

export interface LeadResult {
  ok: boolean;
  message: string;
}

export async function submitContactLead(input: ContactLeadInput): Promise<LeadResult> {
  try {
    const res = await fetch(`${base}/api/Lead/SubmitContactLead`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    let data: { success?: boolean; message?: string } = {};
    try {
      data = await res.json();
    } catch {
      /* non-JSON body */
    }
    if (res.ok && data.success) {
      return { ok: true, message: 'We have registered your request. We will get back to you as soon as possible.' };
    }
    return { ok: false, message: data.message || 'We could not send your message. Please try again later.' };
  } catch {
    return { ok: false, message: 'Could not reach the server. Please try again or contact us directly.' };
  }
}

export interface QuotationLeadInput {
  companyName: string;
  contactName: string;
  email: string;
  mobileNo: string;
  equipmentId: string;
  buyTypeId: string;
  quantityId: string;
  message: string;
}

export async function submitQuotationLead(input: QuotationLeadInput): Promise<LeadResult> {
  try {
    const res = await fetch(`${base}/api/Lead/SubmitQuotationLead`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    let data: { success?: boolean; message?: string } = {};
    try {
      data = await res.json();
    } catch {
      /* non-JSON body */
    }
    if (res.ok && data.success) {
      return { ok: true, message: 'Thank you! Your enquiry has been received — our team will contact you shortly.' };
    }
    return { ok: false, message: data.message || 'We could not send your enquiry. Please try again later.' };
  } catch {
    return { ok: false, message: 'Could not reach the server. Please try again or contact us directly.' };
  }
}
