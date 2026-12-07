import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { Container } from '../components/ui';
import { UnauthorizedError, getToken } from '../services/leads';
import { deleteCatalogue, getCatalogue, listCatalogues, resolvePdf, saveCatalogue, type Catalogue } from '../services/catalogue';

const inputCls =
  'w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15 outline-none transition';
const btnCls =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0069ad] to-[#2fa6e0] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60';

export function AddCatalogue() {
  const [params] = useSearchParams();
  const id = Number(params.get('id')) || 0;
  useSeo(id ? 'Edit Product Catalogue' : 'Add Product Catalogue', 'Manage IMSET product catalogues.');
  const navigate = useNavigate();
  const authed = !!getToken();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [existing, setExisting] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!authed || !id) return;
    getCatalogue(id)
      .then((c) => {
        if (!c) return;
        setTitle(c.title ?? '');
        setDescription(c.description ?? '');
        setExisting(c.pdfFileName ?? '');
      })
      .catch((e) => (e instanceof UnauthorizedError ? navigate('/login', { replace: true }) : setMsg({ ok: false, text: e.message })));
  }, [authed, id, navigate]);

  if (!authed) return <Navigate to="/login" replace />;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const pdf = (form.elements.namedItem('pdf') as HTMLInputElement).files?.[0] ?? null;
    if (pdf && !/\.pdf$/i.test(pdf.name)) return setMsg({ ok: false, text: 'Only PDF files are allowed.' });
    if (pdf && pdf.size > 10 * 1024 * 1024) return setMsg({ ok: false, text: 'File size must be 10 MB or less.' });
    if (!id && !pdf) return setMsg({ ok: false, text: 'Please select a PDF file.' });
    setBusy(true);
    setMsg(null);
    try {
      const text = await saveCatalogue({ id, title: title.trim(), description: description.trim(), pdf });
      if (id) navigate('/view-catalogues');
      else {
        setMsg({ ok: true, text });
        setTitle('');
        setDescription('');
        form.reset();
      }
    } catch (err) {
      if (err instanceof UnauthorizedError) navigate('/login', { replace: true });
      else setMsg({ ok: false, text: err instanceof Error ? err.message : 'Could not save.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Container className="max-w-3xl py-10">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
        <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">{id ? 'Edit Product Catalogue' : 'Add Product Catalogue'}</h1>
        <div className="mb-5 mt-3 h-1 w-16 rounded bg-gradient-to-r from-brand to-transparent" />
        <form onSubmit={submit} className="grid gap-4">
          <div>
            <label htmlFor="pc-title" className="mb-1 block text-sm font-bold text-navy">Title <span aria-hidden className="text-red-600">*</span></label>
            <input id="pc-title" required maxLength={150} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter Title" className={inputCls} />
          </div>
          <div>
            <label htmlFor="pc-desc" className="mb-1 block text-sm font-bold text-navy">Description</label>
            <textarea id="pc-desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter Description" className={`${inputCls} resize-y`} />
          </div>
          <div>
            <label htmlFor="pc-pdf" className="mb-1 block text-sm font-bold text-navy">PDF File {!id && <span aria-hidden className="text-red-600">*</span>}</label>
            <input id="pc-pdf" name="pdf" type="file" accept="application/pdf,.pdf" className={inputCls} />
            {existing && <p className="mt-1 text-xs text-ink/70">Current file: {existing} (choose a new PDF to replace it)</p>}
          </div>
          {msg && <p role={msg.ok ? 'status' : 'alert'} className={`text-sm font-semibold ${msg.ok ? 'text-teal' : 'text-red-600'}`}>{msg.text}</p>}
          <div className="flex gap-3">
            <button type="submit" disabled={busy} className={btnCls}>
              {busy && <Loader2 size={15} className="animate-spin" />} {id ? 'Update' : 'Save'}
            </button>
            {id ? <Link to="/view-catalogues" className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-navy hover:bg-mist">Cancel</Link> : null}
          </div>
        </form>
      </section>
    </Container>
  );
}

export function ViewCatalogues() {
  useSeo('View Product Catalogue', 'Manage IMSET product catalogues.');
  const navigate = useNavigate();
  const authed = !!getToken();
  const [rows, setRows] = useState<Catalogue[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  const fail = (e: unknown) => (e instanceof UnauthorizedError ? navigate('/login', { replace: true }) : setErr(e instanceof Error ? e.message : 'Request failed.'));

  useEffect(() => {
    if (!authed) return;
    listCatalogues()
      .then(setRows)
      .catch(fail)
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed]);

  if (!authed) return <Navigate to="/login" replace />;

  async function viewPdf(c: Catalogue) {
    // Opens the PDF resolved through GetCatalogueById.
    const pdf = await resolvePdf(c);
    if (pdf) window.open(pdf.url, '_blank', 'noopener');
  }

  async function remove(c: Catalogue) {
    if (!window.confirm(`Delete "${c.title}"? This cannot be undone.`)) return;
    try {
      await deleteCatalogue(c.productCatalog_Id);
      setRows((r) => r.filter((x) => x.productCatalog_Id !== c.productCatalog_Id));
    } catch (e) {
      fail(e);
    }
  }

  return (
    <Container className="max-w-6xl py-12">
      <section className="min-h-[32rem] rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-extrabold text-navy sm:text-2xl">Product Catalogue</h1>
          <Link to="/add-catalogue" className={btnCls}>Add Product Catalogue</Link>
        </div>
        <div className="min-h-[22rem] overflow-hidden rounded-lg border border-slate-200">
          <table className="w-full table-fixed border-collapse text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                {[['Title', 'w-[20%]'], ['Description', 'w-[30%]'], ['PDF', 'w-[18%]'], ['Created', 'w-[12%]'], ['Action', 'w-[20%]']].map(([h, w]) => <th key={h} className={`${w} px-4 py-3.5 font-bold`}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const file = c.pdfFile || c.pdfFileName || '';
                return (
                  <tr key={c.productCatalog_Id} className="border-t border-slate-200 odd:bg-white even:bg-mist/60">
                    <td className="break-words px-4 py-4 align-middle font-semibold text-navy">{c.title}</td>
                    <td className="break-words px-4 py-4 align-middle text-ink/90">{c.description}</td>
                    <td className="overflow-hidden break-all px-4 py-4 align-middle">
                      {file ? (
                        <button type="button" onClick={() => viewPdf(c)} className="block w-full min-w-0 whitespace-normal break-all text-left font-bold text-brand hover:underline">{c.pdfFileName || 'View PDF'}</button>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-4 align-middle">{c.created_Date ? new Date(c.created_Date).toLocaleDateString() : ''}</td>
                    <td className="px-4 py-4 align-middle">
                      <div className="flex flex-wrap gap-2">
                        <Link to={`/add-catalogue?id=${c.productCatalog_Id}`} className="inline-flex items-center justify-center rounded-md bg-brand px-3.5 py-1.5 text-xs font-bold text-white hover:bg-navy">Edit</Link>
                        <button type="button" onClick={() => remove(c)} className="inline-flex items-center justify-center rounded-md bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700">Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {(loading || err || !rows.length) && (
            <p role={err ? 'alert' : 'status'} className={`px-4 py-6 text-center text-sm ${err ? 'font-semibold text-red-600' : 'text-ink/70'}`}>
              {loading ? 'Loading…' : err || 'No records found.'}
            </p>
          )}
        </div>
      </section>
    </Container>
  );
}
