/** Drawings of the idea, not recordings. The caption on the page says so. */

const WIDTH = 480;

function path(y: (x: number) => number, from = 0, to = WIDTH) {
  let d = "";
  for (let x = from; x <= to; x += 2) d += `${d ? "L" : "M"}${x} ${y(x).toFixed(1)}`;
  return d;
}

const bump = (x: number, at: number, width: number) => Math.exp(-(((x - at) / width) ** 2));

function heartbeat(x: number) {
  const t = x % 80;
  return -5 * bump(t, 22, 5) + 5 * bump(t, 33, 2) - 34 * bump(t, 38, 2.6) + 11 * bump(t, 43, 2.4) - 8 * bump(t, 60, 7);
}
const skin = (x: number) => -14 * bump(x, 130, 45) - 24 * bump(x, 330, 60) + 3 * Math.sin(x / 40);
const movement = (x: number) =>
  (Math.sin(x / 3.1) + Math.sin(x / 5.3 + 1) + Math.sin(x / 2.2 + 2)) * (2 + 5 * bump(x, 210, 70) + 4 * bump(x, 410, 40));

function Trace({ d, color, delay = 0 }: { d: string; color: string; delay?: number }) {
  return (
    <g fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} opacity="0.45" />
      <path d={d} pathLength={1} className="trace-live" strokeWidth="2.6" style={{ animationDelay: `${delay}s` }} />
    </g>
  );
}

// Drawn larger on narrow screens, where the whole figure is scaled down.
const label = { className: "fill-soft text-[20px] lg:text-[15px]" } as const;

export function SenseFigure() {
  return (
    <svg viewBox="0 0 480 232" className="w-full" role="img" aria-label="Three traces: heart rate, skin response and movement">
      <text x="0" y="14" {...label}>Heart rate</text>
      <g transform="translate(0 66)"><Trace d={path(heartbeat)} color="#19E3C8" /></g>
      <text x="0" y="104" {...label}>Skin response</text>
      <g transform="translate(0 146)"><Trace d={path(skin)} color="#19E3C8" delay={-1.4} /></g>
      <text x="0" y="176" {...label}>Movement</text>
      <g transform="translate(0 208)"><Trace d={path(movement)} color="#19E3C8" delay={-2.8} /></g>
    </svg>
  );
}

const usual = (x: number) => 9 * Math.sin(x / 34) + 5 * Math.sin(x / 13);
const reading = (x: number) => usual(x + 8) + 3 * Math.sin(x / 7) - 82 / (1 + Math.exp(-(x - 372) / 14));

export function UnderstandFigure() {
  const top = path((x) => usual(x) - 24);
  const bottom = Array.from({ length: 241 }, (_, i) => `L${480 - i * 2} ${(usual(480 - i * 2) + 24).toFixed(1)}`).join("");
  return (
    <svg viewBox="0 0 480 220" className="w-full" role="img" aria-label="A reading that follows a personal baseline, then leaves it">
      <g transform="translate(0 144)">
        <path d={`${top}${bottom}Z`} fill="#4FA3FF" opacity="0.16" />
        <Trace d={path(reading)} color="#6DB4FF" />
      </g>
      <text x="0" y="212" {...label}>Your usual range</text>
      <text x="480" y="28" textAnchor="end" {...label}>Outside your pattern</text>
    </svg>
  );
}

export function ProtectFigure() {
  return (
    <svg viewBox="0 0 480 200" className="w-full" role="img" aria-label="When the pattern holds, a trusted contact is alerted. The wearer can override at any point.">
      <g fill="none" stroke="#B57BFF" strokeWidth="2" strokeLinecap="round">
        <path d="M18 62H462" opacity="0.45" />
        <path d="M18 62H462" pathLength={1} className="trace-live" strokeWidth="2.6" />
        <path d="M240 62V140" strokeDasharray="2 8" />
      </g>
      <circle cx="18" cy="62" r="8" fill="#03050B" stroke="#B57BFF" strokeWidth="2" />
      <circle cx="240" cy="62" r="8" fill="#03050B" stroke="#B57BFF" strokeWidth="2" />
      <circle cx="462" cy="62" r="10" fill="#B57BFF" />
      <text x="0" y="30" {...label}>Pattern detected</text>
      <text x="240" y="30" textAnchor="middle" {...label}>Pattern holds</text>
      <text x="480" y="30" textAnchor="end" {...label}>Contact alerted</text>
      <text x="240" y="172" textAnchor="middle" {...label}>You can override at any point</text>
    </svg>
  );
}
