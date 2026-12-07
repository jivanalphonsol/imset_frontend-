import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Download, Loader2 } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { Container } from '../components/ui';
import {
  UnauthorizedError,
  downloadLeads,
  getContactLeads,
  getQuotationLeads,
  getToken,
  type LeadRow,
} from '../services/leads';

const PAGE_SIZE = 10;

function LeadTable({ rows, loading, error }: { rows: LeadRow[]; loading: boolean; error: string }) {
  const cols = rows.length ? Object.keys(rows[0]) : [];
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-navy text-white">
          <tr>{cols.map((c) => <th key={c} className="px-3 py-2.5 font-bold">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-200 odd:bg-white even:bg-mist/60">
              {cols.map((c) => <td key={c} className="max-w-[14rem] break-words px-3 py-2 align-top text-ink/90">{String(r[c] ?? '')}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {(loading || error || !rows.length) && (
        <p role={error ? 'alert' : 'status'} className={`px-4 py-6 text-center text-sm ${error ? 'font-semibold text-red-600' : 'text-ink/70'}`}>
          {loading ? 'Loading…' : error || 'No records found.'}
        </p>
      )}
    </div>
  );
}

function Pager({ page, pages, onPage }: { page: number; pages: number; onPage: (p: number) => void }) {
  if (pages <= 1) return null;
  const start = Math.max(1, Math.min(page - 4, pages - 9));
  const nums = Array.from({ length: Math.min(10, pages) }, (_, i) => start + i);
  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5" role="navigation" aria-label="Pagination">
      {nums.map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onPage(n)}
          aria-current={n === page ? 'page' : undefined}
          className={`h-9 min-w-9 rounded-md px-2 text-sm font-bold ${n === page ? 'bg-brand text-white' : 'bg-mist text-navy hover:bg-sky-100'}`}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

function Card({ title, onExport, children }: { title: string; onExport: () => Promise<void>; children: ReactNode }) {
  const [busy, setBusy] = useState(false);
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold text-navy sm:text-2xl">{title}</h2>
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              await onExport();
            } finally {
              setBusy(false);
            }
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0069ad] to-[#2fa6e0] px-4 py-2 text-sm font-bold text-white disabled:opacity-60"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />} Export to Excel
        </button>
      </div>
      {children}
    </section>
  );
}

export default function Leads() {
  useSeo('Leads', 'IMSET leads.');
  const navigate = useNavigate();
  const authed = !!getToken();

  const [contact, setContact] = useState<LeadRow[]>([]);
  const [cPage, setCPage] = useState(1);
  const [cLoading, setCLoading] = useState(true);
  const [cErr, setCErr] = useState('');

  const [quote, setQuote] = useState<LeadRow[]>([]);
  const [qPage, setQPage] = useState(1);
  const [qPages, setQPages] = useState(1);
  const [qLoading, setQLoading] = useState(true);
  const [qErr, setQErr] = useState('');

  const handle = useCallback(
    (e: unknown, setErr: (m: string) => void) => {
      if (e instanceof UnauthorizedError) navigate('/login', { replace: true });
      else setErr(e instanceof Error ? e.message : 'Could not load leads.');
    },
    [navigate],
  );

  useEffect(() => {
    if (!authed) return;
    getContactLeads()
      .then((p) => setContact(p.rows))
      .catch((e) => handle(e, setCErr))
      .finally(() => setCLoading(false));
  }, [authed, handle]);

  useEffect(() => {
    if (!authed) return;
    setQLoading(true);
    getQuotationLeads(qPage, PAGE_SIZE)
      .then((p) => {
        setQuote(p.rows);
        setQPages(p.totalPages);
        setQErr('');
      })
      .catch((e) => handle(e, setQErr))
      .finally(() => setQLoading(false));
  }, [authed, qPage, handle]);

  if (!authed) return <Navigate to="/login" replace />;

  const cPages = Math.max(1, Math.ceil(contact.length / PAGE_SIZE));
  const cRows = contact.slice((cPage - 1) * PAGE_SIZE, cPage * PAGE_SIZE);
  const exportWith = (kind: 'contact' | 'quotation', name: string, setErr: (m: string) => void) => async () => {
    try {
      await downloadLeads(kind, name);
    } catch (e) {
      handle(e, setErr);
    }
  };

  return (
    <Container className="grid grid-cols-[minmax(0,1fr)] !max-w-6xl gap-8 py-10">

      <Card title="Contact Us Form Leads" onExport={exportWith('contact', 'ImsetContactusLeads.xls', setCErr)}>
        <LeadTable rows={cRows} loading={cLoading} error={cErr} />
        <Pager page={cPage} pages={cPages} onPage={setCPage} />
      </Card>

      <Card title="Quotation Form Leads" onExport={exportWith('quotation', 'ImsetQuotationLeads.xls', setQErr)}>
        <LeadTable rows={quote} loading={qLoading} error={qErr} />
        <Pager page={qPage} pages={qPages} onPage={setQPage} />
      </Card>
    </Container>
  );
}
