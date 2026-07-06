import { useState, useEffect, useRef } from "react";

/* ─── Animated counter hook ─── */
export function useCountUp(target: number, duration = 1800, active = false) {
  const [val, setVal] = useState(0);
  const raf = useRef<number>(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, active]);
  return val;
}

/* ── Scroll progress ── */
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return p;
}

/* ── Active section tracking (base) ── */
export function useActiveSectionBase(ids: string[], prefix: string) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observers = ids.map(id => {
      const el = document.getElementById(`${prefix}${id}`);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(id); },
        { rootMargin: "-15% 0px -75% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);
  return active;
}

/* Maps weight (0–6) to colour & opacity values */
export function stageColor(weight: number, active?: boolean) {
  if (active) return "#a78bfa";
  const stops = [
    "rgba(236,236,236,0.2)",
    "rgba(236,236,236,0.3)",
    "rgba(236,236,236,0.42)",
    "rgba(236,236,236,0.55)",
    "rgba(236,236,236,0.68)",
    "rgba(180,160,250,0.8)",
  ];
  return stops[Math.min(weight, stops.length - 1)];
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 mb-6">
      <div className="h-px w-6" style={{ background: "#a78bfa" }} />
      <span
        className="text-xs font-medium tracking-widest uppercase"
        style={{ color: "#a78bfa", fontFamily: "'JetBrains Mono', monospace" }}
      >
        {children}
      </span>
    </div>
  );
}

export function SectionHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-foreground ${className}`}
      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
    >
      {children}
    </h2>
  );
}

export function Card({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`bg-card border border-border rounded-[20px] ${className}`}
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(255,255,255,0.04) inset", ...style }}
    >
      {children}
    </div>
  );
}

/* ─── Single bento card component ─── */
interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
  accentColor?: string;
  span?: string;
}
export function BentoCard({ children, className = "", gradient, accentColor, span = "" }: BentoCardProps) {
  return (
    <div
      className={`relative rounded-[20px] border border-border overflow-hidden flex flex-col ${span} ${className}`}
      style={{
        background: gradient ?? "#111114",
        boxShadow: "0 1px 2px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.04) inset",
      }}
    >
      {accentColor && (
        <div
          className="absolute top-0 left-0 right-0 h-[1px]"
          style={{ background: `linear-gradient(90deg, transparent, ${accentColor}55, transparent)` }}
        />
      )}
      {children}
    </div>
  );
}

/* ─── Mini sparkline SVG ─── */
export function Sparkline({ points, color, inView }: { points: number[]; color: string; inView: boolean }) {
  const w = 120; const h = 40;
  const max = Math.max(...points); const min = Math.min(...points);
  const xs = points.map((_, i) => (i / (points.length - 1)) * w);
  const ys = points.map(p => h - ((p - min) / (max - min || 1)) * (h - 4) - 2);
  const d = xs.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${ys[i]}`).join(" ");
  return (
    <svg width={w} height={h} className="overflow-visible">
      <defs>
        <linearGradient id={`sg-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L ${xs[xs.length-1]} ${h} L 0 ${h} Z`}
        fill={`url(#sg-${color.replace("#","")})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={inView ? "none" : "200"}
        style={{ transition: inView ? "stroke-dashoffset 1.2s ease" : "none" }} />
      <circle cx={xs[xs.length-1]} cy={ys[ys.length-1]} r="3" fill={color} />
    </svg>
  );
}

/* ─── Arc / donut ring ─── */
export function ArcRing({ pct, color, size = 80, stroke = 5, inView }: { pct: number; color: string; size?: number; stroke?: number; inView: boolean }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none"
        stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${inView ? dash : 0} ${circ}`}
        style={{ transition: "stroke-dasharray 1.6s cubic-bezier(0.25,0.1,0.25,1) 0.2s" }} />
    </svg>
  );
}

/* ─── Component dot grid ─── */
export function DotGrid({ inView }: { inView: boolean }) {
  const cols = 9; const rows = 4;
  const palette = ["#a78bfa","#818cf8","#60a5fa","#34d399","rgba(255,255,255,0.12)"];
  return (
    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {Array.from({ length: cols * rows }).map((_, i) => {
        const colorIdx = i % palette.length === 4 && Math.random() > 0.4 ? 4 : i % 5;
        const delay = (i * 18) + "ms";
        return (
          <div key={i} className="rounded-sm aspect-square transition-all duration-500"
            style={{
              background: palette[colorIdx],
              opacity: inView ? (colorIdx === 4 ? 0.4 : 0.75) : 0,
              transitionDelay: inView ? delay : "0ms",
            }} />
        );
      })}
    </div>
  );
}

/* ─── Screen stack visual ─── */
export function ScreenStack({ inView }: { inView: boolean }) {
  const screens = [
    { w: 110, h: 70, x: 18, y: 28, color: "rgba(167,139,250,0.12)", border: "rgba(167,139,250,0.25)" },
    { w: 120, h: 76, x: 9,  y: 16, color: "rgba(129,140,248,0.09)", border: "rgba(129,140,248,0.2)" },
    { w: 130, h: 82, x: 0,  y: 0,  color: "rgba(96,165,250,0.07)",  border: "rgba(96,165,250,0.15)" },
  ];
  return (
    <div className="relative" style={{ width: 130, height: 110 }}>
      {screens.map((s, i) => (
        <div key={i} className="absolute rounded-lg transition-all duration-700"
          style={{
            width: s.w, height: s.h, left: s.x, top: s.y,
            background: s.color, border: `1px solid ${s.border}`,
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : `translateY(${(2 - i) * 12}px)`,
            transitionDelay: `${i * 120}ms`,
          }}>
          <div className="p-2 space-y-1.5">
            <div className="h-1.5 rounded-full bg-white/10" style={{ width: "60%" }} />
            <div className="h-1 rounded-full bg-white/6" style={{ width: "80%" }} />
            <div className="h-1 rounded-full bg-white/6" style={{ width: "50%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
