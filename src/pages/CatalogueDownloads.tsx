import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { Container } from '../components/ui';
import { UnauthorizedError, getToken } from '../services/leads';
import { getCatalogueDownloads, type CatalogueDownloadRow } from '../services/catalogue';

const PAGE_SIZE = 10;

export default function CatalogueDownloads() {
  useSeo('Product Catalogue Downloads', 'People who downloaded IMSET product catalogues.');
  const navigate = useNavigate();
  const authed = !!getToken();
  const [rows, setRows] = useState<CatalogueDownloadRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!authed) return;
    let alive = true;
    setLoading(true);
    getCatalogueDownloads(page, PAGE_SIZE)
      .then((r) => {
        if (!alive) return;
        setRows(r.rows);
        setTotal(r.total);
        setErr('');
      })
      .catch((e) => {
        if (!alive) return;
        if (e instanceof UnauthorizedError) navigate('/login', { replace: true });
        else setErr(e instanceof Error ? e.message : 'Request failed.');
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [authed, page, navigate]);

  if (!authed) return <Navigate to="/login" replace />;

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = Math.max(1, Math.min(page - 4, pages - 9));
  const nums = Array.from({ length: Math.min(10, pages) }, (_, i) => start + i);
  const cols = ['Sr. No.', 'Name', 'Company / Institute', 'Email ID', 'Mobile Number', 'City', 'Downloaded On'];

  return (
    <Container className="max-w-6xl py-12">
      <section className="min-h-[32rem] rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8">
        <h1 className="mb-5 text-xl font-extrabold text-navy sm:text-2xl">Product Catalogue Download List</h1>
        <div className="min-h-[22rem] overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>{cols.map((h) => <th key={h} className="whitespace-nowrap px-4 py-3.5 font-bold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.downloadId ?? i} className="border-t border-slate-200 odd:bg-white even:bg-mist/60">
                  <td className="px-4 py-3.5">{(page - 1) * PAGE_SIZE + i + 1}</td>
                  <td className="break-words px-4 py-3.5 font-semibold text-navy">{r.name}</td>
                  <td className="break-words px-4 py-3.5">{r.companyinstituteName}</td>
                  <td className="break-all px-4 py-3.5">{r.emailid}</td>
                  <td className="whitespace-nowrap px-4 py-3.5">{r.mobilenumber}</td>
                  <td className="break-words px-4 py-3.5">{r.city}</td>
                  <td className="whitespace-nowrap px-4 py-3.5">{r.inserteddate ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {(loading || err || !rows.length) && (
            <p role={err ? 'alert' : 'status'} className={`px-4 py-6 text-center text-sm ${err ? 'font-semibold text-red-600' : 'text-ink/70'}`}>
              {loading ? 'Loading…' : err || 'No records found.'}
            </p>
          )}
        </div>
        {pages > 1 && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5" role="navigation" aria-label="Pagination">
            <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="Previous page" className="grid h-9 w-9 place-items-center rounded-md bg-mist text-navy hover:bg-sky-100 disabled:opacity-40"><ChevronLeft size={16} /></button>
            {nums.map((n) => (
              <button key={n} type="button" onClick={() => setPage(n)} aria-current={n === page ? 'page' : undefined} className={`h-9 min-w-9 rounded-md px-2 text-sm font-bold ${n === page ? 'bg-brand text-white' : 'bg-mist text-navy hover:bg-sky-100'}`}>{n}</button>
            ))}
            <button type="button" disabled={page === pages} onClick={() => setPage(page + 1)} aria-label="Next page" className="grid h-9 w-9 place-items-center rounded-md bg-mist text-navy hover:bg-sky-100 disabled:opacity-40"><ChevronRight size={16} /></button>
          </div>
        )}
      </section>
    </Container>
  );
}
