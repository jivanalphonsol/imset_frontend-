import { ShieldCheck, Wind, Layers } from 'lucide-react';

// Illustrative biosafety-cabinet graphic with animated HEPA airflow.
// Replace with an official product photograph when available.
export function HeroVisual() {
  const lines = [60, 82, 104, 126, 148, 170, 192, 214, 236, 258];
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="drift absolute -left-6 top-10 h-40 w-40 rounded-full bg-teal/30 blur-3xl" aria-hidden />
      <div className="drift absolute -right-6 bottom-6 h-48 w-48 rounded-full bg-brand/50 blur-3xl" style={{ animationDelay: '-5s' }} aria-hidden />

      <div className="float-y relative">
        <svg viewBox="0 0 320 300" role="img" aria-label="Illustration of a biosafety cabinet with filtered airflow" className="relative w-full drop-shadow-2xl">
          <defs>
            <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d6eef5" stopOpacity="0.95" />
              <stop offset="1" stopColor="#8fc9e8" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#dfe7ee" />
            </linearGradient>
          </defs>
          <rect x="30" y="20" width="260" height="250" rx="12" fill="url(#body)" stroke="#1769AA" strokeWidth="3" />
          <rect x="44" y="30" width="232" height="26" rx="5" fill="#102C46" />
          <text x="160" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5fe0da" fontFamily="Manrope, sans-serif">HEPA FILTER BANK</text>
          <rect x="44" y="66" width="232" height="120" rx="6" fill="url(#glass)" stroke="#1769AA" strokeWidth="2" />
          {lines.map((x, i) => (
            <line key={x} x1={x + 4} y1="70" x2={x + 4} y2="182" stroke="#16A6A1" strokeWidth="2.5" strokeLinecap="round" className="flow-line" style={{ animationDelay: `${(i % 5) * -0.45}s` }} />
          ))}
          <rect x="60" y="150" width="200" height="6" rx="3" fill="#102C46" opacity="0.8" />
          <rect x="44" y="196" width="232" height="62" rx="6" fill="#102C46" />
          <rect x="58" y="210" width="76" height="34" rx="4" fill="#0a1e31" stroke="#16A6A1" />
          <text x="96" y="232" textAnchor="middle" fontSize="13" fontWeight="800" fill="#5fe0da" fontFamily="Manrope, sans-serif">AIRFLOW</text>
          <circle cx="196" cy="227" r="7" fill="#16A6A1" className="pulse-ring" />
          <circle cx="222" cy="227" r="7" fill="#1769AA" />
          <circle cx="248" cy="227" r="7" fill="#7cc4f5" />
        </svg>

        <div className="absolute -left-3 top-8 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-bold text-navy shadow-xl sm:-left-8">
          <Wind size={16} className="text-teal" aria-hidden /> HEPA-filtered airflow
        </div>
        <div className="absolute -right-3 top-1/2 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-bold text-navy shadow-xl sm:-right-8" style={{ animation: 'float-y 5s ease-in-out -2s infinite' }}>
          <ShieldCheck size={16} className="text-brand" aria-hidden /> Operator protection
        </div>
        <div className="absolute -bottom-3 left-8 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-bold text-navy shadow-xl" style={{ animation: 'float-y 7s ease-in-out -1s infinite' }}>
          <Layers size={16} className="text-teal" aria-hidden /> Product protection
        </div>
      </div>
      <p className="mt-6 text-center text-[11px] text-white/50">Illustration — official product photography to follow</p>
    </div>
  );
}
