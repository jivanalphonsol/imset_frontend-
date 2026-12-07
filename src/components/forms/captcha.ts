const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function makeCode(len = 6) {
  const buf = new Uint32Array(len);
  crypto.getRandomValues(buf);
  return Array.from(buf, (n) => CHARS[n % CHARS.length]).join('');
}

export function drawCaptcha(c: HTMLCanvasElement | null, code: string) {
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
