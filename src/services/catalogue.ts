// Admin product catalogue: api/ProductCatalogue/{GetCatalogueList,GetCatalogueById,SaveCatalogue,DeleteCatalogue,DownloadCatalogue}.
import { UnauthorizedError, getToken, logout } from './leads';

const base = ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:5080').replace(/\/+$/, '');

export interface Catalogue {
  productCatalog_Id: number;
  title: string;
  description: string | null;
  pdfFile: string | null;
  pdfFileName: string | null;
  created_Date: string | null;
}

async function request(path: string, init: RequestInit = {}): Promise<Response> {
  const token = getToken();
  if (!token) throw new UnauthorizedError('Please log in.');
  const res = await fetch(`${base}/api/ProductCatalogue/${path}`, {
    ...init,
    headers: { ...(init.headers as Record<string, string>), Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    logout();
    throw new UnauthorizedError('Your session has expired. Please log in again.');
  }
  return res;
}

async function json<T>(res: Response): Promise<T & { success?: boolean; message?: string }> {
  let data = {} as T & { success?: boolean; message?: string };
  try {
    data = await res.json();
  } catch {
    /* non-JSON body */
  }
  if (!res.ok || data.success === false) throw new Error(data.message || 'Request failed. Please try again.');
  return data;
}

export async function listCatalogues(): Promise<Catalogue[]> {
  const data = await json<{ catalogueList?: Catalogue[] }>(await request('GetCatalogueList'));
  return data.catalogueList ?? [];
}

export async function getCatalogue(id: number): Promise<Catalogue | null> {
  const data = await json<{ catalogueList?: Catalogue[] }>(await request(`GetCatalogueById?productCatalogId=${id}`));
  return data.catalogueList?.[0] ?? null;
}

export async function saveCatalogue(input: { id: number; title: string; description: string; pdf: File | null }): Promise<string> {
  const fd = new FormData();
  fd.append('ProductCatalogId', String(input.id));
  fd.append('Title', input.title);
  fd.append('Description', input.description);
  if (input.pdf) fd.append('Pdf', input.pdf);
  const data = await json<object>(await request('SaveCatalogue', { method: 'POST', body: fd }));
  return data.message || 'Saved.';
}

export async function deleteCatalogue(id: number): Promise<string> {
  const data = await json<object>(
    await request('DeleteCatalogue', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productCatalogId: id }),
    }),
  );
  return data.message || 'Deleted.';
}

// Catalogue PDFs are served as <host>/<stored path> (e.g. <host>/Product_Doc/<file>). Host, first match wins:
//   1. VITE_CATALOGUE_FILE_URL, if set
//   2. UAT API (http://103.118.17.144:8202) or local dev: the API itself serves /Product_Doc/<file>
//   3. Live: https://imset.co.in
const UAT_API = 'http://103.118.17.144:8202';
const fileBase = (
  (import.meta.env.VITE_CATALOGUE_FILE_URL as string | undefined) ??
  (base === UAT_API ? 'http://103.118.17.144:8201' : import.meta.env.DEV ? base : 'https://imset.co.in')
).replace(/\/+$/, '');

export const downloadUrl = (file: string) => {
  const clean = file.replace(/\\/g, '/').replace(/^~?\/+/, '');
  const path = clean.includes('/') ? clean : `ProductCatalogues/${clean}`;
  // On UAT, new uploads (Product_Doc/…) are served by the :8201 site; older ones (ProductCatalogues/…) by the API.
  const host = base === UAT_API && !path.startsWith('Product_Doc/') ? UAT_API : fileBase;
  return `${host}/${path.split('/').map(encodeURIComponent).join('/')}`;
};

/** Public list (no login needed) for the website's Product Catalogue page. */
export async function listPublicCatalogues(): Promise<Catalogue[]> {
  const res = await fetch(`${base}/api/ProductCatalogue/GetCatalogueList`);
  const data = await json<{ catalogueList?: Catalogue[] }>(res);
  return data.catalogueList ?? [];
}

export interface CatalogueDownloadRow {
  downloadId: number;
  name: string;
  companyinstituteName: string;
  emailid: string;
  mobilenumber: string;
  city: string;
  inserteddate: string | null;
}

// The stored procedures only accept these values: `source` on insert ('imset.co.in' | 'bioxia.co.in') and
// `type` on the list ('get_imset' | 'get_bioxia'). This site is IMSET.
const DOWNLOAD_SOURCE = 'imset.co.in';
const DOWNLOAD_LIST_TYPE = 'get_imset';

/** Admin: paged list of people who downloaded a catalogue (api/ProductCatalogue/ProductCatalogdownloadget). */
export async function getCatalogueDownloads(pageNumber: number, pageSize: number, type: string = DOWNLOAD_LIST_TYPE): Promise<{ rows: CatalogueDownloadRow[]; total: number }> {
  const res = await request('ProductCatalogdownloadget', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pageNumber, pageSize, type }),
  });
  if (res.status === 404) return { rows: [], total: 0 }; // API answers 404 when the list is empty
  const data = await json<{ productCatalogdownloadlist?: CatalogueDownloadRow[]; totalRecords?: number }>(res);
  const rows = data.productCatalogdownloadlist ?? [];
  return { rows, total: data.totalRecords ?? rows.length };
}

export interface CatalogueDownloadForm {
  name: string;
  companyinstituteName: string;
  emailid: string;
  mobilenumber: string;
  city: string;
}

/** Public: records who is downloading the catalogue (api/ProductCatalogue/ProductCataloguedownload). */
export async function submitCatalogueDownload(form: CatalogueDownloadForm): Promise<string> {
  const res = await fetch(`${base}/api/ProductCatalogue/ProductCataloguedownload`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...form, insertedby: 0, source: DOWNLOAD_SOURCE }),
  });
  const data = await json<object>(res);
  return data.message || 'Submitted successfully.';
}

/** Public: downloads the PDF through api/ProductCatalogue/DownloadCatalogue. */
export async function downloadCatalogueFile(file: string, saveAs: string): Promise<void> {
  const fileName = file.replace(/\\/g, '/').split('/').pop() || file;
  const res = await fetch(`${base}/api/ProductCatalogue/DownloadCatalogue?fileName=${encodeURIComponent(fileName)}`);
  if (!res.ok) throw new Error('Could not download the catalogue.');
  const href = URL.createObjectURL(await res.blob());
  const a = document.createElement('a');
  a.href = href;
  a.download = saveAs || fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(href);
}

/**
 * Resolves the PDF for a catalogue through GetCatalogueById. That endpoint needs a login token, so for
 * visitors who are not logged in (or if the call fails) the file from the list row is used instead.
 */
export async function resolvePdf(c: Catalogue): Promise<{ url: string; name: string; file: string } | null> {
  let rec: Catalogue | null = c;
  if (getToken()) {
    try {
      rec = (await getCatalogue(c.productCatalog_Id)) ?? c;
    } catch {
      rec = c;
    }
  }
  const file = rec.pdfFile || rec.pdfFileName || c.pdfFile || c.pdfFileName || '';
  return file ? { url: downloadUrl(file), file, name: rec.pdfFileName || c.pdfFileName || 'catalogue.pdf' } : null;
}
