import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, RefreshCw } from 'lucide-react';
import { login } from '../../services/auth';

const inputCls =
  'w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/15 outline-none transition';

// Easily-confused characters (0/O, 1/I) are left out.
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function makeCode(len = 6) {
  const buf = new Uint32Array(len);
  crypto.getRandomValues(buf);
  return Array.from(buf, (n) => CHARS[n % CHARS.length]).join('');
}

function drawCaptcha(c: HTMLCanvasElement | null, code: string) {
  const g = c?.getContext('2d');
  if (!c || !g) return;
  const w = c.width, h = c.height;
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#eaf6fd');
  bg.addColorStop(1, '#d4ecfa');
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) {
    g.beginPath();
    g.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 9, 0, Math.PI * 2);
    g.fillStyle = `rgba(${i % 2 ? '114,208,245' : '0,105,173'},${0.18 + Math.random() * 0.25})`;
    g.fill();
  }
  g.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    g.strokeStyle = 'rgba(5,52,90,.35)';
    g.beginPath();
    g.moveTo(0, Math.random() * h);
    g.bezierCurveTo(w * 0.3, Math.random() * h, w * 0.6, Math.random() * h, w, Math.random() * h);
    g.stroke();
  }
  g.font = '800 28px Inter, Arial, sans-serif';
  g.textBaseline = 'middle';
  const step = (w - 24) / code.length;
  [...code].forEach((ch, i) => {
    g.save();
    g.translate(14 + i * step, h / 2 + (Math.random() - 0.5) * 8);
    g.rotate((Math.random() - 0.5) * 0.45);
    g.fillStyle = i % 2 ? '#0069ad' : '#05345a';
    g.fillText(ch, 0, 0);
    g.restore();
  });
}

export function LoginForm() {
  const navigate = useNavigate();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [code, setCode] = useState(() => makeCode());
  const [captcha, setCaptcha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => drawCaptcha(canvas.current, code), [code]);
  const refresh = useCallback(() => {
    setCode(makeCode());
    setCaptcha('');
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (captcha.trim().toUpperCase() !== code) {
      setError('CAPTCHA does not match. Please try again.');
      refresh();
      return;
    }
    const fd = new FormData(e.currentTarget);
    setError('');
    setLoading(true);
    const res = await login(String(fd.get('username') ?? '').trim(), String(fd.get('password') ?? ''));
    if (res.ok) {
      navigate('/leads', { replace: true });
    } else {
      setError(res.message);
      setLoading(false);
      refresh();
    }
  }

  return (
    <form onSubmit={submit} className="grid max-w-md gap-4">
      <div>
        <label htmlFor="l-username" className="mb-1 block text-sm font-bold text-navy">Username <span aria-hidden className="text-red-600">*</span></label>
        <input id="l-username" name="username" required autoComplete="username" placeholder="Enter Username" className={inputCls} />
      </div>
      <div>
        <label htmlFor="l-password" className="mb-1 block text-sm font-bold text-navy">Password <span aria-hidden className="text-red-600">*</span></label>
        <input id="l-password" name="password" type="password" required autoComplete="current-password" placeholder="Enter Password" className={inputCls} />
      </div>
      <div>
        <label htmlFor="l-captcha" className="mb-1 block text-sm font-bold text-navy">Captcha <span aria-hidden className="text-red-600">*</span></label>
        <div className="mb-2 flex items-center gap-3">
          <canvas ref={canvas} width={170} height={52} role="img" aria-label="CAPTCHA code" className="max-w-full rounded-lg border border-sky-200" />
          <button type="button" onClick={refresh} aria-label="Refresh CAPTCHA" className="grid h-10 w-10 place-items-center rounded-full text-brand transition hover:rotate-180 hover:bg-sky-50">
            <RefreshCw size={20} />
          </button>
        </div>
        <input id="l-captcha" required autoComplete="off" value={captcha} onChange={(e) => setCaptcha(e.target.value)} placeholder="Please Enter captcha" className={inputCls} />
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 justify-self-center rounded-xl bg-gradient-to-r from-[#0069ad] to-[#2fa6e0] px-9 py-3 text-base font-semibold text-white shadow-lg shadow-brand/25 disabled:opacity-60"
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {loading ? 'Signing in…' : 'Login'}
      </button>
    </form>
  );
}
