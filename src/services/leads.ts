// Admin lead listing/export: api/Lead/{GetContactLeads,GetQuotationLeads,ExportContactLeads,ExportQuotationLeads}.
const base = ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:5080').replace(/\/+$/, '');

export type LeadRow = Record<string, unknown>;

export interface LeadPage {
  rows: LeadRow[];
  totalCount: number;
  totalPages: number;
}

export class UnauthorizedError extends Error {}

export const getToken = () => {
  try {
    return sessionStorage.getItem('imset_token');
  } catch {
    return null;
  }
};

export const getUserName = () => {
  try {
    return sessionStorage.getItem('imset_user') ?? '';
  } catch {
    return '';
  }
};

export function logout() {
  try {
    sessionStorage.removeItem('imset_token');
    sessionStorage.removeItem('imset_user');
  } catch {
    /* storage unavailable */
  }
}

async function call(path: string): Promise<Response> {
  const token = getToken();
  if (!token) throw new UnauthorizedError('Please log in.');
  const res = await fetch(`${base}/api/Lead/${path}`, { headers: { Authorization: `Bearer ${token}` } });
  if (res.status === 401) {
    logout();
    throw new UnauthorizedError('Your session has expired. Please log in again.');
  }
  return res;
}

async function readPage(res: Response): Promise<LeadPage> {
  let data: { success?: boolean; message?: string; leadList?: LeadRow[]; totalCount?: number; totalPages?: number } = {};
  try {
    data = await res.json();
  } catch {
    /* non-JSON body */
  }
  if (!res.ok || data.success === false) throw new Error(data.message || 'Could not load leads.');
  const rows = data.leadList ?? [];
  return { rows, totalCount: data.totalCount ?? rows.length, totalPages: data.totalPages ?? 1 };
}

export async function getContactLeads(): Promise<LeadPage> {
  return readPage(await call('GetContactLeads'));
}

export async function getQuotationLeads(pageNumber: number, pageSize: number): Promise<LeadPage> {
  return readPage(await call(`GetQuotationLeads?PageNumber=${pageNumber}&PageSize=${pageSize}`));
}

export async function downloadLeads(kind: 'contact' | 'quotation', fileName: string): Promise<void> {
  const res = await call(kind === 'contact' ? 'ExportContactLeads' : 'ExportQuotationLeads');
  if (!res.ok) throw new Error('Could not export leads.');
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
