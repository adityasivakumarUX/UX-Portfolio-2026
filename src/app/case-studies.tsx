import { useState, useEffect, useRef } from "react";
import resumePDF from "@/imports/Aditya_Sivakumar_UX_Resume_Jul_2026.pdf";
import { motion } from "motion/react";
import {
  Menu, X, ArrowRight, ArrowUpRight, Layers, Users, Zap, Award,
  BarChart3, GitBranch, Sparkles, Mail, MapPin, ExternalLink,
  ChevronRight, CheckCircle2, Code2, Brain, Target, TrendingUp,
  Shield, Globe, MousePointer2, PenLine, Monitor, Cpu, HeartPulse,
  Building2, ShoppingBag, Plane, TrendingDown, Zap as ZapIcon,
  LayoutGrid, GalleryVertical,
} from "lucide-react";
import { useScrollProgress, useActiveSectionBase } from "./shared";
import { VisualAIPlatform, VisualNPSPlatform } from "./sections";

/* ═══════════════════════════════════════════════════════════
   CASE STUDY — Enterprise Design System
═══════════════════════════════════════════════════════════ */

const EDS_TOC = [
  { id: "story",       label: "The Story" },
  { id: "philosophy",  label: "Design Philosophy" },
  { id: "framework",   label: "UX Framework" },
  { id: "principles",  label: "Design Principles" },
  { id: "foundations", label: "Foundations" },
  { id: "parameters",  label: "Parameter-Driven Design" },
  { id: "tokens",      label: "Design Tokens" },
  { id: "variables",   label: "Figma Variables" },
  { id: "ecosystem",   label: "Component Ecosystem" },
  { id: "patterns",    label: "Experience Patterns" },
  { id: "model",       label: "Operating Model" },
  { id: "governance",  label: "Governance" },
  { id: "ai",          label: "AI-Augmented DS" },
  { id: "devex",       label: "Developer Experience" },
  { id: "impact",      label: "Business Impact" },
  { id: "lessons",     label: "Lessons Learned" },
  { id: "vision",      label: "Future Vision" },
  { id: "reflection",  label: "Final Reflection" },
];

const EDS_PRINCIPLES_NEW = [
  { icon: Target,    title: "Consistency",    desc: "A single design language across every enterprise product — reducing cognitive load and building user confidence through predictable, familiar patterns." },
  { icon: Layers,    title: "Scalability",    desc: "Architecture designed to grow — from one product to an entire enterprise ecosystem — without requiring foundational redesigns or technical rewrites." },
  { icon: Shield,    title: "Accessibility",  desc: "WCAG 2.2 AA compliance built into foundations, not retrofitted after delivery. Every token, component, and pattern is designed accessible by default." },
  { icon: GitBranch, title: "Flexibility",    desc: "Reusable foundations that support unique product requirements through parameter-driven design — consistent without being rigid." },
  { icon: BarChart3, title: "Reusability",    desc: "Every decision is evaluated for its reuse potential. Components, patterns, tokens, and guidelines are built once and shared across the entire product ecosystem." },
  { icon: Users,     title: "Collaboration",  desc: "Design systems succeed when teams choose to use them. Governance, contribution models, and documentation are designed for adoption — not compliance." },
];

const EDS_FOUNDATIONS_NEW = [
  { label: "Typography", detail: "Type Scale",   sub: "Display · Heading · Body · Label · Mono — consistent hierarchy across all products",                       icon: "Aa" },
  { label: "Color",      detail: "Color System",  sub: "Semantic color aliases built on a structured primitive palette with full accessibility validation",          icon: "◉" },
  { label: "Spacing",    detail: "Spacing Scale", sub: "Base-4 spacing system with consistent rhythm from micro-interactions to page layouts",                     icon: "⬚" },
  { label: "Elevation",  detail: "Depth System",  sub: "Layered elevation model defining surface hierarchy, shadow ramps, and z-index governance",                  icon: "◻" },
  { label: "Radius",     detail: "Corner Radius", sub: "Parametric radius tokens ensuring visual consistency from micro-components to full-page containers",        icon: "⌒" },
  { label: "Grid",       detail: "Grid System",   sub: "Responsive column-grid with breakpoint governance across mobile, tablet, and desktop",                      icon: "⊞" },
  { label: "Icons",      detail: "Icon Library",  sub: "Consistent icon set with semantic naming, accessibility annotations, and multi-size support",               icon: "★" },
  { label: "Motion",     detail: "Motion System", sub: "Duration, easing, and timing tokens that define interaction choreography consistently across all surfaces", icon: "▶" },
];

const EDS_COMPONENT_ECOSYSTEM = [
  { cat: "Primitive Components",  desc: "Buttons, inputs, badges, icons, avatars, and atomic UI elements that form the base layer of every interface.",    color: "#a78bfa" },
  { cat: "Form Components",       desc: "Structured input patterns including text fields, selects, checkboxes, radios, date pickers, and validation states.", color: "#818cf8" },
  { cat: "Navigation Components", desc: "Headers, sidebars, breadcrumbs, tabs, pagination, and wayfinding patterns for enterprise applications.",           color: "#60a5fa" },
  { cat: "Feedback Components",   desc: "Alerts, toasts, modals, loaders, progress indicators, and status communication patterns.",                          color: "#34d399" },
  { cat: "Data Display",          desc: "Tables, charts, cards, lists, and structured layouts for presenting enterprise data clearly and consistently.",      color: "#f59e0b" },
  { cat: "Commerce Components",   desc: "Product display, pricing, checkout, and transaction interface components aligned with enterprise commerce needs.",    color: "#fb7185" },
  { cat: "Enterprise Components", desc: "Dashboards, workflow interfaces, admin panels, and operational tools designed for enterprise-grade use cases.",     color: "#c084fc" },
  { cat: "AI Components",         desc: "Conversational interfaces, intelligent suggestions, search overlays, and AI-assisted interaction patterns.",          color: "#60a5fa" },
];

const EDS_EXPERIENCE_PATTERNS = [
  { name: "Authentication",  desc: "Login, registration, MFA, session management, and access control patterns." },
  { name: "Search",          desc: "Semantic search, filtering, faceted navigation, and results display patterns." },
  { name: "Dashboard",       desc: "KPI layouts, data visualization grids, operational overviews, and executive summaries." },
  { name: "Tables",          desc: "Sortable, filterable, paginated data tables with bulk actions and inline editing." },
  { name: "Forms",           desc: "Complex multi-step forms, validation patterns, and progressive disclosure flows." },
  { name: "Notifications",   desc: "Alert hierarchies, in-app messaging, toast notifications, and email integration patterns." },
  { name: "Empty States",    desc: "Zero-data experiences with contextual guidance and clear next actions." },
  { name: "Error Recovery",  desc: "Error states, recovery flows, and graceful degradation patterns." },
  { name: "Permissions",     desc: "Role-based access patterns, locked states, and governance-aware UI scaffolding." },
  { name: "Wizards",         desc: "Multi-step guided workflows, onboarding sequences, and setup assistants." },
];

const EDS_AI_CAPABILITIES = [
  { title: "AI-assisted Documentation",   desc: "Component guidelines, usage rules, and do/don't annotations drafted by AI and refined by designers — reducing documentation effort significantly." },
  { title: "AI Naming Suggestions",       desc: "Consistent token and component naming conventions surfaced through AI analysis of existing patterns — accelerating naming decisions and reducing debate." },
  { title: "AI Accessibility Validation", desc: "Automated accessibility auditing integrated into the design workflow — surfacing WCAG gaps before components reach engineering review." },
  { title: "AI Component Discovery",      desc: "Intelligent search surfaces the most relevant components and patterns based on context, usage history, and design intent." },
  { title: "AI Pattern Recommendations",  desc: "Contextual pattern suggestions based on the problem being solved — reducing reliance on manual documentation searches." },
  { title: "AI Developer Support",        desc: "Implementation assistance that bridges the gap between design specifications and engineering delivery — reducing handoff friction." },
  { title: "AI Release Notes",            desc: "Automated release notes generated from token diffs and component changelogs — keeping every consumer informed without manual writing effort." },
];

const EDS_IMPACT_NEW = [
  { label: "Improved design consistency",         desc: "A unified design language across every enterprise product reduced visual fragmentation and improved user familiarity.",          color: "#a78bfa" },
  { label: "Reduced duplication",                 desc: "Shared foundations eliminated redundant design and engineering effort across product teams working in parallel.",                color: "#818cf8" },
  { label: "Faster onboarding",                   desc: "New designers and engineers joined the platform ecosystem with clear documentation, reusable foundations, and established patterns.", color: "#60a5fa" },
  { label: "Better collaboration",                desc: "A shared design language created alignment between design, engineering, product, and business stakeholders.",                     color: "#34d399" },
  { label: "Standardized interaction patterns",   desc: "Reusable patterns ensured consistent user experiences across different products, teams, and delivery timelines.",                 color: "#f59e0b" },
  { label: "Increased scalability",               desc: "The parameter-driven architecture supported new products without requiring foundational redesigns or architectural rewrites.",     color: "#c084fc" },
  { label: "Stronger governance",                 desc: "Structured contribution workflows and design review processes maintained system quality as the number of contributors grew.",   color: "#fb7185" },
  { label: "Future-ready architecture",           desc: "AI-ready token architecture, Figma Variables, and modular components positioned the system for long-term platform evolution.", color: "#60a5fa" },
  { label: "Accelerated product delivery",        desc: "Teams built new features and products using established foundations — reducing design and development time measurably.",        color: "#34d399" },
  { label: "Improved developer experience",       desc: "Clear token pipelines, automated handoff, and component documentation reduced friction between design and engineering.",         color: "#a78bfa" },
];

const EDS_LESSONS_NEW = [
  { n: "01", title: "A design system succeeds when teams choose to adopt it naturally",    body: "Adoption cannot be mandated. Systems that succeed earn adoption by solving real problems, reducing friction, and demonstrating clear value for the teams that use them." },
  { n: "02", title: "Governance is more important than component quantity",                body: "A well-governed system with 50 components is more valuable than an ungoverned system with 500. Quality, consistency, and trust matter more than coverage." },
  { n: "03", title: "Enterprise systems require continuous evolution rather than delivery", body: "A design system is never finished. It must evolve alongside the products it supports, the teams that use it, and the technology landscape it operates within." },
  { n: "04", title: "Design systems create organizational alignment — not just visual consistency", body: "The most significant outcome is not visual coherence — it is the shared language and collaborative model that brings design, engineering, product, and business together." },
];

const EDS_VISION = [
  { title: "Multi-brand support",            desc: "Semantic token architecture that enables distinct brand expressions from one shared foundation — launching new brands in days rather than months.", color: "#a78bfa" },
  { title: "Cross-platform expansion",       desc: "Extending the design system to native mobile, embedded platforms, and emerging interfaces without duplicating the foundational work.", color: "#818cf8" },
  { title: "AI-assisted governance",         desc: "Intelligent governance that surfaces contribution opportunities, flags inconsistencies, and recommends improvements proactively.", color: "#60a5fa" },
  { title: "Automated design validation",    desc: "Continuous automated testing of design decisions against accessibility standards, token compliance, and brand guidelines.", color: "#34d399" },
  { title: "Intelligent component generation", desc: "AI proposes component variants, pattern adaptations, and design suggestions based on established system principles.", color: "#f59e0b" },
  { title: "Continuous design intelligence", desc: "An analytics layer that surfaces how components are used, where patterns drift, and which parts of the system need evolution.", color: "#c084fc" },
];

/* ── Active section tracking ── */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observers = ids.map(id => {
      const el = document.getElementById(`eds-${id}`);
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

/* ── Case study section wrapper ── */
export function CaseSection({
  id, number, label, children, accent = "#a78bfa",
}: {
  id: string; number: string; label: string; children: React.ReactNode; accent?: string;
}) {
  return (
    <section id={`eds-${id}`} className="py-20 border-t border-border">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="text-xs font-medium shrink-0"
          style={{ color: accent, fontFamily: "'JetBrains Mono',monospace" }}>
          {number}
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground"
          style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
          {label}
        </h2>
      </div>
      {children}
    </section>
  );
}

/* ── Architecture diagram ── */
export function ArchitectureDiagram() {
  const accent = "#a78bfa";
  const tierLabel = (t: string, sub: string, color: string, bg: string) => (
    <div className="rounded-2xl border p-4 text-center"
      style={{ borderColor: color + "35", background: bg }}>
      <div className="text-xs font-bold mb-1" style={{ color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{t}</div>
      <div className="text-[10px] text-muted-foreground/50" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{sub}</div>
    </div>
  );
  const connector = (label: string) => (
    <div className="flex flex-col items-center py-1">
      <div className="w-px h-4 bg-border" />
      <div className="text-[9px] text-muted-foreground/30 px-2" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{label}</div>
      <div className="w-px h-4 bg-border" />
      <div style={{ width:0, height:0, borderLeft:"4px solid transparent", borderRight:"4px solid transparent", borderTop:`6px solid rgba(255,255,255,0.12)` }} />
    </div>
  );

  return (
    <div className="rounded-[20px] border border-border overflow-hidden"
      style={{ background: "#0d0d10", boxShadow: "0 1px 2px rgba(0,0,0,0.6) inset" }}>

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="relative p-8">
        <div className="text-[10px] text-muted-foreground/30 text-center mb-6 uppercase tracking-widest"
          style={{ fontFamily: "'JetBrains Mono',monospace" }}>
          System Architecture · Token-Driven Component Model
        </div>

        {/* Layer 1: Consumer Products */}
        <div className="mb-1">
          <div className="text-[9px] text-muted-foreground/30 text-center mb-2 uppercase tracking-widest"
            style={{ fontFamily: "'JetBrains Mono',monospace" }}>Consumer Products</div>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {["Platform","Analytics","Commerce","Mobile","Payments","Admin","Reporting"].map((p, i) => (
              <div key={p} className="rounded-xl border border-border py-2 px-1 text-center transition-colors duration-300 hover:border-violet-500/30 cursor-default"
                style={{ background: "rgba(255,255,255,0.02)" }}>
                <div className="text-[9px] font-medium text-muted-foreground/60" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{p}</div>
              </div>
            ))}
          </div>
        </div>

        {connector("consumes")}

        {/* Layer 2: Design System Layer */}
        <div className="mb-1">
          <div className="text-[9px] text-center mb-2 uppercase tracking-widest"
            style={{ color: accent, fontFamily: "'JetBrains Mono',monospace" }}>Design System Layer</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { l: "Patterns",    sub: "134 templates",   c: "#34d399", bg: "rgba(52,211,153,0.05)" },
              { l: "Components",  sub: "274 primitives",  c: "#60a5fa", bg: "rgba(96,165,250,0.05)" },
              { l: "Foundations", sub: "Grid · Type · Motion", c: "#818cf8", bg: "rgba(129,140,248,0.05)" },
              { l: "Token Layer", sub: "400+ tokens",     c: "#a78bfa", bg: "rgba(167,139,250,0.05)" },
            ].map(({ l, sub, c, bg }) => (
              <div key={l} className="rounded-xl border py-3 px-3 text-center"
                style={{ borderColor: c + "30", background: bg }}>
                <div className="text-xs font-semibold mb-1" style={{ color: c, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{l}</div>
                <div className="text-[9px] text-muted-foreground/40" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>

        {connector("references")}

        {/* Layer 3: Token Foundation */}
        <div>
          <div className="text-[9px] text-muted-foreground/30 text-center mb-2 uppercase tracking-widest"
            style={{ fontFamily: "'JetBrains Mono',monospace" }}>Token Foundation</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: "Global Tokens",   sub: "Primitive values — colors, sizes, weights", c: "#6b6b7a", bg: "rgba(255,255,255,0.025)" },
              { l: "Semantic Tokens", sub: "Intent aliases — action, surface, text, border", c: "#818cf8", bg: "rgba(129,140,248,0.05)" },
              { l: "Brand Themes",    sub: "Brand A · Brand B · Brand C", c: "#a78bfa", bg: "rgba(167,139,250,0.07)", glow: true },
            ].map(({ l, sub, c, bg, glow }) => (
              <div key={l} className="rounded-xl border py-4 px-4 relative overflow-hidden"
                style={{ borderColor: c + "35", background: bg, boxShadow: glow ? `0 0 24px ${c}15` : "none" }}>
                {glow && <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg,transparent,${c}50,transparent)` }} />}
                <div className="text-xs font-semibold mb-1.5" style={{ color: c, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{l}</div>
                <div className="text-[9px] text-muted-foreground/40 leading-relaxed" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Token flow code block ── */
export function TokenFlowBlock() {
  const lines = [
    { comment: true,  text: "/* ── 1. Global (primitive) tokens ──────────────── */", indent: 0 },
    { prop: "--violet-500",            val: "#7c3aed",                        indent: 1 },
    { prop: "--violet-400",            val: "#a78bfa",                        indent: 1 },
    { prop: "--gray-900",              val: "#09090b",                        indent: 1 },
    { comment: true,  text: "/* ── 2. Semantic tokens (alias layer) ──────────── */", indent: 0 },
    { prop: "--color-action-primary",  val: "var(--violet-500)",              indent: 1, accent: "#a78bfa" },
    { prop: "--color-action-hover",    val: "var(--violet-400)",              indent: 1, accent: "#a78bfa" },
    { prop: "--color-surface-default", val: "var(--gray-900)",               indent: 1 },
    { comment: true,  text: "/* ── 3. Component tokens (consume semantic) ────── */", indent: 0 },
    { prop: "--button-bg",             val: "var(--color-action-primary)",    indent: 1, accent: "#60a5fa" },
    { prop: "--button-bg-hover",       val: "var(--color-action-hover)",      indent: 1, accent: "#60a5fa" },
    { prop: "--input-border",          val: "var(--color-border-subtle)",     indent: 1, accent: "#60a5fa" },
  ];
  return (
    <div className="rounded-2xl border border-border overflow-hidden"
      style={{ background: "#0d0d10", fontFamily: "'JetBrains Mono',monospace" }}>
      {/* Header bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        {["#fb7185","#f59e0b","#34d399"].map(c => <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />)}
        <span className="ml-2 text-[10px] text-muted-foreground/30">tokens.css · Design System v3.2</span>
      </div>
      {/* Code */}
      <div className="p-5 text-[11px] leading-7 overflow-x-auto">
        {lines.map((l, i) => (
          <div key={i} style={{ paddingLeft: `${(l.indent ?? 0) * 16}px` }}>
            {(l as any).comment ? (
              <span className="text-muted-foreground/25">{(l as any).text}</span>
            ) : (
              <>
                <span style={{ color: (l as any).accent ?? "rgba(129,140,248,0.9)" }}>{(l as any).prop}</span>
                <span className="text-muted-foreground/40">: </span>
                <span className="text-emerald-400/80">{(l as any).val}</span>
                <span className="text-muted-foreground/30">;</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Figma Variables visual ── */
export function FigmaVariablesVisual() {
  const collections = [
    { name: "Brand / Color", modes: ["Light","Dark","High Contrast"], vars: 48, color: "#a78bfa" },
    { name: "Semantic",      modes: ["Default","Compact"],            vars: 72, color: "#818cf8" },
    { name: "Component",     modes: ["Default"],                      vars: 156, color: "#60a5fa" },
    { name: "Spacing",       modes: ["Default","Dense"],              vars: 24, color: "#34d399" },
  ];
  return (
    <div className="rounded-[20px] border border-border overflow-hidden" style={{ background: "#0d0d10" }}>
      {/* Fake Figma header */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-border" style={{ background: "#111114" }}>
        <div className="w-4 h-4 rounded-sm" style={{ background: "linear-gradient(135deg,#a78bfa,#60a5fa)" }} />
        <span className="text-[10px] font-medium text-foreground/60" style={{ fontFamily: "'Inter',sans-serif" }}>
          Local Variables · Meridian Design System
        </span>
        <div className="ml-auto flex items-center gap-3">
          {["Collections","Groups","Hidden"].map(t => (
            <span key={t} className="text-[9px] text-muted-foreground/40" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{t}</span>
          ))}
        </div>
      </div>
      <div className="divide-y divide-border">
        {collections.map((c, i) => (
          <div key={i} className="flex items-center justify-between px-5 py-3.5 hover:bg-white/[0.02] transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: c.color }} />
              <span className="text-xs font-medium text-foreground/80" style={{ fontFamily: "'Inter',sans-serif" }}>{c.name}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-1.5">
                {c.modes.map(m => (
                  <span key={m} className="text-[9px] px-2 py-0.5 rounded border border-border text-muted-foreground/50"
                    style={{ fontFamily: "'JetBrains Mono',monospace" }}>{m}</span>
                ))}
              </div>
              <span className="text-[10px] text-muted-foreground/40 w-12 text-right"
                style={{ fontFamily: "'JetBrains Mono',monospace" }}>{c.vars} vars</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Developer handoff pipeline ── */
export function HandoffPipeline() {
  const stages = [
    { label: "Figma Variables", sub: "Source of truth",      color: "#a78bfa", icon: "F" },
    { label: "Style Dictionary", sub: "Transform + build",   color: "#818cf8", icon: "SD" },
    { label: "npm Package",      sub: "@meridian/tokens",    color: "#60a5fa", icon: "↓" },
    { label: "Storybook",        sub: "Visual testing",       color: "#34d399", icon: "SB" },
    { label: "Product Codebase", sub: "Import & consume",    color: "#f59e0b", icon: "</>" },
  ];
  return (
    <div className="rounded-[20px] border border-border p-6 lg:p-8" style={{ background: "#0d0d10" }}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {stages.map((s, i) => (
          <div key={i} className="flex sm:flex-col items-center gap-3 flex-1 w-full sm:w-auto">
            <div className="flex sm:flex-col items-center gap-3 w-full sm:w-auto">
              {/* Stage box */}
              <div className="rounded-2xl border p-4 sm:w-full text-center transition-all duration-300 hover:border-opacity-60 group cursor-default"
                style={{ borderColor: s.color + "35", background: s.color + "08", minWidth: 80 }}>
                <div className="text-sm font-bold mb-2 sm:hidden" style={{ color: s.color, fontFamily: "'JetBrains Mono',monospace" }}>{s.label}</div>
                <div className="w-8 h-8 rounded-xl mx-auto flex items-center justify-center text-xs font-bold mb-2"
                  style={{ background: s.color + "20", color: s.color, fontFamily: "'JetBrains Mono',monospace" }}>{s.icon}</div>
                <div className="text-[10px] font-semibold text-center hidden sm:block" style={{ color: s.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{s.label}</div>
                <div className="text-[9px] text-muted-foreground/40 text-center mt-1 hidden sm:block" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{s.sub}</div>
              </div>
            </div>
            {/* Arrow */}
            {i < stages.length - 1 && (
              <div className="flex sm:flex-row items-center">
                <div className="hidden sm:block h-px w-4 bg-border" />
                <div className="hidden sm:block" style={{ width:0, height:0, borderTop:"4px solid transparent", borderBottom:"4px solid transparent", borderLeft:"6px solid rgba(255,255,255,0.1)" }} />
                <div className="sm:hidden w-px h-4 bg-border" />
                <div className="sm:hidden" style={{ width:0, height:0, borderLeft:"4px solid transparent", borderRight:"4px solid transparent", borderTop:"6px solid rgba(255,255,255,0.1)" }} />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Output formats */}
      <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-2 items-center">
        <span className="text-[9px] text-muted-foreground/30 mr-2" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Output formats:</span>
        {["CSS Custom Properties","SCSS Variables","JS/TS Tokens","iOS Swift","Android XML","Tailwind Config"].map(f => (
          <span key={f} className="px-2.5 py-1 text-[9px] rounded-full border border-border text-muted-foreground/50"
            style={{ fontFamily: "'JetBrains Mono',monospace" }}>{f}</span>
        ))}
      </div>
    </div>
  );
}

/* ── Main case study component ── */
export function CaseStudyEDS({ onBack }: { onBack: () => void }) {
  const accent = "#a78bfa";
  const progress = useScrollProgress();
  const active = useActiveSection(EDS_TOC.map(t => t.id));
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(`eds-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const cs = (id: string, n: string, label: string, children: React.ReactNode) => (
    <CaseSection id={id} number={n} label={label} accent={accent}>{children}</CaseSection>
  );

  const frameworkLayers = [
    { label: "Business Vision",               sub: "Strategic direction and product goals that drive system investment" },
    { label: "Design Principles",             sub: "The foundational values that guide every design decision" },
    { label: "Foundations",                   sub: "Typography, color, spacing, elevation, motion, and grid" },
    { label: "Master Parameter Framework",    sub: "The central registry of every configurable design parameter" },
    { label: "Semantic Style Definitions",    sub: "Meaningful aliases that map parameters to design intent" },
    { label: "Design Tokens",                 sub: "Platform-ready values that bridge design and engineering" },
    { label: "Figma Variables",               sub: "Live design-side variables enabling theme and mode switching" },
    { label: "Components",                    sub: "Reusable, accessible UI building blocks" },
    { label: "Experience Patterns",           sub: "Validated, repeatable solutions to common design challenges" },
    { label: "Templates",                     sub: "Pre-assembled layouts for common enterprise page types" },
    { label: "Pages",                         sub: "Complete product surfaces assembled from templates and components" },
    { label: "Enterprise Products",           sub: "The end result — consistent, scalable digital products" },
  ];

  const layerColors = [
    "#60a5fa","#818cf8","#a78bfa","#c084fc","#a78bfa","#818cf8",
    "#60a5fa","#34d399","#f59e0b","#fb7185","#c084fc","#a78bfa",
  ];

  const operatingLayers = [
    { label: "Business",       sub: "Provides strategic direction, product goals, and investment rationale" },
    { label: "Product",        sub: "Translates business needs into product requirements and priorities" },
    { label: "UX",             sub: "Defines user experience standards, patterns, and design language" },
    { label: "Design System",  sub: "Creates and maintains the shared foundations that enable all teams" },
    { label: "Engineering",    sub: "Implements components, integrates tokens, and delivers product features" },
    { label: "QA",             sub: "Validates consistency, accessibility, and quality before release" },
    { label: "Analytics",      sub: "Measures adoption, surfaces usage insights, and informs evolution" },
    { label: "Users",          sub: "Experience the consistency, quality, and reliability the system enables" },
  ];

  const operatingColors = ["#60a5fa","#818cf8","#a78bfa","#c084fc","#a78bfa","#34d399","#f59e0b","#60a5fa"];

  const governanceLayers = [
    { label: "Designer",      sub: "Identifies a pattern, component, or foundation need" },
    { label: "Proposal",      sub: "Documents the contribution with context, use case, and rationale" },
    { label: "Review",        sub: "Design system team evaluates fit, feasibility, and priority" },
    { label: "Validation",    sub: "Accessibility, consistency, and quality checks are performed" },
    { label: "Approval",      sub: "Contribution is approved, refined, and prepared for integration" },
    { label: "Documentation", sub: "Usage guidelines, do/don'ts, and specifications are written" },
    { label: "Release",       sub: "New addition is published with versioning and release notes" },
    { label: "Adoption",      sub: "Teams are notified and supported through the adoption process" },
  ];

  const governanceColors = ["#60a5fa","#818cf8","#a78bfa","#c084fc","#a78bfa","#34d399","#f59e0b","#fb7185"];

  const paramItems = [
    { title: "Master Registry",          desc: "The central catalog of every design parameter in the system — the single source of truth for all decisions.", color: "#a78bfa" },
    { title: "Master Parameter Catalog", desc: "A structured reference document mapping every parameter to its purpose, allowed values, and consuming components.", color: "#818cf8" },
    { title: "Shared Scales",            desc: "Common numeric scales for spacing, type, radius, and elevation — ensuring mathematical consistency across all components.", color: "#60a5fa" },
    { title: "Semantic Style Defs",      desc: "Meaningful aliases that translate raw parameter values into design intent — color-action-primary rather than #7c3aed.", color: "#34d399" },
    { title: "Validation Rules",         desc: "Constraints that ensure parameter combinations remain accessible, brand-compliant, and visually coherent.", color: "#f59e0b" },
    { title: "Parameter Relationships",  desc: "Explicit dependency maps showing how changing one parameter cascades through the system.", color: "#c084fc" },
    { title: "Token Mapping",            desc: "The transformation layer that converts semantic parameter definitions into platform-ready design tokens.", color: "#fb7185" },
    { title: "Component Mapping",        desc: "The final layer connecting tokens to specific component properties — ensuring consistent application across the library.", color: "#60a5fa" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Sticky top bar ── */}
      <div className="fixed top-0 left-0 right-0 z-50 border-b border-border"
        style={{ background: "rgba(9,9,11,0.92)", backdropFilter: "blur(20px)" }}>
        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 h-[1px] transition-all duration-150"
          style={{ width: `${progress}%`, background: "linear-gradient(90deg,#7c3aed,#a78bfa)" }} />
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-4">
          <button onClick={onBack}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors shrink-0"
            style={{ fontFamily: "'Inter',sans-serif" }}>
            <ArrowRight size={12} className="rotate-180" />
            Portfolio
          </button>
          <div className="w-px h-4 bg-border shrink-0" />
          <span className="text-xs font-semibold text-foreground/80 truncate"
            style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
            Enterprise Design System
          </span>
          <div className="ml-auto hidden lg:flex items-center gap-1">
            {EDS_TOC.slice(0, 6).map(t => (
              <button key={t.id} onClick={() => scrollTo(t.id)}
                className="px-2.5 py-1 text-[10px] rounded-lg transition-all duration-200"
                style={{
                  fontFamily: "'JetBrains Mono',monospace",
                  color: active === t.id ? "#a78bfa" : "rgba(236,236,236,0.35)",
                  background: active === t.id ? "rgba(167,139,250,0.08)" : "transparent",
                }}>
                {t.label}
              </button>
            ))}
            <span className="text-muted-foreground/30 text-xs px-1">···</span>
          </div>
          <button className="lg:hidden ml-auto p-1.5 text-muted-foreground hover:text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile TOC dropdown */}
      {menuOpen && (
        <div className="fixed top-14 left-0 right-0 z-40 border-b border-border lg:hidden"
          style={{ background: "rgba(9,9,11,0.97)", backdropFilter: "blur(20px)" }}>
          <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-2 gap-1">
            {EDS_TOC.map(t => (
              <button key={t.id} onClick={() => scrollTo(t.id)}
                className="text-left px-3 py-2 text-xs rounded-lg hover:bg-white/5 transition-colors"
                style={{ color: active === t.id ? "#a78bfa" : "rgba(236,236,236,0.5)", fontFamily: "'Inter',sans-serif" }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Hero ── */}
      <div className="pt-14 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
          <div className="absolute top-0 left-1/4 w-96 h-96"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)", filter: "blur(48px)" }} />
          <div className="absolute bottom-0 right-1/4 w-64 h-64"
            style={{ background: "radial-gradient(circle, rgba(96,165,250,0.07) 0%, transparent 70%)", filter: "blur(40px)" }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 relative">
          <div className="grid grid-cols-12 gap-8 items-start">
            {/* Left: meta */}
            <div className="col-span-12 lg:col-span-5">
              <div className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-border"
                style={{ background: "rgba(167,139,250,0.06)" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#a78bfa" }} />
                <span className="text-[10px] font-medium" style={{ color: "#a78bfa", fontFamily: "'JetBrains Mono',monospace" }}>
                  Case Study · 01 / 04
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.0] text-foreground mb-6"
                style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
                Enterprise Experience<br />
                <span style={{ background: "linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                  Design System
                </span>
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed mb-10"
                style={{ fontFamily: "'Inter',sans-serif" }}>
                Building a parameter-driven, AI-ready design ecosystem that unified enterprise products, accelerated delivery, and established a shared language between design, engineering, and business.
              </p>
              {/* Meta grid */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Role",    value: "UX Design Leader · Design System Architect" },
                  { label: "Focus",   value: "UX Strategy · Enterprise Architecture · Design Systems · AI-Augmented Workflow" },
                  { label: "Scope",   value: "Multi-product Enterprise Platform · Design System · Component Ecosystem · Experience Patterns" },
                  { label: "Outcome", value: "Improved consistency · Better collaboration · Scalable delivery · Future-ready architecture" },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-xl border border-border p-3.5"
                    style={{ background: "rgba(255,255,255,0.02)" }}>
                    <div className="text-[9px] text-muted-foreground/40 mb-1 uppercase tracking-widest"
                      style={{ fontFamily: "'JetBrains Mono',monospace" }}>{label}</div>
                    <div className="text-xs font-medium text-foreground/80"
                      style={{ fontFamily: "'Inter',sans-serif" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right: architecture diagram */}
            <div className="col-span-12 lg:col-span-7 relative" style={{ minHeight: 380 }}>
              <div className="rounded-[20px] border border-border overflow-hidden h-full"
                style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.1) 0%,rgba(9,9,11,0.4) 60%)", minHeight: 380 }}>
                <ArchitectureDiagram />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main layout: TOC + sections ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">

          {/* Sticky TOC — desktop only */}
          <aside className="hidden lg:block col-span-3">
            <div className="sticky top-20 py-8">
              <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-4"
                style={{ fontFamily: "'JetBrains Mono',monospace" }}>Contents</div>
              <nav className="space-y-0.5">
                {EDS_TOC.map(t => (
                  <button key={t.id} onClick={() => scrollTo(t.id)}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs transition-all duration-200 flex items-center gap-2.5 group"
                    style={{
                      fontFamily: "'Inter',sans-serif",
                      color: active === t.id ? "#ececec" : "rgba(236,236,236,0.35)",
                      background: active === t.id ? "rgba(167,139,250,0.07)" : "transparent",
                    }}>
                    <div className="w-1 h-1 rounded-full shrink-0 transition-all duration-200"
                      style={{ background: active === t.id ? "#a78bfa" : "rgba(255,255,255,0.15)" }} />
                    {t.label}
                  </button>
                ))}
              </nav>
              {/* Back CTA */}
              <div className="mt-8 pt-6 border-t border-border">
                <button onClick={onBack}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-muted-foreground/40 hover:text-muted-foreground transition-colors"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  <ArrowRight size={12} className="rotate-180" />
                  Back to Portfolio
                </button>
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="col-span-12 lg:col-span-9 pb-32">

            {/* 01 — The Story */}
            {cs("story", "01", "The Story", (
              <div className="space-y-4">
                {[
                  { heading: "Problem", body: "Enterprise products evolved independently, resulting in inconsistent interfaces, duplicate design effort, fragmented documentation, design debt, and inefficient collaboration between design and engineering." },
                  { heading: "Opportunity", body: "Instead of creating another UI library, establish a scalable design ecosystem capable of supporting multiple products through reusable foundations, shared interaction patterns, governance, AI-assisted workflows, and enterprise-wide collaboration." },
                  { heading: "Transformation", body: "Transition from isolated UI components to a parameter-driven design ecosystem that enables scalability, consistency, accessibility, and long-term product evolution." },
                ].map((block, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="rounded-2xl border border-border p-6 border-l-2"
                    style={{ background: "rgba(255,255,255,0.02)", borderLeftColor: accent }}>
                    <div className="text-[10px] font-medium uppercase tracking-widest mb-2"
                      style={{ color: accent, fontFamily: "'JetBrains Mono',monospace" }}>{block.heading}</div>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed"
                      style={{ fontFamily: "'Inter',sans-serif" }}>{block.body}</p>
                  </motion.div>
                ))}
                {/* Vision pull quote */}
                <div className="rounded-[20px] border border-border p-8 md:p-12 relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.07) 0%,rgba(17,17,20,0) 60%)" }}>
                  <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: "linear-gradient(90deg,transparent,rgba(167,139,250,0.4),transparent)" }} />
                  <div className="text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-4"
                    style={{ fontFamily: "'JetBrains Mono',monospace" }}>Vision</div>
                  <blockquote className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground/90 leading-[1.15] mb-4"
                    style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
                    "One Design Language. Infinite Enterprise Experiences."
                  </blockquote>
                  <p className="text-sm text-muted-foreground max-w-xl leading-relaxed"
                    style={{ fontFamily: "'Inter',sans-serif" }}>
                    Every product should feel connected while remaining flexible enough to support unique business requirements.
                  </p>
                </div>
              </div>
            ))}

            {/* 02 — Design Philosophy */}
            {cs("philosophy", "02", "Design Philosophy", (
              <div className="rounded-[20px] border border-border p-8 md:p-12 relative overflow-hidden"
                style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.05) 0%,rgba(17,17,20,0) 70%)" }}>
                <div className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: "linear-gradient(90deg,transparent,rgba(167,139,250,0.3),transparent)" }} />
                <p className="text-2xl md:text-3xl font-bold text-foreground/90 leading-tight mb-8"
                  style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
                  "Design isn't about creating components. It's about creating systems that empower teams to build consistently, confidently, and at scale."
                </p>
                <div className="space-y-4 max-w-2xl">
                  <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily: "'Inter',sans-serif" }}>
                    A design system is not a deliverable — it is an organizational capability. Its value is not measured in the number of components shipped, but in the consistency it creates, the time it saves, and the confidence it gives to every team that builds with it.
                  </p>
                  <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily: "'Inter',sans-serif" }}>
                    This philosophy guided every decision — from how tokens were named, to how governance was structured, to how AI was integrated. The system exists to reduce friction, not to add constraints. It exists to create space for the work that matters most.
                  </p>
                </div>
              </div>
            ))}

            {/* 03 — UX Framework */}
            {cs("framework", "03", "Enterprise UX Framework", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  The enterprise UX framework defines the full hierarchy of design decisions — from strategic vision to the products users experience. Every layer has a clear role and a clear relationship to the layers above and below it.
                </p>
                <div className="relative">
                  <div className="absolute left-[19px] top-4 bottom-4 w-px bg-border hidden sm:block" />
                  <div className="space-y-2">
                    {frameworkLayers.map((layer, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                        className="sm:flex gap-5 items-start">
                        <div className="hidden sm:flex w-10 h-10 rounded-full border border-border shrink-0 items-center justify-center relative z-10"
                          style={{ background: "#09090b", borderColor: layerColors[i] + "40" }}>
                          <div className="w-2.5 h-2.5 rounded-full" style={{ background: layerColors[i] }} />
                        </div>
                        <div className="flex-1 rounded-2xl border border-border p-4 hover:border-white/14 transition-colors"
                          style={{ background: "rgba(255,255,255,0.02)" }}>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-sm font-semibold text-foreground/85"
                              style={{ color: layerColors[i], fontFamily: "'Bricolage Grotesque',sans-serif" }}>{layer.label}</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground/55 leading-relaxed"
                            style={{ fontFamily: "'Inter',sans-serif" }}>{layer.sub}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* 04 — Design Principles */}
            {cs("principles", "04", "Design Principles", (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {EDS_PRINCIPLES_NEW.map((p, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                    className="rounded-2xl border border-border p-6 hover:border-white/14 transition-all duration-300 group"
                    style={{ background: "rgba(255,255,255,0.02)" }}>
                    <div className="w-9 h-9 rounded-xl border border-border flex items-center justify-center mb-4"
                      style={{ background: "rgba(167,139,250,0.07)" }}>
                      <p.icon size={15} style={{ color: accent }} />
                    </div>
                    <h4 className="text-sm font-bold text-foreground mb-2"
                      style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{p.title}</h4>
                    <p className="text-xs text-muted-foreground/60 leading-relaxed"
                      style={{ fontFamily: "'Inter',sans-serif" }}>{p.desc}</p>
                  </motion.div>
                ))}
              </div>
            ))}

            {/* 05 — Foundations */}
            {cs("foundations", "05", "Foundations", (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {EDS_FOUNDATIONS_NEW.map((f, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
                    style={{ background: "rgba(255,255,255,0.02)" }}>
                    <div className="text-2xl mb-3 text-foreground/30" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{f.icon}</div>
                    <div className="text-sm font-bold text-foreground/85 mb-0.5"
                      style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{f.label}</div>
                    <div className="text-[10px] mb-2" style={{ color: accent, fontFamily: "'JetBrains Mono',monospace" }}>{f.detail}</div>
                    <p className="text-[11px] text-muted-foreground/50 leading-relaxed"
                      style={{ fontFamily: "'Inter',sans-serif" }}>{f.sub}</p>
                  </motion.div>
                ))}
              </div>
            ))}

            {/* 06 — Parameter-Driven Design */}
            {cs("parameters", "06", "Parameter-Driven Design", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  The parameter-driven architecture is what separates this design system from a component library. Every design decision flows through a structured hierarchy of parameters — from master registry values to component-level tokens.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                  {paramItems.map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                      className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="w-2 h-2 rounded-full mb-3" style={{ background: item.color }} />
                      <h4 className="text-sm font-bold text-foreground/85 mb-2"
                        style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{item.title}</h4>
                      <p className="text-xs text-muted-foreground/55 leading-relaxed"
                        style={{ fontFamily: "'Inter',sans-serif" }}>{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="rounded-2xl border border-border p-6"
                  style={{ background: "rgba(167,139,250,0.04)", borderColor: accent + "25" }}>
                  <p className="text-sm text-foreground/70 leading-relaxed"
                    style={{ fontFamily: "'Inter',sans-serif" }}>
                    This parameterization enables multi-brand support, theme switching, and future platform expansion without architectural rebuilds.
                  </p>
                </div>
              </div>
            ))}

            {/* 07 — Design Tokens */}
            {cs("tokens", "07", "Design Tokens", (
              <div>
                <TokenFlowBlock />
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { type: "Primitive Tokens",  color: "#6b6b7a", desc: "Raw values — colors, sizes, weights. Never used directly in components.", ex: "--violet-500: #7c3aed" },
                    { type: "Semantic Tokens",   color: "#818cf8", desc: "Intent aliases — action, surface, text, border. Map primitives to purpose.", ex: "--color-action-primary" },
                    { type: "Component Tokens",  color: "#60a5fa", desc: "Component-specific properties that consume semantic tokens.", ex: "--button-bg" },
                    { type: "Brand Tokens",      color: "#a78bfa", desc: "Brand-specific overrides that apply a distinct visual identity.", ex: "--brand-primary" },
                    { type: "Theme Tokens",      color: "#34d399", desc: "Mode-specific values for light, dark, and high-contrast themes.", ex: "--surface-default" },
                  ].map((t, i) => (
                    <div key={i} className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="text-[10px] font-medium mb-2" style={{ color: t.color, fontFamily: "'JetBrains Mono',monospace" }}>{t.type}</div>
                      <p className="text-xs text-muted-foreground/60 leading-relaxed mb-3" style={{ fontFamily: "'Inter',sans-serif" }}>{t.desc}</p>
                      <code className="text-[10px]" style={{ color: "rgba(52,211,153,0.7)", fontFamily: "'JetBrains Mono',monospace" }}>{t.ex}</code>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* 08 — Figma Variables */}
            {cs("variables", "08", "Figma Variables", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  Figma Variables serve as the live bridge between design intent and implementation reality. Variables are organized into collections — Primitive, Semantic, Component — with modes for themes, brands, and responsive breakpoints.
                </p>
                <FigmaVariablesVisual />
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Primitive Variables","Semantic Variables","Modes","Themes","Responsive Variables","Brand Support"].map(chip => (
                    <span key={chip} className="px-3 py-1.5 text-[10px] rounded-full border border-border text-muted-foreground/60"
                      style={{ fontFamily: "'JetBrains Mono',monospace" }}>{chip}</span>
                  ))}
                </div>
              </div>
            ))}

            {/* 09 — Component Ecosystem */}
            {cs("ecosystem", "09", "Component Ecosystem", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  The component ecosystem is organized by function, not atomic complexity. Each category serves a distinct purpose in enterprise product development.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EDS_COMPONENT_ECOSYSTEM.map((c, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                      className="rounded-2xl border border-border p-5 hover:border-white/14 transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="w-2 h-2 rounded-full mb-3" style={{ background: c.color }} />
                      <div className="text-sm font-bold text-foreground/85 mb-2"
                        style={{ color: c.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{c.cat}</div>
                      <p className="text-xs text-muted-foreground/55 leading-relaxed"
                        style={{ fontFamily: "'Inter',sans-serif" }}>{c.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {/* 10 — Experience Patterns */}
            {cs("patterns", "10", "Experience Patterns", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  Patterns document repeatable, validated solutions to common enterprise design challenges. They reduce design debt and accelerate consistent delivery across teams.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EDS_EXPERIENCE_PATTERNS.map((p, i) => (
                    <div key={i} className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold"
                          style={{ background: "rgba(167,139,250,0.1)", color: accent, fontFamily: "'JetBrains Mono',monospace" }}>
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <h4 className="text-sm font-bold text-foreground/85"
                          style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{p.name}</h4>
                      </div>
                      <p className="text-xs text-muted-foreground/55 leading-relaxed"
                        style={{ fontFamily: "'Inter',sans-serif" }}>{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* 11 — Operating Model */}
            {cs("model", "11", "Operating Model", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  The Design System sits at the center of the product organization — connecting business strategy to user experience through a structured operating model.
                </p>
                <div className="relative">
                  <div className="absolute left-[19px] top-4 bottom-4 w-px bg-border hidden sm:block" />
                  <div className="space-y-2">
                    {operatingLayers.map((layer, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                        className="sm:flex gap-5 items-start">
                        <div className="hidden sm:flex w-10 h-10 rounded-full border border-border shrink-0 items-center justify-center relative z-10"
                          style={{ background: "#09090b", borderColor: operatingColors[i] + "40" }}>
                          <div className="w-2.5 h-2.5 rounded-full" style={{ background: operatingColors[i] }} />
                        </div>
                        <div className="flex-1 rounded-2xl border border-border p-4 hover:border-white/14 transition-colors"
                          style={{ background: "rgba(255,255,255,0.02)" }}>
                          <div className="text-sm font-semibold mb-1"
                            style={{ color: operatingColors[i], fontFamily: "'Bricolage Grotesque',sans-serif" }}>{layer.label}</div>
                          <p className="text-[11px] text-muted-foreground/55 leading-relaxed"
                            style={{ fontFamily: "'Inter',sans-serif" }}>{layer.sub}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 rounded-2xl border border-border p-6"
                  style={{ background: "rgba(167,139,250,0.04)", borderColor: accent + "25" }}>
                  <p className="text-sm text-foreground/70 leading-relaxed"
                    style={{ fontFamily: "'Inter',sans-serif" }}>
                    The Design System becomes an organizational capability — not a design deliverable. Every layer of the product organization relies on its foundations.
                  </p>
                </div>
              </div>
            ))}

            {/* 12 — Governance */}
            {cs("governance", "12", "Governance", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  Quality governance is what enables a design system to grow without degrading. The contribution workflow ensures every addition meets the system's standards before joining the shared foundation.
                </p>
                <div className="relative">
                  <div className="absolute left-[19px] top-4 bottom-4 w-px bg-border hidden sm:block" />
                  <div className="space-y-2">
                    {governanceLayers.map((layer, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                        className="sm:flex gap-5 items-start">
                        <div className="hidden sm:flex w-10 h-10 rounded-full border border-border shrink-0 items-center justify-center relative z-10"
                          style={{ background: "#09090b", borderColor: governanceColors[i] + "40" }}>
                          <div className="w-2.5 h-2.5 rounded-full" style={{ background: governanceColors[i] }} />
                        </div>
                        <div className="flex-1 rounded-2xl border border-border p-4 hover:border-white/14 transition-colors"
                          style={{ background: "rgba(255,255,255,0.02)" }}>
                          <div className="text-sm font-semibold mb-1"
                            style={{ color: governanceColors[i], fontFamily: "'Bricolage Grotesque',sans-serif" }}>{layer.label}</div>
                          <p className="text-[11px] text-muted-foreground/55 leading-relaxed"
                            style={{ fontFamily: "'Inter',sans-serif" }}>{layer.sub}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* 13 — AI-Augmented Design System */}
            {cs("ai", "13", "AI-Augmented Design System", (
              <div>
                <div className="rounded-2xl border border-border p-6 mb-8"
                  style={{ background: "rgba(167,139,250,0.04)", borderColor: accent + "25" }}>
                  <p className="text-sm text-foreground/80 leading-relaxed"
                    style={{ fontFamily: "'Inter',sans-serif" }}>
                    AI accelerates the mechanical work — naming, documenting, auditing, and communicating — freeing the design system team to focus on architecture, governance, and product strategy.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {EDS_AI_CAPABILITIES.map((cap, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                      className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="w-2 h-2 rounded-full mb-3" style={{ background: accent }} />
                      <h4 className="text-sm font-bold text-foreground/85 mb-2"
                        style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{cap.title}</h4>
                      <p className="text-xs text-muted-foreground/55 leading-relaxed"
                        style={{ fontFamily: "'Inter',sans-serif" }}>{cap.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {/* 14 — Developer Experience */}
            {cs("devex", "14", "Developer Experience", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  The design system reduces the distance between design intent and engineering implementation. Every token, component, and pattern ships with clear specifications, automated handoff, and living documentation.
                </p>
                <HandoffPipeline />
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {["Figma Variables","Design Tokens","JSON","Component Library","Developers","Enterprise Applications"].map((stage, i) => (
                    <div key={i} className="rounded-xl border border-border p-3 text-center"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="text-[10px] font-medium text-foreground/70 leading-snug"
                        style={{ fontFamily: "'JetBrains Mono',monospace" }}>{stage}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* 15 — Business Impact */}
            {cs("impact", "15", "Business Impact", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  The Enterprise Experience Design System delivered organizational outcomes that extended far beyond visual consistency.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EDS_IMPACT_NEW.map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                      className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors flex gap-4"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="w-2.5 h-2.5 rounded-full shrink-0 mt-1.5" style={{ background: item.color }} />
                      <div>
                        <div className="text-sm font-bold text-foreground/85 mb-1.5"
                          style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{item.label}</div>
                        <p className="text-xs text-muted-foreground/55 leading-relaxed"
                          style={{ fontFamily: "'Inter',sans-serif" }}>{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {/* 16 — Lessons Learned */}
            {cs("lessons", "16", "Lessons Learned", (
              <div className="space-y-4">
                {EDS_LESSONS_NEW.map((l, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="grid grid-cols-12 gap-5 rounded-2xl border border-border p-6 hover:border-white/14 transition-colors"
                    style={{ background: "rgba(255,255,255,0.02)" }}>
                    <div className="col-span-1">
                      <span className="text-sm font-bold"
                        style={{ color: accent, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{l.n}</span>
                    </div>
                    <div className="col-span-11">
                      <h4 className="text-sm font-bold text-foreground/90 mb-2"
                        style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{l.title}</h4>
                      <p className="text-xs text-muted-foreground/60 leading-relaxed"
                        style={{ fontFamily: "'Inter',sans-serif" }}>{l.body}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}

            {/* 17 — Future Vision */}
            {cs("vision", "17", "Future Vision", (
              <div>
                <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  The Design System is a living product. Its future roadmap extends its influence across more brands, more platforms, and more intelligent workflows.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {EDS_VISION.map((v, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                      className="rounded-2xl border border-border p-6 hover:border-white/14 transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="w-2 h-2 rounded-full mb-4" style={{ background: v.color }} />
                      <h4 className="text-sm font-bold text-foreground/85 mb-2"
                        style={{ color: v.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{v.title}</h4>
                      <p className="text-xs text-muted-foreground/55 leading-relaxed"
                        style={{ fontFamily: "'Inter',sans-serif" }}>{v.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {/* 18 — Final Reflection */}
            {cs("reflection", "18", "Final Reflection", (
              <div>
                <div className="rounded-[20px] border border-border p-8 md:p-12 relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.07) 0%,rgba(17,17,20,0) 60%)" }}>
                  <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: "linear-gradient(90deg,transparent,rgba(167,139,250,0.4),transparent)" }} />
                  <blockquote className="text-xl md:text-2xl font-bold text-foreground/85 leading-[1.4] mb-0"
                    style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
                    "The greatest achievement of this project was never the number of components created. It was establishing a shared language that empowered designers, engineers, product teams, and business stakeholders to collaborate with confidence. The Enterprise Experience Design System became more than a design asset — it became the foundation for building scalable digital products."
                  </blockquote>
                </div>

                {/* Footer CTA row */}
                <div className="mt-16 pt-12 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div />
                  <div className="flex gap-3 shrink-0">
                    <button onClick={onBack}
                      className="px-5 py-2.5 rounded-xl text-sm border border-border text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
                      style={{ fontFamily: "'Inter',sans-serif" }}>
                      ← Back to Portfolio
                    </button>
                    <button onClick={onBack}
                      className="px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90"
                      style={{ background: "linear-gradient(135deg,#a78bfa,#7c3aed)", fontFamily: "'Inter',sans-serif", boxShadow: "0 4px 16px rgba(124,58,237,0.3)" }}>
                      Next Case Study: ARCONE Enterprise Platform →
                    </button>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </div>
  );
}

export function CS({ id, n, label, children, accent = "#a78bfa" }: { id: string; n: string; label: string; children: React.ReactNode; accent?: string }) {
  return (
    <section id={`cs-${id}`} className="py-20 border-t border-border">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="text-xs font-medium shrink-0" style={{ color: accent, fontFamily: "'JetBrains Mono',monospace" }}>{n}</span>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{label}</h2>
      </div>
      {children}
    </section>
  );
}

export function BaseCaseStudy({ onBack, num, accentColor, title, titleHighlight, description, toc, meta, heroVisual, children }: {
  onBack: () => void; num: string; accentColor: string; title: string; titleHighlight: string;
  description: string; toc: { id: string; label: string }[]; meta: { label: string; value: string }[];
  heroVisual: React.ReactNode; children: React.ReactNode;
}) {
  const progress = useScrollProgress();
  const active = useActiveSectionBase(toc.map(t => t.id), "cs-");
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id: string) => { document.getElementById(`cs-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }); setMenuOpen(false); };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky bar */}
      <div className="fixed top-0 left-0 right-0 z-50 border-b border-border" style={{ background: "rgba(9,9,11,0.92)", backdropFilter: "blur(20px)" }}>
        <div className="absolute bottom-0 left-0 h-[1px] transition-all duration-150"
          style={{ width: `${progress}%`, background: `linear-gradient(90deg,${accentColor}88,${accentColor})` }} />
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-4">
          <button onClick={onBack} className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors shrink-0" style={{ fontFamily: "'Inter',sans-serif" }}>
            <ArrowRight size={12} className="rotate-180" />Portfolio
          </button>
          <div className="w-px h-4 bg-border shrink-0" />
          <span className="text-xs font-semibold text-foreground/80 truncate" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{title} {titleHighlight}</span>
          <div className="ml-auto hidden lg:flex items-center gap-1">
            {toc.slice(0, 5).map(t => (
              <button key={t.id} onClick={() => scrollTo(t.id)} className="px-2.5 py-1 text-[10px] rounded-lg transition-all duration-200"
                style={{ fontFamily: "'JetBrains Mono',monospace", color: active === t.id ? accentColor : "rgba(236,236,236,0.35)", background: active === t.id ? `${accentColor}12` : "transparent" }}>
                {t.label}
              </button>
            ))}
            <span className="text-muted-foreground/30 text-xs px-1">···</span>
          </div>
          <button className="lg:hidden ml-auto p-1.5 text-muted-foreground" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={16} /> : <Menu size={16} />}</button>
        </div>
      </div>
      {menuOpen && (
        <div className="fixed top-14 left-0 right-0 z-40 border-b border-border lg:hidden" style={{ background: "rgba(9,9,11,0.97)", backdropFilter: "blur(20px)" }}>
          <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-2 gap-1">
            {toc.map(t => (
              <button key={t.id} onClick={() => scrollTo(t.id)} className="text-left px-3 py-2 text-xs rounded-lg hover:bg-white/5 transition-colors"
                style={{ color: active === t.id ? accentColor : "rgba(236,236,236,0.5)", fontFamily: "'Inter',sans-serif" }}>{t.label}</button>
            ))}
          </div>
        </div>
      )}
      {/* Hero */}
      <div className="pt-14 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
          <div className="absolute top-0 left-1/4 w-80 h-80" style={{ background: `radial-gradient(circle, ${accentColor}15 0%, transparent 70%)`, filter: "blur(48px)" }} />
          <div className="absolute bottom-0 right-1/4 w-60 h-60" style={{ background: `radial-gradient(circle, ${accentColor}08 0%, transparent 70%)`, filter: "blur(40px)" }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 relative">
          <div className="grid grid-cols-12 gap-8 items-start">
            <div className="col-span-12 lg:col-span-5">
              <div className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-border" style={{ background: `${accentColor}0a` }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: accentColor }} />
                <span className="text-[10px] font-medium" style={{ color: accentColor, fontFamily: "'JetBrains Mono',monospace" }}>Case Study · {num} / 04</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.02] text-foreground mb-4" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
                {title}<br />
                <span style={{ background: `linear-gradient(135deg,${accentColor},${accentColor}88)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{titleHighlight}</span>
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8" style={{ fontFamily: "'Inter',sans-serif" }}>{description}</p>
              <div className="grid grid-cols-2 gap-2.5">
                {meta.map(({ label, value }) => (
                  <div key={label} className="rounded-xl border border-border p-3" style={{ background: "rgba(255,255,255,0.02)" }}>
                    <div className="text-[9px] text-muted-foreground/40 mb-1 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{label}</div>
                    <div className="text-xs font-medium text-foreground/80" style={{ fontFamily: "'Inter',sans-serif" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 relative" style={{ minHeight: 320 }}>
              <div className="rounded-[20px] border border-border overflow-hidden" style={{ background: `linear-gradient(135deg,${accentColor}10 0%,rgba(9,9,11,0.5) 60%)`, minHeight: 320 }}>
                {heroVisual}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* TOC + Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <aside className="hidden lg:block col-span-3">
            <div className="sticky top-20 py-8">
              <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-4" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Contents</div>
              <nav className="space-y-0.5">
                {toc.map(t => (
                  <button key={t.id} onClick={() => scrollTo(t.id)} className="w-full text-left px-3 py-2 rounded-lg text-xs transition-all duration-200 flex items-center gap-2.5"
                    style={{ fontFamily: "'Inter',sans-serif", color: active === t.id ? "#ececec" : "rgba(236,236,236,0.35)", background: active === t.id ? `${accentColor}0c` : "transparent" }}>
                    <div className="w-1 h-1 rounded-full shrink-0 transition-colors duration-200" style={{ background: active === t.id ? accentColor : "rgba(255,255,255,0.15)" }} />
                    {t.label}
                  </button>
                ))}
              </nav>
              <div className="mt-8 pt-6 border-t border-border">
                <button onClick={onBack} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-muted-foreground/40 hover:text-muted-foreground transition-colors" style={{ fontFamily: "'Inter',sans-serif" }}>
                  <ArrowRight size={12} className="rotate-180" />Back to Portfolio
                </button>
              </div>
            </div>
          </aside>
          <div className="col-span-12 lg:col-span-9 pb-32">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════
   CASE STUDY 02 — ARCONE Enterprise Platform
════════════════════════════════════════════ */

const ARCONE_TOC = [
  { id: "overview",      label: "Project Overview" },
  { id: "context",       label: "Business Context" },
  { id: "vision",        label: "Platform Vision" },
  { id: "challenges",    label: "Business Challenges" },
  { id: "users",         label: "Target Users" },
  { id: "strategy",      label: "UX Strategy" },
  { id: "architecture",  label: "Platform Architecture" },
  { id: "experience360", label: "Experience 360" },
  { id: "datahub",       label: "Ocular AI DataHub" },
  { id: "ai",            label: "AI Integration" },
  { id: "collaboration", label: "Collaboration" },
  { id: "decisions",     label: "Design Decisions" },
  { id: "outcomes",      label: "Business Outcomes" },
  { id: "reflection",    label: "Reflection" },
  { id: "designsystem",  label: "Design System" },
];

/* ── ARCONE Ecosystem Architecture Diagram ── */
function ARCONEEcosystem() {
  const layers = [
    { label: "Customers",              sub: "Residential · Commercial · Enterprise",                     color: "#60a5fa", rgb: "96,165,250" },
    { label: "Experience 360",         sub: "Customer Portal · Billing · Outages · Service Requests",   color: "#818cf8", rgb: "129,140,248" },
    { label: "Customer Operations",    sub: "Agent Portal · Work Orders · Scheduling · Dashboards",     color: "#a78bfa", rgb: "167,139,250" },
    { label: "AI Intelligence Layer",  sub: "Semantic Search · Recommendations · Intelligent Insights", color: "#c084fc", rgb: "192,132,252" },
    { label: "Ocular AI DataHub",      sub: "Documents · Datasets · Knowledge Base · Metadata",        color: "#818cf8", rgb: "129,140,248" },
    { label: "Enterprise Knowledge",   sub: "Governance · Search · Contextual Linking",                  color: "#60a5fa", rgb: "96,165,250" },
    { label: "Business Intelligence",  sub: "Analytics · Reporting · Insights · Decisions",             color: "#34d399", rgb: "52,211,153" },
    { label: "Enterprise Users",       sub: "Knowledge Managers · Data Analysts · Business Leaders",    color: "#f59e0b", rgb: "245,158,11" },
  ];
  return (
    <div className="rounded-[20px] border border-border overflow-hidden" style={{ background: "#0d0d10" }}>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage:"linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize:"36px 36px" }} />
      <div className="relative p-6 lg:p-8">
        <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-6" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
          ARCONE Enterprise Platform · Ecosystem Architecture
        </div>
        <div className="space-y-2">
          {layers.map((layer, i) => (
            <motion.div key={i} initial={{ opacity:0, x:-10 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:i*0.06 }}
              className="flex items-center gap-4">
              <div className="flex flex-col items-center" style={{ minWidth:12 }}>
                {i > 0 && <div className="w-px h-3 mb-1" style={{ background:`rgba(${layer.rgb},0.4)` }} />}
                <div className="w-3 h-3 rounded-full" style={{ background:layer.color, boxShadow:`0 0 8px ${layer.color}50` }} />
              </div>
              <div className="flex-1 rounded-xl border p-3.5"
                style={{ borderColor:`rgba(${layer.rgb},0.25)`, background:`rgba(${layer.rgb},0.05)` }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="text-sm font-bold" style={{ color:layer.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{layer.label}</span>
                  <span className="hidden sm:block text-muted-foreground/20">·</span>
                  <span className="text-[10px] text-muted-foreground/50" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{layer.sub}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── ARCONE Platform Architecture ── */
function ARCONEArchitecture() {
  const modules = [
    {
      label: "Experience 360", color: "#60a5fa", rgb:"96,165,250",
      items: ["Customer Portal","Billing & Payments","Usage History","Outage Tracking","Service Requests","Notifications"],
    },
    {
      label: "Operations Portal", color: "#818cf8", rgb:"129,140,248",
      items: ["Agent Portal","Work Orders","Scheduling","Dashboards","Case Management"],
    },
    {
      label: "Ocular AI DataHub", color: "#a78bfa", rgb:"167,139,250",
      items: ["Documents Repository","Dataset Catalog","Knowledge Base","Metadata","Governance"],
    },
    {
      label: "AI Layer", color: "#c084fc", rgb:"192,132,252",
      items: ["Semantic Search","Intelligent Recommendations","Contextual Insights","Smart Notifications"],
    },
    {
      label: "Enterprise Design System", color: "#34d399", rgb:"52,211,153",
      items: ["Shared Components","Design Tokens","Interaction Patterns","Governance","Documentation"],
    },
  ];
  return (
    <div className="rounded-[20px] border border-border overflow-hidden" style={{ background:"#0d0d10" }}>
      <div className="relative p-6 lg:p-8">
        <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
          Platform Architecture
        </div>
        <div className="text-sm font-bold text-foreground/80 mb-6" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
          ARCONE Enterprise Platform
        </div>
        <div className="flex flex-col gap-1">
          {modules.map((m, i) => (
            <motion.div key={i} initial={{ opacity:0, y:8 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.08 }}>
              {i > 0 && (
                <div className="flex justify-center my-1">
                  <div className="w-px h-4" style={{ background:`rgba(${m.rgb},0.4)` }} />
                </div>
              )}
              <div className="rounded-xl border p-4" style={{ borderColor:`rgba(${m.rgb},0.3)`, background:`rgba(${m.rgb},0.06)` }}>
                <div className="text-xs font-bold mb-3" style={{ color:m.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{m.label}</div>
                <div className="flex flex-wrap gap-1.5">
                  {m.items.map(item => (
                    <span key={item} className="text-[9px] px-2 py-0.5 rounded-md border" style={{ color:`rgba(${m.rgb},0.8)`, borderColor:`rgba(${m.rgb},0.2)`, background:`rgba(${m.rgb},0.08)`, fontFamily:"'JetBrains Mono',monospace" }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ARCONEPersonasGrid() {
  const personas = [
    { initials:"RC", role:"Residential Customer",       color:"#60a5fa", rgb:"96,165,250",   goals:["Manage account online","View and pay bills","Track outages and service requests"],      pains:["Must call for simple tasks","Confusing billing information"],           success:"Self-serve 80% of account tasks independently" },
    { initials:"CC", role:"Commercial Customer",         color:"#818cf8", rgb:"129,140,248",  goals:["Manage multiple accounts","Monitor energy usage","Streamline service requests"],         pains:["Manual processes","Lack of unified account view"],                    success:"Consolidated account management in one place" },
    { initials:"CS", role:"Customer Service Rep",        color:"#a78bfa", rgb:"167,139,250",  goals:["Resolve issues quickly","Access accurate customer data","Log and track cases"],           pains:["Multiple disconnected systems","Slow information retrieval"],          success:"Reduce average call handling time by 30%" },
    { initials:"FO", role:"Field Operations Engineer",   color:"#c084fc", rgb:"192,132,252",  goals:["View work orders","Access scheduling","Update job status in real time"],                  pains:["Manual scheduling","No mobile-friendly workflows"],                   success:"Complete field tasks without calling the office" },
    { initials:"KM", role:"Knowledge Manager",           color:"#34d399", rgb:"52,211,153",   goals:["Organise enterprise documents","Ensure content governance","Enable easy discovery"],      pains:["Scattered documents across systems","No version control"],             success:"Single trusted source for all enterprise knowledge" },
    { initials:"DA", role:"Data Analyst",                color:"#f59e0b", rgb:"245,158,11",   goals:["Access datasets quickly","Generate reports","Identify patterns and insights"],            pains:["Siloed data sources","No unified search or catalog"],                  success:"Find and use enterprise datasets in minutes, not days" },
    { initials:"EA", role:"Enterprise Administrator",    color:"#fb7185", rgb:"251,113,133",  goals:["Manage user access","Govern platform usage","Monitor system health"],                    pains:["Limited visibility","Manual access management"],                      success:"Centralised governance and compliance across the platform" },
    { initials:"BL", role:"Business Leader",             color:"#818cf8", rgb:"129,140,248",  goals:["Strategic oversight","ROI visibility","Fast decision making"],                           pains:["Slow reporting","No unified view of operations and customers"],       success:"Executive-level insights from a single dashboard" },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {personas.map((p, i) => (
        <motion.div key={i} initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.06 }}
          className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
          style={{ background:`rgba(${p.rgb},0.04)` }}>
          <div className="w-9 h-9 rounded-xl mb-3 flex items-center justify-center text-xs font-bold"
            style={{ background:`rgba(${p.rgb},0.15)`, color:p.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.initials}</div>
          <div className="text-xs font-bold text-foreground/85 mb-3" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.role}</div>
          <div className="mb-2">
            <div className="text-[8px] text-muted-foreground/40 uppercase tracking-widest mb-1.5" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Goals</div>
            {p.goals.map(g => <div key={g} className="flex items-start gap-1.5 text-[10px] text-muted-foreground/55 mb-1" style={{ fontFamily:"'Inter',sans-serif" }}><div className="w-1 h-1 rounded-full shrink-0 mt-1.5" style={{ background:p.color }} />{g}</div>)}
          </div>
          <div className="mb-2 pt-2 border-t border-border">
            <div className="text-[8px] text-muted-foreground/40 uppercase tracking-widest mb-1.5" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Pain Points</div>
            {p.pains.map(g => <div key={g} className="flex items-start gap-1.5 text-[10px] text-muted-foreground/45 mb-1" style={{ fontFamily:"'Inter',sans-serif" }}><div className="w-1 h-1 rounded-full shrink-0 mt-1.5 bg-red-400/50" />{g}</div>)}
          </div>
          <div className="pt-2 border-t border-border">
            <div className="text-[8px] text-muted-foreground/40 uppercase tracking-widest mb-1" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Success</div>
            <div className="text-[9px] leading-snug" style={{ color:p.color, fontFamily:"'JetBrains Mono',monospace" }}>{p.success}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Keep export for backward compat
export function ARCONEPersonas() {
  const personas = [
    { name: "Sarah Kim", role: "Head of Analytics", org: "Enterprise · 12yr tenure", goals: ["Deep ad-hoc exploration", "Custom SQL when needed", "Export to BI tools"], pains: ["Slow query builder", "No collaboration features"], color: "#60a5fa" },
    { name: "Marcus Torres", role: "Product Director", org: "Business · Non-technical", goals: ["Weekly revenue snapshots", "Self-serve insights", "No IT dependency"], pains: ["SQL barrier", "12-step process for one chart"], color: "#a78bfa" },
    { name: "Dev Patel", role: "Platform Architect", org: "Engineering · Security focus", goals: ["Role-based access control", "Performance governance", "Audit trails"], pains: ["No admin visibility", "Shadow data exports"], color: "#34d399" },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {personas.map((p, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
          className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
          style={{ background: `rgba(${p.color === "#60a5fa" ? "96,165,250" : p.color === "#a78bfa" ? "167,139,250" : "52,211,153"},0.05)` }}>
          <div className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center text-sm font-bold" style={{ background: `${p.color}20`, color: p.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>
            {p.name.split(" ").map(n => n[0]).join("")}
          </div>
          <div className="text-sm font-bold text-foreground/85 mb-0.5" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{p.name}</div>
          <div className="text-[10px] mb-0.5" style={{ color: p.color, fontFamily: "'JetBrains Mono',monospace" }}>{p.role}</div>
          <div className="text-[9px] text-muted-foreground/40 mb-4" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{p.org}</div>
          <div className="mb-3">
            <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Goals</div>
            {p.goals.map(g => <div key={g} className="flex items-center gap-2 text-xs text-muted-foreground/60 mb-1" style={{ fontFamily: "'Inter',sans-serif" }}><div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: p.color }} />{g}</div>)}
          </div>
          <div className="pt-3 border-t border-border">
            <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Pain Points</div>
            {p.pains.map(g => <div key={g} className="flex items-center gap-2 text-xs text-muted-foreground/50 mb-1" style={{ fontFamily: "'Inter',sans-serif" }}><div className="w-1.5 h-1.5 rounded-full shrink-0 bg-red-400/50" />{g}</div>)}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function ARCONEIADiagram() {
  const areas = [
    { label: "Home", sub: ["Overview","Pinned Reports","Recent","Announcements"], color: "#60a5fa" },
    { label: "Analytics", sub: ["Query Builder","Saved Queries","Scheduled Reports","Templates"], color: "#a78bfa" },
    { label: "Dashboards", sub: ["My Dashboards","Shared","Team","Published"], color: "#34d399" },
    { label: "Alerts", sub: ["Active Alerts","Alert Rules","History","Integrations"], color: "#f59e0b" },
    { label: "Settings", sub: ["Users & Roles","Data Sources","API Keys","Audit Log"], color: "#fb7185" },
  ];
  return (
    <div className="rounded-[20px] border border-border p-6" style={{ background: "#0d0d10" }}>
      <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-5" style={{ fontFamily: "'JetBrains Mono',monospace" }}>ARCONE Information Architecture · v2.0</div>
      {/* Top level */}
      <div className="grid grid-cols-5 gap-2 mb-3">
        {areas.map(a => (
          <div key={a.label} className="rounded-xl border py-2.5 text-center" style={{ borderColor: `${a.color}35`, background: `${a.color}08` }}>
            <div className="text-xs font-bold" style={{ color: a.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{a.label}</div>
          </div>
        ))}
      </div>
      {/* Connector */}
      <div className="grid grid-cols-5 gap-2 mb-1">
        {areas.map(a => <div key={a.label} className="flex justify-center"><div className="w-px h-4" style={{ background: `${a.color}30` }} /></div>)}
      </div>
      {/* Second level */}
      <div className="grid grid-cols-5 gap-2">
        {areas.map(a => (
          <div key={a.label} className="rounded-xl border border-border py-2 px-2 space-y-1.5" style={{ background: "rgba(255,255,255,0.02)" }}>
            {a.sub.map(s => <div key={s} className="text-[9px] text-muted-foreground/50 truncate" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{s}</div>)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ARCONEDashboard() {
  return (
    <div className="rounded-[20px] border border-border overflow-hidden" style={{ background: "#0d0d10" }}>
      <div className="flex items-center gap-3 px-5 py-3 border-b border-border" style={{ background: "#111114" }}>
        <div className="w-3 h-3 rounded-full" style={{ background: "#60a5fa" }} />
        <span className="text-[10px] text-foreground/50" style={{ fontFamily: "'Inter',sans-serif" }}>ARCONE · Revenue Analytics Dashboard</span>
        <div className="ml-auto flex items-center gap-2">
          {["Filter","Share","Export"].map(a => <span key={a} className="text-[9px] text-muted-foreground/40 px-2 py-0.5 rounded border border-border" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{a}</span>)}
        </div>
      </div>
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-2 p-4 pb-2">
        {[["Total Revenue","$4.2M","↑ 18%","#34d399"],["Active Users","12,847","↑ 31%","#60a5fa"],["Conversion","3.8%","↓ 0.2%","#fb7185"],["Avg Session","8m 34s","↑ 12%","#f59e0b"]].map(([l,v,d,c]) => (
          <div key={l as string} className="rounded-xl border border-border p-3" style={{ background: "rgba(255,255,255,0.02)" }}>
            <div className="text-[8px] text-muted-foreground/40 mb-1" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{l}</div>
            <div className="text-lg font-bold text-foreground/85 mb-0.5" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{v}</div>
            <div className="text-[9px] font-medium" style={{ color: c as string, fontFamily: "'JetBrains Mono',monospace" }}>{d}</div>
          </div>
        ))}
      </div>
      {/* Chart area */}
      <div className="grid grid-cols-3 gap-2 px-4 pb-4">
        <div className="col-span-2 rounded-xl border border-border p-3" style={{ background: "rgba(255,255,255,0.015)", height: 120 }}>
          <div className="text-[8px] text-muted-foreground/30 mb-2" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Revenue trend · 90 days</div>
          <svg viewBox="0 0 240 70" className="w-full h-full opacity-60">
            <defs><linearGradient id="arc-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#60a5fa" stopOpacity="0.3" /><stop offset="100%" stopColor="#60a5fa" stopOpacity="0" /></linearGradient></defs>
            <path d="M 0 55 C 30 50 50 40 80 35 C 110 30 130 28 160 20 C 190 12 210 10 240 5 L 240 70 L 0 70 Z" fill="url(#arc-area)" />
            <path d="M 0 55 C 30 50 50 40 80 35 C 110 30 130 28 160 20 C 190 12 210 10 240 5" fill="none" stroke="#60a5fa" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="col-span-1 rounded-xl border border-border p-3 flex flex-col gap-2" style={{ background: "rgba(255,255,255,0.015)" }}>
          <div className="text-[8px] text-muted-foreground/30 mb-1" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Top segments</div>
          {[["Enterprise","62%","#a78bfa"],["Mid-market","24%","#60a5fa"],["SMB","14%","#34d399"]].map(([l,v,c]) => (
            <div key={l as string}>
              <div className="flex justify-between mb-0.5"><span className="text-[8px] text-muted-foreground/50" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{l}</span><span className="text-[8px] font-semibold" style={{ color:c as string, fontFamily:"'JetBrains Mono',monospace" }}>{v}</span></div>
              <div className="h-1 rounded-full bg-white/5 overflow-hidden"><div className="h-full rounded-full" style={{ width: v as string, background: c as string }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CaseStudyARCONE({ onBack }: { onBack: () => void }) {
  const accent = "#60a5fa";
  const cs = (id: string, n: string, label: string, children: React.ReactNode) => <CS id={id} n={n} label={label} accent={accent}>{children}</CS>;

  const callout = (text: string) => (
    <div className="rounded-2xl border p-5 mb-6" style={{ borderColor:`${accent}25`, background:`${accent}06` }}>
      <p className="text-sm text-foreground/80 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{text}</p>
    </div>
  );

  return (
    <BaseCaseStudy onBack={onBack} num="02" accentColor={accent}
      title="ARCONE" titleHighlight="Enterprise Platform"
      description="Designing an AI-powered enterprise ecosystem that unified customer experiences, operational workflows, and enterprise knowledge across multiple business applications."
      toc={ARCONE_TOC}
      meta={[
        { label: "Role",     value: "UX Design Lead · UX Strategy · Product Design · Enterprise UX" },
        { label: "Duration", value: "2024 – 2025" },
        { label: "Platform", value: "Enterprise SaaS · Multi-module Platform" },
        { label: "Modules",  value: "Experience 360 · Ocular AI DataHub" },
        { label: "Industry", value: "Utilities · Enterprise Operations · AI · Knowledge Management" },
        { label: "Team",     value: "BAs · Product · AI Engineers · Dev · QA · Stakeholders" },
      ]}
      heroVisual={<VisualAIPlatform accent={accent} />}
    >
      {cs("overview", "01", "Project Overview",
        <div className="space-y-4 max-w-2xl">
          <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily:"'Inter',sans-serif" }}>
            ARCONE is a modular enterprise platform designed to modernise operations through connected digital experiences. The platform combines customer self-service, operational workflows, enterprise knowledge management, and AI-powered intelligence into one scalable ecosystem.
          </p>
          <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily:"'Inter',sans-serif" }}>
            My responsibility was to lead UX strategy across multiple enterprise applications — establishing consistent interaction models, simplifying complex workflows, and collaborating closely with business stakeholders, product teams, developers, AI engineers, and QA teams to deliver a unified platform experience.
          </p>
        </div>
      )}

      {cs("context", "02", "Business Context",
        <>
          {callout("Utility providers and enterprise organisations were struggling to deliver consistent digital experiences to customers and employees. The challenge was not individual features — it was the absence of a connected enterprise ecosystem.")}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { t:"Fragmented customer experiences", d:"Customers interacted with disconnected portals, each with different interfaces and inconsistent information.", c:"#fb7185" },
              { t:"High customer support dependency", d:"Simple tasks like billing queries and service requests required phone calls to support teams.", c:"#fb7185" },
              { t:"Manual operational workflows", d:"Field operations, scheduling, and case management were handled through manual processes and spreadsheets.", c:"#f59e0b" },
              { t:"Disconnected enterprise systems", d:"Multiple systems operated in silos with no unified view of customer or operational data.", c:"#f59e0b" },
              { t:"Scattered documents and datasets", d:"Enterprise knowledge was distributed across email, shared drives, and department-specific tools.", c:"#60a5fa" },
              { t:"Poor knowledge discoverability", d:"Finding the right document, policy, or dataset required significant effort and often manual intervention.", c:"#60a5fa" },
              { t:"Limited governance", d:"No centralised control over document versions, access permissions, or data integrity.", c:"#818cf8" },
              { t:"Slow decision making", d:"Business leaders lacked a single dashboard to monitor customer and operational performance.", c:"#818cf8" },
            ].map((p, i) => (
              <div key={i} className="rounded-2xl border border-border p-4 hover:border-white/14 transition-colors" style={{ background:"rgba(255,255,255,0.02)" }}>
                <div className="flex items-center gap-2 mb-2"><div className="w-2 h-2 rounded-full" style={{ background:p.c }} /></div>
                <p className="text-sm font-semibold text-foreground/85 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.t}</p>
                <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{p.d}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {cs("vision", "03", "Platform Vision",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily:"'Inter',sans-serif" }}>
            The platform vision was to create one connected enterprise ecosystem — where customer-facing experiences, operational workflows, and enterprise knowledge worked together seamlessly, supported by an AI intelligence layer that made information discoverable and actionable.
          </p>
          <ARCONEEcosystem />
        </>
      )}

      {cs("challenges", "04", "Business Challenges",
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { t:"High customer service call volumes",  d:"Self-service was unavailable for most common tasks, creating unnecessary support dependency.",            c:"#fb7185" },
            { t:"Limited customer self-service",       d:"Customers could not independently manage accounts, track outages, or submit service requests online.", c:"#fb7185" },
            { t:"Billing disputes and confusion",      d:"Inconsistent billing presentation and limited usage transparency led to frequent disputes.",            c:"#f59e0b" },
            { t:"Outage communication gaps",           d:"Customers had no real-time visibility into outages or estimated restoration times.",                    c:"#f59e0b" },
            { t:"Manual service request management",   d:"Service requests required manual processing, creating delays and reducing operational efficiency.",     c:"#60a5fa" },
            { t:"Fragmented enterprise documents",     d:"Documents were stored across disparate systems with no unified access or versioning.",                  c:"#818cf8" },
            { t:"Siloed datasets",                     d:"Data teams spent excessive time locating and preparing datasets across disconnected systems.",           c:"#818cf8" },
            { t:"Difficult knowledge discovery",       d:"Enterprise staff could not easily locate policies, procedures, or technical documentation.",            c:"#a78bfa" },
          ].map((p, i) => (
            <motion.div key={i} initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.06 }}
              className="rounded-2xl border border-border p-4 hover:border-white/14 transition-colors" style={{ background:"rgba(255,255,255,0.02)" }}>
              <div className="w-2 h-2 rounded-full mb-2" style={{ background:p.c }} />
              <p className="text-sm font-semibold text-foreground/85 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.t}</p>
              <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{p.d}</p>
            </motion.div>
          ))}
        </div>
      )}

      {cs("users", "05", "Target Users", <ARCONEPersonasGrid />)}

      {cs("strategy", "06", "UX Strategy",
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { n:"01", title:"Customer Self-Service",    desc:"Empower customers to independently complete everyday tasks — reducing support dependency and improving satisfaction.", color:accent },
            { n:"02", title:"Operational Efficiency",   desc:"Simplify workflows for operations and customer support teams through intuitive tools, clear information hierarchy, and reduced manual steps.", color:"#818cf8" },
            { n:"03", title:"Enterprise Knowledge",     desc:"Create one trusted source for documents, datasets, and enterprise knowledge — discoverable, governed, and always up to date.", color:"#a78bfa" },
            { n:"04", title:"AI-Augmented Discovery",   desc:"Improve search, recommendations, and contextual information access through intelligent AI capabilities integrated naturally into the workflow.", color:"#c084fc" },
            { n:"05", title:"Scalable Experience",      desc:"Build reusable interaction patterns, components, and design tokens aligned with the Enterprise Design System to accelerate consistent delivery.", color:"#34d399" },
          ].map((p, i) => (
            <div key={i} className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors" style={{ background:`${p.color}05` }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold mb-3" style={{ background:`${p.color}15`, color:p.color, fontFamily:"'JetBrains Mono',monospace" }}>{p.n}</div>
              <h4 className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.title}</h4>
              <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{p.desc}</p>
            </div>
          ))}
        </div>
      )}

      {cs("architecture", "07", "Platform Architecture",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily:"'Inter',sans-serif" }}>
            The platform architecture was designed as a unified enterprise ecosystem — each module addressing a distinct user group while sharing a common AI layer, data infrastructure, and design system foundation.
          </p>
          <ARCONEArchitecture />
        </>
      )}

      {cs("experience360", "08", "Experience 360",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-6" style={{ fontFamily:"'Inter',sans-serif" }}>
            Experience 360 is the customer-facing and operations-facing module designed to reduce support dependency, improve self-service, and streamline operational workflows for utility and enterprise organisations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-2xl border border-border p-6" style={{ background:`${accent}06` }}>
              <div className="text-[10px] font-medium uppercase tracking-widest mb-3" style={{ color:accent, fontFamily:"'JetBrains Mono',monospace" }}>Customer Portal</div>
              <div className="space-y-1.5">
                {["Account overview and self-service","Billing and payment management","Usage history and tracking","Outage tracking and status updates","Service request submission","Proactive notifications"].map(f => (
                  <div key={f} className="flex items-center gap-2 text-xs text-muted-foreground/60" style={{ fontFamily:"'Inter',sans-serif" }}>
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background:accent }} />{f}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border p-6" style={{ background:"rgba(129,140,248,0.06)" }}>
              <div className="text-[10px] font-medium uppercase tracking-widest mb-3" style={{ color:"#818cf8", fontFamily:"'JetBrains Mono',monospace" }}>Agent Portal</div>
              <div className="space-y-1.5">
                {["Customer account management","Case and service request tracking","Work order creation and assignment","Field scheduling and dispatch","Operational dashboards and KPIs","Cross-platform web and mobile access"].map(f => (
                  <div key={f} className="flex items-center gap-2 text-xs text-muted-foreground/60" style={{ fontFamily:"'Inter',sans-serif" }}>
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background:"#818cf8" }} />{f}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-xl border p-4" style={{ borderColor:`${accent}25`, background:`${accent}06` }}>
            <div className="text-[9px] uppercase tracking-widest mb-1" style={{ color:accent, fontFamily:"'JetBrains Mono',monospace" }}>Business Outcome</div>
            <p className="text-sm font-medium text-foreground/85" style={{ fontFamily:"'Inter',sans-serif" }}>
              Reduced support dependency through improved self-service and improved operational efficiency through streamlined workflows.
            </p>
          </div>
        </>
      )}

      {cs("datahub", "09", "Ocular AI DataHub",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-6" style={{ fontFamily:"'Inter',sans-serif" }}>
            Ocular AI DataHub is the enterprise knowledge platform — a centralised repository for documents, datasets, and institutional knowledge, powered by AI-assisted discovery and governed through structured metadata and access controls.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {[
              { label:"Documents Repository",  desc:"Centralised storage for enterprise documents with version control and metadata tagging.",              color:"#a78bfa" },
              { label:"Dataset Catalog",        desc:"Discoverable catalog of enterprise datasets with context, ownership, and access governance.",          color:"#818cf8" },
              { label:"Knowledge Base",         desc:"Structured knowledge articles, procedures, and policies accessible to authorised users.",              color:"#60a5fa" },
              { label:"Metadata & Governance",  desc:"Consistent metadata standards and governance workflows ensuring data quality and compliance.",         color:"#34d399" },
              { label:"AI Recommendations",     desc:"Contextually relevant document and dataset suggestions surfaced based on user activity.",             color:"#c084fc" },
              { label:"Unified Search",         desc:"Semantic search across documents, datasets, and knowledge articles in a single search interface.",    color:"#f59e0b" },
            ].map((f, i) => (
              <div key={i} className="rounded-xl border border-border p-4 hover:border-white/14 transition-colors" style={{ background:`${f.color}05` }}>
                <div className="text-xs font-bold mb-1.5" style={{ color:f.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{f.label}</div>
                <p className="text-[10px] text-muted-foreground/55 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
            DataHub complements Experience 360 by providing the enterprise knowledge layer — ensuring that customers, operations teams, and business users have access to accurate, governed information at the moment they need it.
          </p>
        </>
      )}

      {cs("ai", "10", "AI Integration",
        <>
          {callout("AI was positioned as an accelerator — not the product itself. Every AI capability was designed to reduce friction, surface relevant information, and support better decisions without adding complexity.")}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { n:"Semantic Search",              desc:"Natural language search across documents, datasets, and knowledge base returning contextually relevant results.",          color:accent },
              { n:"Intelligent Recommendations",  desc:"Proactive suggestions for related documents, datasets, and knowledge articles based on user context and activity.",        color:"#818cf8" },
              { n:"Context-aware Discovery",      desc:"AI surfaces relevant information at the right moment within the workflow — reducing the need to search manually.",          color:"#a78bfa" },
              { n:"Smart Notifications",          desc:"Intelligent alerts based on operational triggers, customer activity, and document updates relevant to the user's role.",   color:"#c084fc" },
              { n:"Workflow Suggestions",         desc:"AI recommends next steps within operational workflows based on historical patterns and current case context.",              color:"#34d399" },
              { n:"Knowledge Retrieval",          desc:"AI-assisted retrieval ensures enterprise staff can locate institutional knowledge without knowing exactly where it lives.", color:"#f59e0b" },
              { n:"Related Documents",            desc:"Contextual document linking surfaces related content automatically, reducing information fragmentation.",                   color:"#818cf8" },
              { n:"Related Datasets",             desc:"Dataset catalog surfaces related data sources alongside documents, enabling more complete analysis.",                       color:accent },
            ].map((f, i) => (
              <div key={i} className="rounded-2xl border border-border p-4 hover:border-white/14 transition-colors" style={{ background:`${f.color}06` }}>
                <div className="text-xs font-bold text-foreground/85 mb-1.5" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{f.n}</div>
                <p className="text-[10px] text-muted-foreground/55 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {cs("collaboration", "11", "Collaboration",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-6" style={{ fontFamily:"'Inter',sans-serif" }}>
            Delivering an enterprise ecosystem required structured collaboration across multiple specialist teams and stakeholder groups throughout the design and delivery process.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border p-5" style={{ background:"rgba(255,255,255,0.02)" }}>
              <div className="text-[10px] font-medium uppercase tracking-widest mb-3" style={{ color:accent, fontFamily:"'JetBrains Mono',monospace" }}>Stakeholder Groups</div>
              {["Business Analysts","Utilities Subject Matter Experts","Product Managers","AI Engineers","Development Teams","QA Teams","Business Stakeholders"].map(s => (
                <div key={s} className="flex items-center gap-2 text-xs text-muted-foreground/60 mb-1.5" style={{ fontFamily:"'Inter',sans-serif" }}>
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background:accent }} />{s}
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-border p-5" style={{ background:"rgba(255,255,255,0.02)" }}>
              <div className="text-[10px] font-medium uppercase tracking-widest mb-3" style={{ color:"#818cf8", fontFamily:"'JetBrains Mono',monospace" }}>Design Activities</div>
              {["Discovery Workshops","UX Reviews and Design Critiques","User Validation Sessions","Sprint Reviews","Iterative Design Delivery","Stakeholder Alignment Sessions","Prototype Testing with Real Users"].map(s => (
                <div key={s} className="flex items-center gap-2 text-xs text-muted-foreground/60 mb-1.5" style={{ fontFamily:"'Inter',sans-serif" }}>
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background:"#818cf8" }} />{s}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {cs("decisions", "12", "Key Design Decisions",
        <div className="space-y-3">
          {[
            { d:"One consistent experience language across multiple products", r:"ARCONE spanned multiple applications serving different user groups. Without a unified interaction language, users would face cognitive overhead when switching between modules. A shared design system and pattern library ensured consistency without sacrificing modularity.", out:"Reduced design-to-development time and eliminated inconsistent patterns across modules." },
            { d:"Modular workflows designed to scale", r:"Each enterprise workflow was designed as a modular component — capable of standing alone or integrating with adjacent platform features. This approach enabled iterative delivery while maintaining architectural coherence as the platform expanded.", out:"New modules could be added without redesigning existing experiences or disrupting current users." },
            { d:"AI integrated without increasing complexity", r:"AI capabilities were designed to appear contextually — surfacing when relevant rather than requiring explicit user action. This reduced cognitive overhead while ensuring AI added measurable value to the workflow rather than becoming a feature to explain.", out:"AI adoption was organic and required minimal training as it enhanced existing workflows naturally." },
            { d:"Customer self-service balanced with enterprise governance", r:"Empowering customers to self-serve required reducing friction, but enterprise operations demanded controlled access and audit trails. The UX balanced openness for customers with appropriate governance layers for enterprise administrators.", out:"Customers gained independence while enterprise teams retained visibility and control." },
            { d:"Reusable interaction patterns to accelerate delivery", r:"Designing reusable patterns — rather than bespoke solutions for each module — meant every new feature built on an established foundation. This reduced design and development effort while improving platform cohesion.", out:"Delivery velocity increased as teams could assemble new features from validated building blocks." },
          ].map((d, i) => (
            <div key={i} className="rounded-2xl border border-border p-6 hover:border-white/14 transition-colors" style={{ background:"rgba(255,255,255,0.02)" }}>
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 md:col-span-5">
                  <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Decision</div>
                  <h4 className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{d.d}</h4>
                </div>
                <div className="col-span-12 md:col-span-4">
                  <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Rationale</div>
                  <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{d.r}</p>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Business Outcome</div>
                  <p className="text-xs leading-relaxed" style={{ color:accent, fontFamily:"'JetBrains Mono',monospace" }}>{d.out}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {cs("outcomes", "13", "Business Outcomes",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-6" style={{ fontFamily:"'Inter',sans-serif" }}>
            ARCONE delivered measurable qualitative impact across customer experience, operational efficiency, and enterprise knowledge management.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { t:"Improved customer self-service",         d:"Customers could independently complete account management, billing, and service request tasks without calling support.", c:accent },
              { t:"Faster service request management",      d:"Operational teams processed service requests more efficiently through structured workflows and real-time case tracking.",  c:"#818cf8" },
              { t:"Better operational visibility",          d:"Dashboards provided operations leaders with a unified view of field activity, case status, and customer interactions.",     c:"#a78bfa" },
              { t:"Improved knowledge discovery",           d:"Enterprise staff could locate documents, datasets, and institutional knowledge significantly faster through semantic search.", c:"#34d399" },
              { t:"Reduced information fragmentation",      d:"A centralised knowledge platform replaced scattered documents across email, shared drives, and department-specific tools.", c:"#f59e0b" },
              { t:"Increased governance readiness",         d:"Structured metadata, access controls, and version management ensured enterprise data met compliance and governance requirements.", c:"#c084fc" },
              { t:"Stronger cross-team collaboration",      d:"Shared platforms and unified workflows improved coordination between customer operations, field teams, and knowledge managers.", c:"#60a5fa" },
              { t:"Scalable UX foundation established",     d:"Reusable patterns and a shared design system enabled future products to be designed and built faster without sacrificing consistency.", c:"#34d399" },
            ].map((o, i) => (
              <div key={i} className="rounded-2xl border border-border p-4 hover:border-white/14 transition-colors" style={{ background:`${o.c}05` }}>
                <div className="w-2 h-2 rounded-full mb-2" style={{ background:o.c }} />
                <div className="text-sm font-semibold text-foreground/85 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{o.t}</div>
                <p className="text-xs text-muted-foreground/55 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{o.d}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {cs("reflection", "14", "Reflection",
        <div className="rounded-[20px] border border-border p-8 lg:p-12 relative overflow-hidden" style={{ background:`linear-gradient(135deg,rgba(96,165,250,0.06) 0%,rgba(17,17,20,0) 60%)` }}>
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${accent}50,transparent)` }} />
          <div className="absolute top-6 left-7 text-[80px] font-bold leading-none pointer-events-none select-none" style={{ color:`${accent}06`, fontFamily:"'Bricolage Grotesque',sans-serif" }}>"</div>
          <div className="relative max-w-2xl">
            <blockquote className="text-lg md:text-xl font-semibold text-foreground/88 leading-[1.35] mb-6" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
              "Designing ARCONE was never about creating individual applications. It was about building a connected enterprise ecosystem where customer experiences, operational workflows, enterprise knowledge, and AI-assisted intelligence worked together seamlessly."
            </blockquote>
            <p className="text-sm text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
              The greatest success of the project was establishing a scalable UX foundation that enabled future products to grow consistently while improving collaboration between business, design, and engineering.
            </p>
          </div>
        </div>
      )}

      {cs("designsystem", "15", "Built on a Shared Design System",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily:"'Inter',sans-serif" }}>
            To ensure consistency across every ARCONE application, reusable interaction patterns, shared components, design tokens, Figma variables, governance standards, and documentation were established through a centralised Enterprise Design System. This enabled teams to design, build, and scale products faster while maintaining a unified user experience across the entire platform.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
            {[["Shared Components","#a78bfa"],["Design Tokens","#818cf8"],["Interaction Patterns","#60a5fa"],["Governance","#34d399"],["Documentation","#f59e0b"]].map(([l,c]) => (
              <div key={l as string} className="rounded-xl border border-border p-4 text-center" style={{ background:`${c}07`, borderColor:`${c}30` }}>
                <div className="text-xs font-semibold" style={{ color:c as string, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{l}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-border">
            <div>
              <p className="text-sm font-semibold text-foreground/80 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>Enterprise Design System</p>
              <p className="text-xs text-muted-foreground/50" style={{ fontFamily:"'Inter',sans-serif" }}>Explore how the shared foundation was built and adopted across the platform.</p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button onClick={onBack} className="px-5 py-2.5 rounded-xl text-sm border border-border text-muted-foreground hover:text-foreground hover:border-white/20 transition-all" style={{ fontFamily:"'Inter',sans-serif" }}>← Back</button>
              <button onClick={() => { onBack(); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background:"linear-gradient(135deg,#a78bfa,#7c3aed)", fontFamily:"'Inter',sans-serif", boxShadow:"0 4px 16px rgba(124,58,237,0.3)" }}>
                Explore Enterprise Design System →
              </button>
            </div>
          </div>
        </>
      )}
    </BaseCaseStudy>
  );
}

/* ════════════════════════════════════════════
   CASE STUDY 03 — Nestlé Coffee Partners
════════════════════════════════════════════ */

const NESTLE_TOC = [
  { id: "overview",      label: "Project Overview" },
  { id: "context",       label: "Business Context" },
  { id: "challenges",    label: "UX Challenges" },
  { id: "vision",        label: "Experience Vision" },
  { id: "journey",       label: "User Journey" },
  { id: "strategy",      label: "UX Strategy" },
  { id: "ia",            label: "Information Architecture" },
  { id: "conversion",    label: "Conversion Optimization" },
  { id: "system",        label: "Design System" },
  { id: "decisions",     label: "Key UX Decisions" },
  { id: "collaboration", label: "Collaboration" },
  { id: "outcomes",      label: "Business Outcomes" },
  { id: "reflection",    label: "Reflection" },
  { id: "designsystem",  label: "Design System" },
];

/* ── Nestlé customer journey flow ── */
function NestleJourneyFlow() {
  const stages = [
    { stage:"Awareness",         goal:"Discover Nestlé coffee solutions", ux:"Clear landing hierarchy and solution-led navigation", value:"First impression and brand credibility",         color:"#6b6b7a" },
    { stage:"Exploration",       goal:"Browse available solutions",        ux:"Simplified navigation and product category clarity",  value:"Reduced bounce and increased time on site",      color:"#60a5fa" },
    { stage:"Product Discovery", goal:"Find the right product",            ux:"Improved search, filtering, and product listing UX",  value:"Higher product page engagement",                 color:"#818cf8" },
    { stage:"Product Detail",    goal:"Learn about a specific product",    ux:"Clear information hierarchy and comparison patterns", value:"Informed decision making",                       color:"#a78bfa" },
    { stage:"Decision",          goal:"Evaluate and compare options",      ux:"Reduced cognitive load, clear value propositions",    value:"Shorter decision cycle",                         color:"#c084fc" },
    { stage:"Contact",           goal:"Reach a sales representative",      ux:"Prominent CTAs and low-friction contact flows",       value:"Qualified lead generation",                      color:"#34d399" },
    { stage:"Conversion",        goal:"Complete the desired action",        ux:"Streamlined conversion path with minimal steps",      value:"Improved conversion rate",                       color:"#f59e0b" },
  ];
  return (
    <div className="rounded-[20px] border border-border overflow-hidden" style={{ background:"#0d0d10" }}>
      <div className="relative p-6 lg:p-8">
        <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
          Optimized Customer Journey · Nestlé Coffee Partners
        </div>
        <div className="text-sm font-bold text-foreground/80 mb-6" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
          From Discovery to Conversion
        </div>
        <div className="space-y-2">
          {stages.map((s, i) => (
            <motion.div key={i} initial={{ opacity:0, x:-10 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }}
              className="flex items-start gap-4">
              <div className="flex flex-col items-center" style={{ minWidth:12 }}>
                {i > 0 && <div className="w-px h-3 mb-1" style={{ background:`rgba(255,255,255,0.12)` }} />}
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background:s.color, boxShadow:`0 0 6px ${s.color}50` }} />
              </div>
              <div className="flex-1 rounded-xl border p-4" style={{ borderColor:`${s.color}25`, background:`${s.color}05` }}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <div className="text-[8px] text-muted-foreground/35 uppercase tracking-widest mb-1" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Stage</div>
                    <div className="text-sm font-bold" style={{ color:s.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{s.stage}</div>
                    <div className="text-[10px] text-muted-foreground/50 mt-0.5" style={{ fontFamily:"'Inter',sans-serif" }}>{s.goal}</div>
                  </div>
                  <div>
                    <div className="text-[8px] text-muted-foreground/35 uppercase tracking-widest mb-1" style={{ fontFamily:"'JetBrains Mono',monospace" }}>UX Improvement</div>
                    <div className="text-[11px] text-muted-foreground/65 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{s.ux}</div>
                  </div>
                  <div>
                    <div className="text-[8px] text-muted-foreground/35 uppercase tracking-widest mb-1" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Business Value</div>
                    <div className="text-[11px] leading-relaxed" style={{ color:`${s.color}90`, fontFamily:"'JetBrains Mono',monospace" }}>{s.value}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Nestlé IA diagram ── */
function NestleIADiagram() {
  const nodes = [
    { label:"Home",            sub:"Brand entry · Solutions overview · Featured products",        color:"#60a5fa", rgb:"96,165,250" },
    { label:"Coffee Solutions", sub:"Business needs · Solution categories · Use cases",           color:"#818cf8", rgb:"129,140,248" },
    { label:"Brands",          sub:"Brand portfolio · Brand stories · Product ranges",             color:"#a78bfa", rgb:"167,139,250" },
    { label:"Products",        sub:"Product catalog · Filters · Product detail · Comparison",     color:"#c084fc", rgb:"192,132,252" },
    { label:"Resources",       sub:"Content hub · Guides · Case studies · Downloads",             color:"#34d399", rgb:"52,211,153" },
    { label:"Contact Sales",   sub:"Lead capture · Enquiry forms · Regional contacts",            color:"#f59e0b", rgb:"245,158,11" },
  ];
  return (
    <div className="rounded-[20px] border border-border overflow-hidden" style={{ background:"#0d0d10" }}>
      <div className="p-6 lg:p-8">
        <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-5" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
          Information Architecture · Nestlé Coffee Partners
        </div>
        <div className="space-y-1.5">
          {nodes.map((n, i) => (
            <motion.div key={i} initial={{ opacity:0, x:-8 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }}
              className="flex items-center gap-4">
              <div className="flex flex-col items-center" style={{ minWidth:12 }}>
                {i > 0 && <div className="w-px h-3 mb-1" style={{ background:`rgba(${n.rgb},0.3)` }} />}
                <div className="w-3 h-3 rounded-full" style={{ background:n.color }} />
              </div>
              <div className="flex-1 rounded-xl border p-3" style={{ borderColor:`rgba(${n.rgb},0.25)`, background:`rgba(${n.rgb},0.05)` }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="text-sm font-bold shrink-0" style={{ color:n.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{n.label}</span>
                  <span className="hidden sm:block text-muted-foreground/20">·</span>
                  <span className="text-[10px] text-muted-foreground/50" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{n.sub}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Design System contribution grid ── */
function NestleDSContributions() {
  const items = [
    { n:"Navigation Patterns",      desc:"Reusable header, mega-menu, and mobile navigation patterns aligned with the enterprise design system.",      color:"#60a5fa" },
    { n:"Commerce Interactions",    desc:"Product card, listing, and detail page interaction patterns supporting consistent commerce experiences.",     color:"#818cf8" },
    { n:"CTA Standards",            desc:"Standardized call-to-action hierarchy, placement rules, and visual treatment across all page types.",         color:"#a78bfa" },
    { n:"Card Components",          desc:"Flexible card system supporting product display, solution showcases, and content promotion use cases.",       color:"#34d399" },
    { n:"Product Listing Patterns", desc:"Filterable, sortable product catalog layouts with consistent information hierarchy and interaction models.",  color:"#f59e0b" },
    { n:"Product Detail Layouts",   desc:"Structured product detail templates covering imagery, specifications, variants, and conversion elements.",   color:"#c084fc" },
    { n:"Form Patterns",            desc:"Lead capture, contact, and enquiry form patterns with consistent validation and accessibility standards.",    color:"#fb7185" },
    { n:"Responsive Behavior",      desc:"Breakpoint-governed layouts ensuring a consistent experience from mobile through desktop without custom fixes.", color:"#60a5fa" },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {items.map((item, i) => (
        <motion.div key={i} initial={{ opacity:0, y:8 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.06 }}
          className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
          style={{ background:`${item.color}05` }}>
          <div className="w-2 h-2 rounded-full mb-3" style={{ background:item.color }} />
          <div className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{item.n}</div>
          <p className="text-[11px] text-muted-foreground/55 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{item.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function CaseStudyNestle({ onBack }: { onBack: () => void }) {
  const accent = "#34d399";
  const cs = (id: string, n: string, label: string, children: React.ReactNode) => <CS id={id} n={n} label={label} accent={accent}>{children}</CS>;
  const callout = (text: string) => (
    <div className="rounded-2xl border p-5 mb-6" style={{ borderColor:`${accent}25`, background:`${accent}06` }}>
      <p className="text-sm text-foreground/80 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{text}</p>
    </div>
  );

  return (
    <BaseCaseStudy onBack={onBack} num="03" accentColor={accent}
      title="Nestlé" titleHighlight="Coffee Partners"
      description="Optimizing digital commerce journeys through UX strategy, experience design, and scalable design systems."
      toc={NESTLE_TOC}
      meta={[
        { label: "Role",            value: "UX Strategy · Experience Design · Design System" },
        { label: "Industry",        value: "FMCG · B2B Commerce · Digital Commerce" },
        { label: "Focus",           value: "Conversion Optimization · Information Architecture · UX Strategy" },
        { label: "Responsibilities",value: "User Journey Optimization · Navigation Strategy · Interaction Patterns · Design System Contributions" },
      ]}
      heroVisual={<VisualNPSPlatform accent={accent} />}
    >
      {cs("overview", "01", "Project Overview",
        <div className="space-y-4 max-w-2xl">
          <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily:"'Inter',sans-serif" }}>
            Nestlé Coffee Partners required a modern digital experience that simplified customer journeys, improved product discovery, and reduced friction across key conversion paths. My role focused on UX strategy, interaction design, navigation optimization, and reusable design system contributions that enabled a more intuitive purchasing experience.
          </p>
          <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily:"'Inter',sans-serif" }}>
            The engagement positioned UX as a strategic capability — not a visual layer — addressing information architecture, journey optimization, and design system alignment to support long-term digital commerce performance.
          </p>
        </div>
      )}

      {cs("context", "02", "Business Context",
        <>
          {callout("Nestlé Coffee Partners serves business customers discovering coffee solutions, exploring products, and making informed purchasing decisions. The existing digital experience created friction at every stage of that journey.")}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label:"Customer Goal",   value:"Discover, evaluate, and select the right coffee solution for their business quickly and confidently.", color:accent },
              { label:"Business Goal",   value:"Convert business customers through a digital experience that reduces sales friction and supports lead generation.", color:"#60a5fa" },
              { label:"UX Objective",    value:"Simplify the overall experience while supporting engagement, product discovery, and conversion across the customer journey.", color:"#a78bfa" },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl border border-border p-5" style={{ background:`${item.color}06` }}>
                <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{item.label}</div>
                <p className="text-sm text-foreground/80 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{item.value}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {cs("challenges", "03", "UX Challenges",
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { t:"Complex navigation hierarchy",                     d:"Navigation structure reflected internal organization rather than customer mental models — making exploration slow and confusing.",    c:"#fb7185" },
            { t:"Inconsistent interaction patterns",                 d:"Different page templates used inconsistent UI patterns, increasing cognitive load across the journey.",                            c:"#fb7185" },
            { t:"Long decision-making journeys",                     d:"Customers required too many steps to reach relevant product information, increasing drop-off at critical decision points.",          c:"#f59e0b" },
            { t:"Friction within conversion paths",                  d:"Call-to-action placement, form design, and contact pathways created unnecessary friction before conversion.",                       c:"#f59e0b" },
            { t:"Difficult product discovery",                        d:"Without effective filtering, search, and product catalog structure, customers struggled to find the right solutions.",              c:"#60a5fa" },
            { t:"Limited visual hierarchy",                          d:"Page layouts lacked clear content hierarchy, making it difficult for customers to identify the most important information.",         c:"#60a5fa" },
            { t:"Multiple entry points with inconsistent experiences", d:"Different landing experiences for the same customer segment created confusion and weakened brand coherence.",                    c:"#818cf8" },
            { t:"Need for reusable design components",               d:"Page-specific design decisions rather than reusable patterns created inconsistency and slowed development velocity.",              c:"#818cf8" },
          ].map((p, i) => (
            <motion.div key={i} initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.06 }}
              className="rounded-2xl border border-border p-4 hover:border-white/14 transition-colors" style={{ background:"rgba(255,255,255,0.02)" }}>
              <div className="w-2 h-2 rounded-full mb-2" style={{ background:p.c }} />
              <p className="text-sm font-semibold text-foreground/85 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.t}</p>
              <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{p.d}</p>
            </motion.div>
          ))}
        </div>
      )}

      {cs("vision", "04", "Experience Vision",
        <>
          <div className="rounded-[20px] border border-border p-8 lg:p-12 mb-8 relative overflow-hidden"
            style={{ background:`linear-gradient(135deg,rgba(52,211,153,0.07) 0%,rgba(17,17,20,0) 60%)` }}>
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${accent}50,transparent)` }} />
            <div className="text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-4" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Experience Vision</div>
            <blockquote className="text-2xl md:text-3xl font-bold text-foreground/90 leading-[1.2] mb-4" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
              "From Discovery to Decision — with as little friction as possible."
            </blockquote>
            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
              Every design decision was evaluated against one standard: does this help a business customer move confidently from discovering a solution to contacting sales?
            </p>
          </div>
          <div className="relative">
            <div className="absolute hidden sm:block top-5 left-5 right-5 h-px pointer-events-none"
              style={{ background:`linear-gradient(90deg,rgba(107,107,122,0.2),rgba(52,211,153,0.6))` }} />
            <div className="grid grid-cols-3 sm:grid-cols-7 gap-3 sm:gap-0 relative">
              {["Landing","Discover Solutions","Browse Products","Learn","Compare","Contact Sales","Convert"].map((s, i) => (
                <motion.div key={i} initial={{ opacity:0, y:8 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }}
                  className="flex flex-col items-center text-center">
                  <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center mb-2 ${i===6 ? "" : ""}`}
                    style={{ background:i===6?`linear-gradient(135deg,${accent}25,${accent}10)`:  "rgba(255,255,255,0.03)", border:`1px solid ${i===6?accent+"50":"rgba(255,255,255,"+(0.06+i*0.02)+")"}`, boxShadow:i===6?`0 0 14px ${accent}20`:"none" }}>
                    <span className="text-[8px] font-bold" style={{ color:i===6?accent:`rgba(236,236,236,${0.3+i*0.1})`, fontFamily:"'JetBrains Mono',monospace" }}>{String(i+1).padStart(2,"0")}</span>
                  </div>
                  <div className="text-[9px] font-medium leading-tight" style={{ color:i===6?accent:`rgba(236,236,236,${0.35+i*0.09})`, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{s}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </>
      )}

      {cs("journey", "05", "User Journey Optimization", <NestleJourneyFlow />)}

      {cs("strategy", "06", "UX Strategy",
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { n:"01", title:"Simplify Navigation",               desc:"Restructured navigation to reflect customer mental models rather than internal content hierarchy — reducing the steps required to reach relevant sections.",      color:accent },
            { n:"02", title:"Improve Information Hierarchy",      desc:"Established clear visual and content hierarchy on every page type — ensuring customers can quickly identify the most relevant information.",                     color:"#60a5fa" },
            { n:"03", title:"Reduce Cognitive Load",              desc:"Eliminated redundant content, consolidated overlapping sections, and simplified interaction patterns to reduce decision fatigue.",                                 color:"#818cf8" },
            { n:"04", title:"Guide Decision Making",              desc:"Introduced comparison patterns, solution-focused content structures, and contextual guidance to help customers make confident decisions faster.",                   color:"#a78bfa" },
            { n:"05", title:"Strengthen Call-to-Action Strategy", desc:"Redesigned CTA placement, hierarchy, and language to align with customer intent at each journey stage — reducing friction before conversion.",                     color:"#c084fc" },
            { n:"06", title:"Build Reusable Experience Patterns", desc:"Contributed reusable navigation, commerce, and content patterns to the design system — enabling consistent delivery across the entire website.",                  color:"#f59e0b" },
          ].map((p, i) => (
            <div key={i} className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors" style={{ background:`${p.color}05` }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold mb-3" style={{ background:`${p.color}15`, color:p.color, fontFamily:"'JetBrains Mono',monospace" }}>{p.n}</div>
              <h4 className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.title}</h4>
              <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{p.desc}</p>
            </div>
          ))}
        </div>
      )}

      {cs("ia", "07", "Information Architecture", <NestleIADiagram />)}

      {cs("conversion", "08", "Conversion Optimization",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily:"'Inter',sans-serif" }}>
            Conversion optimization focused on removing friction rather than adding features. Each improvement targeted a specific drop-off point in the customer journey.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { before:"Deeply nested navigation requiring multiple clicks to reach relevant sections",                     after:"Flat, customer-goal-oriented navigation with direct access to solutions and products",           color:accent },
              { before:"Inconsistent page layouts making it difficult to identify primary content and actions",             after:"Consistent information hierarchy with clear primary, secondary, and tertiary content zones",   color:"#60a5fa" },
              { before:"CTAs buried within body content and inconsistent in design and placement",                          after:"Prominent, contextually appropriate CTAs positioned at the natural decision points of each page", color:"#818cf8" },
              { before:"Varied interaction models across page types creating a learning curve",                              after:"Consistent interaction patterns that transfer across navigation, products, and contact flows",    color:"#a78bfa" },
              { before:"Multi-step processes with unnecessary fields and unclear progression",                               after:"Simplified flows with reduced required steps and progressive disclosure where appropriate",     color:"#c084fc" },
              { before:"Important product information hidden below the fold or buried in body copy",                        after:"Prioritized content hierarchy ensuring key information is visible without excessive scrolling",  color:"#34d399" },
              { before:"Product catalog without structured filtering or meaningful navigation",                              after:"Filterable catalog with clear taxonomy aligned to customer decision criteria",                  color:"#f59e0b" },
              { before:"Long research journeys with no guided paths toward contact or conversion",                          after:"Contextual guidance and solution-matching patterns shortening the decision timeline",           color:"#fb7185" },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl border border-border overflow-hidden hover:border-white/14 transition-colors">
                <div className="p-4 border-b border-border" style={{ background:"rgba(251,113,133,0.04)" }}>
                  <div className="flex items-center gap-2 mb-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400/60" /><span className="text-[8px] font-medium uppercase tracking-widest text-muted-foreground/50" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Before</span></div>
                  <p className="text-[11px] text-muted-foreground/55 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{item.before}</p>
                </div>
                <div className="p-4" style={{ background:`${item.color}05` }}>
                  <div className="flex items-center gap-2 mb-2"><div className="w-1.5 h-1.5 rounded-full" style={{ background:item.color }} /><span className="text-[8px] font-medium uppercase tracking-widest" style={{ color:item.color, fontFamily:"'JetBrains Mono',monospace" }}>After</span></div>
                  <p className="text-[11px] text-muted-foreground/65 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{item.after}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {cs("system", "09", "Design System Contributions",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily:"'Inter',sans-serif" }}>
            Rather than designing unique solutions for individual pages, every pattern was evaluated for system-level reusability. These contributions ensured consistency across the experience and reduced future design and development effort.
          </p>
          <NestleDSContributions />
        </>
      )}

      {cs("decisions", "10", "Key UX Decisions",
        <div className="space-y-3">
          {[
            { d:"Simplifying navigation over adding functionality",             r:"Adding more navigation options would have increased cognitive load. Removing unnecessary paths and consolidating overlapping sections made exploration faster and more intuitive.",           out:"Customers reached relevant content in fewer steps." },
            { d:"Prioritizing customer goals over internal content structure",   r:"The original structure reflected internal organization. Restructuring around customer needs — what they came to find, not what Nestlé wanted to show — fundamentally improved the experience.", out:"Navigation aligned with customer mental models rather than business silos." },
            { d:"Improving information hierarchy before redesigning visual UI",  r:"Visual redesign without structural clarity would have produced more attractive confusion. Establishing content hierarchy first ensured that visual improvements reinforced clarity.",         out:"Content became easier to scan and understand before any visual changes." },
            { d:"Using reusable patterns instead of unique page designs",        r:"Bespoke page designs create maintenance debt and inconsistency. Designing for the system rather than the page enabled scalable, consistent delivery across the entire website.",             out:"Patterns contributed to the design system and could be reused across future pages." },
            { d:"Aligning interaction models across the website",                r:"Different sections using different interaction conventions created a learning curve. Standardizing key interactions reduced cognitive load and improved task completion confidence.",           out:"Users transferred knowledge between sections rather than relearning behaviors." },
          ].map((d, i) => (
            <div key={i} className="rounded-2xl border border-border p-6 hover:border-white/14 transition-colors grid grid-cols-12 gap-4" style={{ background:"rgba(255,255,255,0.02)" }}>
              <div className="col-span-12 md:col-span-5">
                <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Decision</div>
                <h4 className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{d.d}</h4>
              </div>
              <div className="col-span-12 md:col-span-4">
                <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Rationale</div>
                <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{d.r}</p>
              </div>
              <div className="col-span-12 md:col-span-3">
                <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Outcome</div>
                <p className="text-xs leading-relaxed" style={{ color:accent, fontFamily:"'JetBrains Mono',monospace" }}>{d.out}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {cs("collaboration", "11", "Collaboration",
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border p-5" style={{ background:"rgba(255,255,255,0.02)" }}>
            <div className="text-[10px] font-medium uppercase tracking-widest mb-3" style={{ color:accent, fontFamily:"'JetBrains Mono',monospace" }}>Stakeholder Groups</div>
            {["Product Owners","Marketing Teams","Business Stakeholders","Development Teams","Content Teams","Quality Assurance"].map(s => (
              <div key={s} className="flex items-center gap-2 text-xs text-muted-foreground/60 mb-1.5" style={{ fontFamily:"'Inter',sans-serif" }}>
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background:accent }} />{s}
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-border p-5" style={{ background:"rgba(255,255,255,0.02)" }}>
            <div className="text-[10px] font-medium uppercase tracking-widest mb-3" style={{ color:"#60a5fa", fontFamily:"'JetBrains Mono',monospace" }}>Collaboration Activities</div>
            {["Discovery and requirements workshops","Navigation and IA review sessions","Usability walkthroughs and design critiques","Iterative design reviews with product and marketing","Developer handoff and implementation support","QA and accessibility review cycles"].map(s => (
              <div key={s} className="flex items-center gap-2 text-xs text-muted-foreground/60 mb-1.5" style={{ fontFamily:"'Inter',sans-serif" }}>
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background:"#60a5fa" }} />{s}
              </div>
            ))}
          </div>
        </div>
      )}

      {cs("outcomes", "12", "Business Outcomes",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-6" style={{ fontFamily:"'Inter',sans-serif" }}>
            Outcomes focused on qualitative improvements that create the conditions for conversion — reducing friction, improving clarity, and aligning the digital experience with customer intent.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { t:"Streamlined user flows across key conversion journeys", d:"Customers could navigate from solution discovery to contact in fewer, more intuitive steps.",                                          c:accent },
              { t:"Reduced friction during product discovery",             d:"Improved filtering, taxonomy, and product catalog UX made it easier for customers to find the right solution.",                       c:"#60a5fa" },
              { t:"Improved navigation clarity",                           d:"Restructured navigation aligned with customer goals rather than internal content organization.",                                       c:"#818cf8" },
              { t:"Better engagement across touchpoints",                  d:"Consistent interaction patterns and clear content hierarchy improved engagement across all page types.",                                c:"#a78bfa" },
              { t:"Improved task completion",                              d:"Simplified conversion paths and better CTA strategy reduced the number of steps required to complete key customer actions.",           c:"#c084fc" },
              { t:"Stronger conversion performance",                       d:"UX improvements across discovery, navigation, and conversion paths contributed toward improved lead generation performance.",           c:"#34d399" },
              { t:"Scalable design through reusable patterns",             d:"Design system contributions enabled consistent, faster delivery of future pages without repeating foundational design decisions.",    c:"#f59e0b" },
            ].map((o, i) => (
              <div key={i} className="rounded-2xl border border-border p-4 hover:border-white/14 transition-colors" style={{ background:`${o.c}05` }}>
                <div className="w-2 h-2 rounded-full mb-2" style={{ background:o.c }} />
                <div className="text-sm font-semibold text-foreground/85 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{o.t}</div>
                <p className="text-xs text-muted-foreground/55 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{o.d}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {cs("reflection", "13", "Reflection",
        <div className="rounded-[20px] border border-border p-8 lg:p-12 relative overflow-hidden"
          style={{ background:`linear-gradient(135deg,rgba(52,211,153,0.06) 0%,rgba(17,17,20,0) 60%)` }}>
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${accent}50,transparent)` }} />
          <div className="absolute top-6 left-7 text-[80px] font-bold leading-none pointer-events-none select-none" style={{ color:`${accent}06`, fontFamily:"'Bricolage Grotesque',sans-serif" }}>"</div>
          <div className="relative max-w-2xl">
            <blockquote className="text-lg md:text-xl font-semibold text-foreground/88 leading-[1.35] mb-4" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
              "The most valuable lesson from this project was that improving conversion is rarely about adding more features. It is about reducing friction, improving clarity, and helping customers make confident decisions through thoughtful UX strategy."
            </blockquote>
            <p className="text-sm text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
              Every interaction should guide users naturally toward their goals while supporting the business objectives behind the experience.
            </p>
          </div>
        </div>
      )}

      {cs("designsystem", "14", "Powered by a Scalable Design System",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily:"'Inter',sans-serif" }}>
            Many interaction patterns, navigation structures, and reusable components developed during this engagement were aligned with the Enterprise Experience Design System — ensuring consistency, maintainability, and efficient collaboration across design and development teams.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[["Shared Components","#a78bfa"],["Design Tokens","#818cf8"],["Navigation Patterns","#60a5fa"],["Commerce Patterns","#34d399"]].map(([l,c]) => (
              <div key={l as string} className="rounded-xl border border-border p-4 text-center" style={{ background:`${c}07`, borderColor:`${c}30` }}>
                <div className="text-xs font-semibold" style={{ color:c as string, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{l}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-border">
            <div>
              <p className="text-sm font-semibold text-foreground/80 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>Enterprise Experience Design System</p>
              <p className="text-xs text-muted-foreground/50" style={{ fontFamily:"'Inter',sans-serif" }}>Explore the shared design system foundation that powers this and other enterprise experiences.</p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button onClick={onBack} className="px-5 py-2.5 rounded-xl text-sm border border-border text-muted-foreground hover:text-foreground hover:border-white/20 transition-all" style={{ fontFamily:"'Inter',sans-serif" }}>← Back</button>
              <button onClick={onBack} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background:"linear-gradient(135deg,#a78bfa,#7c3aed)", fontFamily:"'Inter',sans-serif", boxShadow:"0 4px 16px rgba(124,58,237,0.3)" }}>
                Explore Enterprise Design System →
              </button>
            </div>
          </div>
        </>
      )}
    </BaseCaseStudy>
  );
}

/* ════════════════════════════════════════════
   CASE STUDY 04 — UX Leadership & Design Ops
════════════════════════════════════════════ */

const LEADERSHIP_TOC = [
  { id: "leadership",     label: "Team Leadership" },
  { id: "mentoring",      label: "Mentoring" },
  { id: "reviews",        label: "Design Reviews" },
  { id: "workshops",      label: "Stakeholder Workshops" },
  { id: "collaboration",  label: "Cross-functional" },
  { id: "governance",     label: "UX Governance" },
  { id: "delivery",       label: "Delivery Framework" },
  { id: "quality",        label: "Design Quality" },
  { id: "impact",         label: "Organisational Impact" },
];

export function OrgGrowthChart() {
  const data = [
    { year: "2019", count: 3,  note: "IC-only team" },
    { year: "2020", count: 8,  note: "First manager hired" },
    { year: "2021", count: 18, note: "Design Ops launched" },
    { year: "2022", count: 35, note: "3 squads, DesignOps" },
    { year: "2023", count: 60, note: "4 pillars, 3 leads" },
  ];
  const max = 60;
  return (
    <div className="rounded-[20px] border border-border p-6 lg:p-8" style={{ background: "#0d0d10" }}>
      <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-6" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Design Org Growth · 2019 – 2023</div>
      <div className="flex items-end gap-4 h-40">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2">
            <div className="text-sm font-bold text-foreground/80" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{d.count}</div>
            <div className="w-full rounded-t-lg relative overflow-hidden transition-all duration-700" style={{ height: `${(d.count / max) * 100}%`, background: i === data.length - 1 ? "linear-gradient(to top,#7c3aed,#a78bfa)" : `rgba(167,139,250,${0.15 + i * 0.12})` }}>
              {i === data.length - 1 && <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "rgba(255,255,255,0.3)" }} />}
            </div>
            <div className="text-[9px] text-muted-foreground/40 text-center" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{d.year}</div>
            <div className="text-[8px] text-muted-foreground/30 text-center leading-tight" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{d.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GovernanceModel() {
  const quadrants = [
    { label: "Principles", desc: "What we believe about good design — non-negotiable across all products and squads.", examples: ["Clarity over cleverness","Accessibility first","Progressive disclosure"], color: "#a78bfa", pos: "top-left" },
    { label: "Standards", desc: "Specific, measurable requirements that all shipped work must meet.", examples: ["WCAG 2.2 AA","Token-only styling","Design review before handoff"], color: "#60a5fa", pos: "top-right" },
    { label: "Processes", desc: "How we work together — from concept to ship. Flexible by squad, governed at checkpoints.", examples: ["RFC model","Weekly crit","Handoff protocol"], color: "#34d399", pos: "bottom-left" },
    { label: "Tools", desc: "Shared toolstack enabling collaboration, documentation, and consistency at scale.", examples: ["Figma + Variables","Storybook","Notion DS wiki"], color: "#f59e0b", pos: "bottom-right" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3">
      {quadrants.map((q, i) => (
        <div key={i} className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors" style={{ background: `${q.color}06` }}>
          <div className="flex items-center gap-2 mb-3"><div className="w-2.5 h-2.5 rounded-sm" style={{ background: q.color }} /><span className="text-sm font-bold" style={{ color: q.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{q.label}</span></div>
          <p className="text-xs text-muted-foreground/60 leading-relaxed mb-3" style={{ fontFamily: "'Inter',sans-serif" }}>{q.desc}</p>
          <div className="space-y-1">
            {q.examples.map(e => <div key={e} className="flex items-center gap-2"><div className="w-1 h-1 rounded-full" style={{ background: q.color }} /><span className="text-[10px] text-muted-foreground/50" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{e}</span></div>)}
          </div>
        </div>
      ))}
    </div>
  );
}

export function CaseStudyLeadership({ onBack }: { onBack: () => void }) {
  const accent = "#c084fc";
  const cs = (id: string, n: string, label: string, children: React.ReactNode) => <CS id={id} n={n} label={label} accent={accent}>{children}</CS>;

  return (
    <BaseCaseStudy onBack={onBack} num="04" accentColor={accent}
      title="UX Leadership &" titleHighlight="Design Operations"
      description="Building and scaling a 60-person design organisation from 3 — establishing the processes, culture, governance, and delivery frameworks that enabled enterprise design at speed."
      toc={LEADERSHIP_TOC}
      meta={[
        { label: "Scope", value: "Meridian Systems" },
        { label: "Role", value: "VP of Product Design" },
        { label: "Period", value: "2019 – 2023" },
        { label: "Org Size", value: "3 → 60 designers" },
        { label: "Squads", value: "12 cross-functional" },
        { label: "Focus", value: "Leadership · DesignOps" },
      ]}
      heroVisual={
        <div className="relative w-full h-full flex flex-col justify-center p-8 select-none" style={{ minHeight: 320 }}>
          <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage:"linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize:"40px 40px" }} />
          <OrgGrowthChart />
        </div>
      }
    >
      {cs("leadership", "01", "Team Leadership",
        <>
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily: "'Inter',sans-serif" }}>
            I joined Meridian when the design function was 3 ICs reporting to the CPO with no design infrastructure, no shared tools, and no defined process. Over four years, I built a 60-person organisation structured across four pillars: Product Design, Design Systems, DesignOps, and Brand & Motion.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { pillar:"Product Design",   count:"34",  desc:"Embedded in 9 product squads", color: accent },
              { pillar:"Design Systems",   count:"10",  desc:"Core systems team + 2 platform leads", color:"#818cf8" },
              { pillar:"DesignOps",        count:"6",   desc:"Tooling, research ops, programme management", color:"#60a5fa" },
              { pillar:"Brand & Motion",   count:"10",  desc:"Brand, content design, motion", color:"#f59e0b" },
            ].map((p, i) => (
              <div key={i} className="rounded-2xl border border-border p-4" style={{ background: `${p.color}07` }}>
                <div className="text-2xl font-bold mb-1" style={{ color: p.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.count}</div>
                <div className="text-xs font-semibold text-foreground/80 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.pillar}</div>
                <div className="text-[9px] text-muted-foreground/50" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{p.desc}</div>
              </div>
            ))}
          </div>
          <OrgGrowthChart />
        </>
      )}

      {cs("mentoring", "02", "Mentoring",
        <div className="space-y-3">
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-6" style={{ fontFamily: "'Inter',sans-serif" }}>
            I believe mentoring is a design systems problem: if you can't make it scale, it doesn't reach everyone who needs it. I built a tiered mentorship model that served 60 designers without requiring 60 one-on-one relationships from me.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { tier:"1:1 Mentorship", frequency:"Weekly", who:"My 6 direct reports (manager track)", scope:"Career trajectory, leadership challenges, stakeholder management, personal growth", color: accent },
              { tier:"Group Mentorship", frequency:"Bi-weekly", who:"All ICs — open office hours format", scope:"Portfolio reviews, career questions, cross-team visibility, peer mentorship pairing", color:"#818cf8" },
              { tier:"Design Residency", frequency:"Quarterly", who:"Juniors 0–2yr experience", scope:"3-month structured programme: research, systems, and product rotations with senior pairing", color:"#60a5fa" },
            ].map((m, i) => (
              <div key={i} className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors" style={{ background: `${m.color}06` }}>
                <div className="text-[9px] font-medium mb-1" style={{ color: m.color, fontFamily:"'JetBrains Mono',monospace" }}>{m.frequency}</div>
                <div className="text-sm font-bold text-foreground/85 mb-0.5" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{m.tier}</div>
                <div className="text-[10px] text-muted-foreground/40 mb-3" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{m.who}</div>
                <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{m.scope}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {cs("reviews", "03", "Design Reviews",
        <div className="space-y-3">
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-6" style={{ fontFamily: "'Inter',sans-serif" }}>
            Design critique is a skill and a culture — neither arrives automatically. I structured three tiers of review to match the stage of work and the seniority of the reviewer.
          </p>
          {[
            { name:"Weekly Open Crit", format:"90 min · Anyone can present · Blameless critique norms", purpose:"Peer feedback, early exploration review, skill development. No stakeholders — only designers.", facilitator:"Rotating design lead" },
            { name:"Pre-Handoff Design Review", format:"60 min · Mandatory before engineering handoff · Checklist-driven", purpose:"Quality gate: accessibility, token compliance, edge cases, motion spec, responsive behaviour, copy.", facilitator:"Design systems rep + senior design lead" },
            { name:"Executive Design Review", format:"Quarterly · CPO + CTO invited · One product per session", purpose:"Strategic alignment, brand cohesion, roadmap input. Drives the product narrative at C-suite level.", facilitator:"VP of Design (me)" },
          ].map((r, i) => (
            <div key={i} className="rounded-2xl border border-border p-6 flex gap-5 hover:border-white/14 transition-colors" style={{ background:"rgba(255,255,255,0.02)" }}>
              <div className="shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold" style={{ background:`${accent}15`, color:accent, fontFamily:"'JetBrains Mono',monospace" }}>{String(i+1).padStart(2,"0")}</div>
              <div>
                <div className="text-sm font-bold text-foreground/85 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{r.name}</div>
                <div className="text-[10px] text-muted-foreground/40 mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{r.format}</div>
                <p className="text-xs text-muted-foreground/60 leading-relaxed mb-2" style={{ fontFamily:"'Inter',sans-serif" }}>{r.purpose}</p>
                <div className="text-[9px]" style={{ color:accent, fontFamily:"'JetBrains Mono',monospace" }}>Facilitator: {r.facilitator}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {cs("workshops", "04", "Stakeholder Workshops",
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { type:"Problem Framing", cadence:"Project kickoff", audience:"PM, Design, Eng, Data", method:"Jobs-to-be-done + opportunity solution tree. Output: agreed problem statement and success metrics before a single wireframe is drawn.", color:accent },
            { type:"Design Sprint", cadence:"6-week cycles", audience:"Cross-functional squad", method:"5-day structured exploration with daily critique, rapid prototyping, and Friday user testing. Adapted from Google Ventures format for enterprise context.", color:"#818cf8" },
            { type:"Roadmap Negotiation", cadence:"Quarterly", audience:"CPO + PM leads", method:"Design presents UX debt, accessibility backlog, and systems work as investment cases with ROI framing. Design OKRs proposed and aligned.", color:"#60a5fa" },
            { type:"Board Design Review", cadence:"Annual", audience:"Board + C-suite", method:"30-min narrative on design's contribution to business outcomes — NPS data, ship velocity, design system adoption. Design as a revenue function.", color:"#f59e0b" },
          ].map((w, i) => (
            <div key={i} className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors" style={{ background:`${w.color}06` }}>
              <div className="flex items-center gap-2 mb-3"><div className="w-2 h-2 rounded-full" style={{ background:w.color }} /><span className="text-[9px]" style={{ color:w.color, fontFamily:"'JetBrains Mono',monospace" }}>{w.cadence} · {w.audience}</span></div>
              <div className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{w.type}</div>
              <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{w.method}</p>
            </div>
          ))}
        </div>
      )}

      {cs("collaboration", "05", "Cross-functional Collaboration",
        <div className="rounded-[20px] border border-border p-6" style={{ background:"#0d0d10" }}>
          <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-5" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Cross-functional Rhythm</div>
          <div className="space-y-2">
            {[
              { cadence:"Daily",     with:"Product",     ritual:"Async Figma comments on in-progress work — no meeting required for feedback at this stage.", color:accent },
              { cadence:"Weekly",    with:"Engineering", ritual:"Design + Eng sync: review handoff readiness, answer implementation questions, flag upcoming design work.", color:"#818cf8" },
              { cadence:"Bi-weekly", with:"PM",          ritual:"Design + PM prioritisation: backlog review, UX debt triage, upcoming sprint design requirements.", color:"#60a5fa" },
              { cadence:"Monthly",   with:"Data & Research", ritual:"Design + Data: review analytics from shipped features, inform next design cycle with quantitative evidence.", color:"#34d399" },
              { cadence:"Quarterly", with:"C-suite",     ritual:"Design strategy review: OKR progress, product quality audit, roadmap influence, headcount case.", color:"#f59e0b" },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                <div className="w-16 shrink-0"><span className="text-[9px]" style={{ color:r.color, fontFamily:"'JetBrains Mono',monospace" }}>{r.cadence}</span></div>
                <div className="w-24 shrink-0"><span className="text-xs font-semibold text-foreground/70" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{r.with}</span></div>
                <p className="text-xs text-muted-foreground/50 flex-1" style={{ fontFamily:"'Inter',sans-serif" }}>{r.ritual}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {cs("governance", "06", "UX Governance", <GovernanceModel />)}

      {cs("delivery", "07", "Delivery Framework",
        <div className="relative">
          <div className="hidden sm:block absolute left-0 right-0 top-12 h-px bg-border" />
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 relative z-10">
            {[
              { phase:"Discovery", weeks:"W1–2", output:"Problem brief, research plan", color:accent },
              { phase:"Definition", weeks:"W3–4", output:"IA, flows, design principles", color:"#818cf8" },
              { phase:"Design", weeks:"W5–8", output:"High-fi, prototype, edge cases", color:"#60a5fa" },
              { phase:"Handoff", weeks:"W9–10", output:"Annotated specs, tokens, Storybook", color:"#34d399" },
              { phase:"Review", weeks:"Post-ship", output:"Analytics review, UX debt log", color:"#f59e0b" },
            ].map((p, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center mb-3 relative z-10" style={{ background:"#09090b", borderColor:`${p.color}40` }}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background:p.color }} />
                </div>
                <div className="text-xs font-bold text-foreground/85 mb-0.5" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.phase}</div>
                <div className="text-[9px] text-muted-foreground/40 mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{p.weeks}</div>
                <div className="text-[9px] text-muted-foreground/50 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{p.output}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {cs("quality", "08", "Design Quality",
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { dim:"Accessibility", metric:"Zero critical a11y issues at handoff", target:"WCAG 2.2 AA · Automated + manual audit" },
            { dim:"Token Compliance", metric:"100% token coverage, zero hardcoded values", target:"Enforced by pre-handoff design review checklist" },
            { dim:"Responsive Coverage", metric:"All screens tested at 4 viewport widths", target:"Mobile · Tablet · Desktop · Wide" },
            { dim:"Copy Quality", metric:"UX writing reviewed by design + content", target:"Sentence case · Inclusive language · No jargon" },
            { dim:"Edge Cases", metric:"Zero-state, error, loading, empty defined", target:"Required in every component spec" },
            { dim:"Prototype Fidelity", metric:"Key flows prototyped before handoff", target:"Figma interactive prototype · User-tested" },
            { dim:"Annotation Quality", metric:"Every component annotated for engineering", target:"Spacing · States · Interaction · Token refs" },
            { dim:"Post-launch Review", metric:"Metrics reviewed 4 weeks post-ship", target:"Analytics + CSAT + a11y audit on live product" },
          ].map((q, i) => (
            <div key={i} className="rounded-2xl border border-border p-4 flex gap-3 hover:border-white/14 transition-colors" style={{ background:"rgba(255,255,255,0.02)" }}>
              <CheckCircle2 size={14} style={{ color:accent }} className="shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-foreground/80 mb-0.5" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{q.dim}</div>
                <div className="text-xs text-muted-foreground/60 mb-1" style={{ fontFamily:"'Inter',sans-serif" }}>{q.metric}</div>
                <div className="text-[9px] text-muted-foreground/40" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{q.target}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {cs("impact", "09", "Organisational Impact",
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[["3→60","Designers in 4 years",accent],["3","IC designers promoted to manager","#818cf8"],["30%","Of product OKRs owned by design","#60a5fa"],["2","Acquisition exits during tenure","#f59e0b"]].map(([v,l,c],i) => (
              <div key={i} className="rounded-2xl border border-border p-5 relative overflow-hidden" style={{ background:`${c}06` }}>
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${c}50,transparent)` }} />
                <div className="text-2xl font-bold mb-1" style={{ color:c as string, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{v}</div>
                <div className="text-xs text-muted-foreground/60" style={{ fontFamily:"'Inter',sans-serif" }}>{l}</div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-border p-8" style={{ background:`${accent}05` }}>
            <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-3" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Board statement · Q4 2023 Review</div>
            <p className="text-base text-foreground/80 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
              "The design organisation has been a material contributor to both acquisition exits and to Meridian's reputation as a design-led company. Aditya built a function that operates with the rigour of product management, the craft of a design studio, and the commercial acumen of a business partner."
            </p>
          </div>
          <div className="mt-12 pt-10 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div><p className="text-sm font-semibold text-foreground/80 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>Interested in design leadership or advisory?</p></div>
            <div className="flex gap-3"><button onClick={onBack} className="px-5 py-2.5 rounded-xl text-sm border border-border text-muted-foreground hover:text-foreground transition-all" style={{ fontFamily:"'Inter',sans-serif" }}>← Back</button><button onClick={() => { onBack(); setTimeout(() => document.querySelector("#contact")?.scrollIntoView({ behavior:"smooth" }), 300); }} className="px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90" style={{ background:`linear-gradient(135deg,${accent},#7c3aed)`, fontFamily:"'Inter',sans-serif", boxShadow:`0 4px 16px ${accent}30` }}>Get in Touch</button></div>
          </div>
        </>
      )}
    </BaseCaseStudy>
  );
}

/* ════════════════════════════════════════════
   CASE STUDY 05 — AI-Augmented UX Workflow
════════════════════════════════════════════ */

const AIUX_TOC = [
  { id: "philosophy",   label: "Philosophy" },
  { id: "research",     label: "Research Phase" },
  { id: "ideation",     label: "Ideation Phase" },
  { id: "design",       label: "Design Phase" },
  { id: "documentation",label: "Documentation" },
  { id: "handoff",      label: "Developer Handoff" },
  { id: "optimisation", label: "Optimisation" },
  { id: "adoption",     label: "Team Adoption" },
  { id: "results",      label: "Results" },
];

export function AIProcessFlow() {
  const phases = [
    { phase: "Research", tools: ["Dovetail + AI","Otter.ai","Claude synthesis"], saving: "70%", color: "#60a5fa" },
    { phase: "Ideation", tools: ["Midjourney","FigJam AI","Claude brainstorm"], saving: "60%", color: "#a78bfa" },
    { phase: "Design", tools: ["Figma AI","V0 scaffolding","Cursor"], saving: "40%", color: "#34d399" },
    { phase: "Docs", tools: ["Claude","Supernova","GitHub Copilot"], saving: "75%", color: "#f59e0b" },
    { phase: "Handoff", tools: ["Copilot stories","Axe auto-annotate","Style Dictionary AI"], saving: "65%", color: "#fb7185" },
    { phase: "Test & Optimise", tools: ["Maze AI","Hotjar AI","Lookback"], saving: "50%", color: "#c084fc" },
  ];
  return (
    <div className="rounded-[20px] border border-border p-6 lg:p-8" style={{ background:"#0d0d10" }}>
      <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-6" style={{ fontFamily:"'JetBrains Mono',monospace" }}>AI-Augmented UX Lifecycle · Time savings vs. traditional workflow</div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {phases.map((p, i) => (
          <div key={i} className="rounded-2xl border border-border p-4 hover:border-white/14 transition-all duration-300" style={{ background:`${p.color}07` }}>
            <div className="text-[9px] font-medium mb-2" style={{ color:p.color, fontFamily:"'JetBrains Mono',monospace" }}>Phase {String(i+1).padStart(2,"0")}</div>
            <div className="text-sm font-bold text-foreground/85 mb-3" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.phase}</div>
            <div className="space-y-1 mb-4">
              {p.tools.map(t => <div key={t} className="text-[8px] text-muted-foreground/50 flex items-center gap-1.5" style={{ fontFamily:"'JetBrains Mono',monospace" }}><div className="w-1 h-1 rounded-full" style={{ background:p.color }} />{t}</div>)}
            </div>
            <div className="border-t border-border pt-2">
              <div className="text-[8px] text-muted-foreground/30 mb-0.5" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Time saved</div>
              <div className="text-lg font-bold" style={{ color:p.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.saving}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AIToolMatrix() {
  const tools = [
    { name: "Claude",          phases: [true,  true,  false, true,  false, false], color:"#a78bfa" },
    { name: "GitHub Copilot",  phases: [false, false, true,  true,  true,  false], color:"#60a5fa" },
    { name: "Dovetail AI",     phases: [true,  false, false, false, false, true],  color:"#34d399" },
    { name: "Midjourney",      phases: [false, true,  false, false, false, false], color:"#f59e0b" },
    { name: "Figma AI",        phases: [false, false, true,  false, false, false], color:"#818cf8" },
    { name: "Supernova",       phases: [false, false, false, true,  true,  false], color:"#fb7185" },
    { name: "Axe + Script",    phases: [false, false, false, false, true,  true],  color:"#c084fc" },
    { name: "Maze AI",         phases: [true,  false, false, false, false, true],  color:"#6b6b7a" },
  ];
  const phases = ["Research","Ideation","Design","Docs","Handoff","Optimise"];
  return (
    <div className="rounded-[20px] border border-border overflow-hidden" style={{ background:"#0d0d10" }}>
      <div className="grid border-b border-border" style={{ gridTemplateColumns:"160px repeat(6,1fr)" }}>
        <div className="p-3 border-r border-border"><span className="text-[9px] text-muted-foreground/30 uppercase tracking-widest" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Tool</span></div>
        {phases.map(p => <div key={p} className="p-3 text-center border-r border-border last:border-r-0"><span className="text-[9px] text-muted-foreground/30" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{p}</span></div>)}
      </div>
      {tools.map((t, ti) => (
        <div key={ti} className="grid border-b border-border last:border-0 hover:bg-white/[0.015] transition-colors" style={{ gridTemplateColumns:"160px repeat(6,1fr)" }}>
          <div className="p-3 border-r border-border flex items-center gap-2"><div className="w-2 h-2 rounded-full shrink-0" style={{ background:t.color }} /><span className="text-xs text-foreground/70" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{t.name}</span></div>
          {t.phases.map((active, pi) => (
            <div key={pi} className="p-3 flex items-center justify-center border-r border-border last:border-r-0">
              {active ? <div className="w-4 h-4 rounded-md flex items-center justify-center" style={{ background:`${t.color}20` }}><div className="w-2 h-2 rounded-sm" style={{ background:t.color }} /></div> : <div className="w-4 h-4 rounded-md" style={{ background:"rgba(255,255,255,0.03)" }} />}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function CaseStudyAIUX({ onBack }: { onBack: () => void }) {
  const accent = "#f59e0b";
  const cs = (id: string, n: string, label: string, children: React.ReactNode) => <CS id={id} n={n} label={label} accent={accent}>{children}</CS>;

  const phaseCard = (n: string, phase: string, tools: string, before: string, after: string, saving: string, color: string) => (
    <div className="rounded-2xl border border-border p-6 hover:border-white/14 transition-colors" style={{ background:`${color}06` }}>
      <div className="flex items-center justify-between mb-4">
        <div><div className="text-[9px] font-medium mb-0.5" style={{ color, fontFamily:"'JetBrains Mono',monospace" }}>{n}</div><div className="text-sm font-bold text-foreground/85" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{phase}</div></div>
        <div className="text-right"><div className="text-2xl font-bold" style={{ color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{saving}</div><div className="text-[9px] text-muted-foreground/40" style={{ fontFamily:"'JetBrains Mono',monospace" }}>time saved</div></div>
      </div>
      <div className="text-[9px] text-muted-foreground/40 mb-2 uppercase tracking-widest" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Tools: {tools}</div>
      <div className="grid grid-cols-2 gap-3 mt-3">
        <div><div className="text-[8px] text-red-400/60 mb-1" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Before</div><p className="text-xs text-muted-foreground/50 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{before}</p></div>
        <div><div className="text-[8px] mb-1" style={{ color, fontFamily:"'JetBrains Mono',monospace" }}>After</div><p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{after}</p></div>
      </div>
    </div>
  );

  return (
    <BaseCaseStudy onBack={onBack} num="05" accentColor={accent}
      title="AI-Augmented" titleHighlight="UX Workflow"
      description="How AI tooling transformed the end-to-end UX lifecycle — reducing repeatable work by 60%, accelerating exploration 10×, and enabling a 60-person design org to ship with greater quality in less time."
      toc={AIUX_TOC}
      meta={[
        { label: "Scope", value: "Meridian Systems" },
        { label: "Role", value: "VP of Product Design" },
        { label: "Period", value: "2022 – 2023" },
        { label: "Org Size", value: "60 designers" },
        { label: "Tools Deployed", value: "12 AI tools" },
        { label: "Avg Time Saved", value: "60% per phase" },
      ]}
      heroVisual={
        <div className="relative w-full h-full flex items-center justify-center p-6 select-none" style={{ minHeight:320 }}>
          <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage:"linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize:"36px 36px" }} />
          <div className="relative w-full">
            <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-4 text-center" style={{ fontFamily:"'JetBrains Mono',monospace" }}>AI Tooling Across the UX Lifecycle</div>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              {[["Research","#60a5fa"],["Synthesis","#818cf8"],["Ideation","#a78bfa"],["Design","#34d399"],["Docs","#f59e0b"],["Handoff","#fb7185"],["Test","#c084fc"]].map(([phase,color],i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="rounded-xl border py-2 px-3 text-center" style={{ borderColor:`${color}35`, background:`${color}10` }}>
                    <div className="text-[10px] font-semibold" style={{ color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{phase}</div>
                    <div className="text-[8px] mt-0.5" style={{ color:`${color}80`, fontFamily:"'JetBrains Mono',monospace" }}>AI ✓</div>
                  </div>
                  {i < 6 && <div style={{ width:0, height:0, borderTop:"4px solid transparent", borderBottom:"4px solid transparent", borderLeft:"6px solid rgba(255,255,255,0.1)" }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    >
      {cs("philosophy", "01", "Philosophy",
        <>
          <div className="rounded-[20px] border border-border p-8 lg:p-12 mb-8 relative overflow-hidden" style={{ background:"linear-gradient(135deg,rgba(245,158,11,0.07) 0%,rgba(17,17,20,0) 60%)" }}>
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background:"linear-gradient(90deg,transparent,rgba(245,158,11,0.4),transparent)" }} />
            <blockquote className="text-2xl md:text-3xl font-bold text-foreground/90 leading-[1.2] mb-4" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
              "AI doesn't replace design judgment. It eliminates the tax of getting to a decision."
            </blockquote>
            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
              Our AI integration strategy was built on a simple framework: identify every task in the design workflow that is mechanical, repeatable, and low-judgment. Apply AI there. Protect every task that requires synthesis, empathy, or strategic reasoning. Apply human craft there.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[["AI handles","Transcription · Synthesis · Documentation · First-draft generation · Code boilerplate · Pattern matching","rgba(245,158,11,0.08)","#f59e0b"],["Humans handle","Empathy · Strategic framing · Quality judgment · Ethical reasoning · Novel problem-solving · Stakeholder trust","rgba(167,139,250,0.08)","#a78bfa"],["Both together","Concept exploration · Design critique · Research analysis · Accessibility review · User testing interpretation","rgba(52,211,153,0.06)","#34d399"]].map(([label,items,bg,c],i) => (
              <div key={i} className="rounded-2xl border border-border p-4" style={{ background:bg as string }}>
                <div className="text-[9px] font-medium uppercase tracking-widest mb-3" style={{ color:c as string, fontFamily:"'JetBrains Mono',monospace" }}>{label}</div>
                {(items as string).split(" · ").map(item => <div key={item} className="flex items-center gap-1.5 mb-1.5"><div className="w-1 h-1 rounded-full" style={{ background:c as string }} /><span className="text-[10px] text-muted-foreground/60" style={{ fontFamily:"'Inter',sans-serif" }}>{item}</span></div>)}
              </div>
            ))}
          </div>
        </>
      )}

      {cs("research", "02", "Research Phase",
        phaseCard("Phase 01","Research & Synthesis","Dovetail AI · Claude · Otter.ai",
          "500 interviews took 3 weeks to manually code and synthesise into themes. Each research round had a 4-week lag before insights reached the design team.",
          "AI clusters interview recordings into themes in hours. Claude generates synthesis memos from transcripts. Research insights reach the team within 48 hours of the final session.",
          "70%","#60a5fa")
      )}

      {cs("ideation", "03", "Ideation Phase",
        phaseCard("Phase 02","Concept Ideation","Midjourney · FigJam AI · Claude",
          "A typical ideation sprint produced 8–12 concepts over 3 days. Teams often converged on familiar solutions due to time pressure and cognitive load.",
          "AI-assisted brainstorming generates 40+ divergent concept directions in 2 hours. Teams select and develop the most promising 5–8, spending human energy on refinement and judgment.",
          "60%","#a78bfa")
      )}

      {cs("design", "04", "Design Phase",
        phaseCard("Phase 03","UI Design & Prototyping","Figma AI · V0 · Cursor",
          "Each screen required manual component assembly, copy writing, and state definition. Complex flows took 2–3 days per designer.",
          "Figma AI suggests component variants from existing library. V0 scaffolds interactive prototypes from wireframes. Designers focus on judgment calls, not assembly.",
          "40%","#34d399")
      )}

      {cs("documentation", "05", "Documentation",
        phaseCard("Phase 04","Component Documentation","Claude · Supernova · Custom GPT",
          "Each component required 4 hours of documentation: usage guidelines, do/don't examples, prop tables, and accessibility notes — written manually by designers.",
          "Claude generates first-draft documentation from component specs and design rationale notes. Designers review and refine in 45 minutes instead of 4 hours.",
          "75%","#f59e0b")
      )}

      {cs("handoff", "06", "Developer Handoff",
        phaseCard("Phase 05","Engineering Handoff","Copilot · Axe Script · Style Dictionary AI",
          "Handoff required manual annotation of spacing, states, interactions, and accessibility notes — often missed or inconsistent, causing engineering re-work.",
          "Automated annotation scripts flag missing states and accessibility gaps before handoff. Copilot generates Storybook stories from Figma specs. Zero manual ARIA labelling.",
          "65%","#fb7185")
      )}

      {cs("optimisation", "07", "Optimisation",
        phaseCard("Phase 06","Testing & Optimisation","Maze AI · Hotjar AI · Lookback",
          "Usability test analysis required 2 days of manual session review, note-taking, and pattern identification across 8–10 participant recordings.",
          "AI-generated session summaries and clip highlights. Maze AI identifies task failure patterns and suggests design improvements. Analysis time cut from 2 days to 4 hours.",
          "50%","#c084fc")
      )}

      {cs("adoption", "08", "Team Adoption",
        <div className="space-y-3">
          <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-6" style={{ fontFamily:"'Inter',sans-serif" }}>
            Rolling out 12 AI tools across a 60-person org required a structured change management approach — not a mandate. The adoption model moved in three phases.
          </p>
          {[
            { phase:"Pilot · Weeks 1–4", who:"4 volunteers across research, product design, and systems", goal:"Identify friction points, document time savings, gather qualitative feedback before wider rollout.", status:"Complete" },
            { phase:"Early Adopters · Weeks 5–12", who:"20% of org — self-selected from pilot feedback sessions", goal:"Scale usage, develop internal playbooks, create training resources from real workflows.", status:"Complete" },
            { phase:"Org-wide · Weeks 13–24", who:"Full 60-person design organisation", goal:"Mandatory training programme (4 hours), tool access provisioned, weekly AI office hours launched.", status:"Complete" },
          ].map((p, i) => (
            <div key={i} className="rounded-2xl border border-border p-5 flex gap-5 hover:border-white/14 transition-colors" style={{ background:"rgba(255,255,255,0.02)" }}>
              <div className="shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-bold" style={{ background:`${accent}15`, color:accent, fontFamily:"'JetBrains Mono',monospace" }}>{String(i+1).padStart(2,"0")}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1.5 flex-wrap"><span className="text-sm font-bold text-foreground/85" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{p.phase}</span><span className="text-[9px] px-2 py-0.5 rounded-full border" style={{ color:"#34d399", borderColor:"#34d39940", background:"rgba(52,211,153,0.08)", fontFamily:"'JetBrains Mono',monospace" }}>{p.status}</span></div>
                <div className="text-[10px] text-muted-foreground/40 mb-2" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{p.who}</div>
                <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{p.goal}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {cs("results", "09", "Results",
        <>
          <AIProcessFlow />
          <div className="mt-6 mb-8"><AIToolMatrix /></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {[["60%","Documentation time saved","Across all components and patterns","#a78bfa"],["10×","Concepts explored per sprint","vs. pre-AI ideation sessions","#60a5fa"],["75%","Faster research synthesis","48hr insights vs. 2-week lag","#34d399"],["80%","Less handoff rework","Engineering flag rate post-AI review","#f59e0b"],["45%","Faster time-to-prototype","Interactive prototype per screen","#fb7185"],["3×","More edge cases covered","AI flags missing states pre-review","#c084fc"]].map(([v,l,s,c],i) => (
              <div key={i} className="rounded-2xl border border-border p-5 relative overflow-hidden hover:border-white/14 transition-colors" style={{ background:`${c}06` }}>
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${c}50,transparent)` }} />
                <div className="text-2xl font-bold mb-1" style={{ color:c as string, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{v}</div>
                <div className="text-xs font-semibold text-foreground/80 mb-0.5" style={{ fontFamily:"'Inter',sans-serif" }}>{l}</div>
                <div className="text-[10px] text-muted-foreground/40" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{s}</div>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-10 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div><p className="text-sm font-semibold text-foreground/80 mb-1" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>Want to explore AI integration for your design org?</p></div>
            <div className="flex gap-3"><button onClick={onBack} className="px-5 py-2.5 rounded-xl text-sm border border-border text-muted-foreground hover:text-foreground transition-all" style={{ fontFamily:"'Inter',sans-serif" }}>← Back</button><button onClick={() => { onBack(); setTimeout(() => document.querySelector("#contact")?.scrollIntoView({ behavior:"smooth" }), 300); }} className="px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all hover:opacity-90" style={{ background:`linear-gradient(135deg,${accent},#d97706)`, fontFamily:"'Inter',sans-serif", boxShadow:`0 4px 16px ${accent}30` }}>Get in Touch</button></div>
          </div>
        </>
      )}
    </BaseCaseStudy>
  );
}

/* ════════════════════════════════════════════
   CAREER JOURNEY PAGE
════════════════════════════════════════════ */

const CAREER_TOC = [
  { id: "story",      label: "My Story" },
  { id: "timeline",   label: "Career Timeline" },
  { id: "skills",     label: "Skills Evolution" },
  { id: "leadership", label: "Leadership Growth" },
  { id: "industries", label: "Industries" },
  { id: "awards",     label: "Recognition" },
  { id: "lessons",    label: "Lessons" },
  { id: "ahead",      label: "Looking Ahead" },
  { id: "reflection", label: "Final Reflection" },
];

const CAREER_MILESTONES_FULL = [
  {
    period: "2009 – 2010", role: "Graphic Designer", company: "Synergy Display Solutions",
    color: "#6b6b7a", rgb: "107,107,122", icon: PenLine,
    focus: ["Retail Branding","Marketing Communication","Typography","Print Design","Visual Storytelling"],
    lesson: "Great communication begins with visual clarity.",
  },
  {
    period: "2010 – 2011", role: "Graphic Designer", company: "Nexino Group",
    color: "#60a5fa", rgb: "96,165,250", icon: Monitor,
    focus: ["Packaging Design","Brand Identity","Consumer Experiences","Retail Design"],
    lesson: "Design should always support business goals.",
  },
  {
    period: "2011 – 2012", role: "Compositor", company: "FutureWorks",
    color: "#818cf8", rgb: "129,140,248", icon: Sparkles,
    focus: ["Hollywood Productions","Titanic 3D","John Carter","Visual Effects","Digital Production"],
    lesson: "Precision and collaboration are essential in large-scale creative production.",
  },
  {
    period: "2012 – 2014", role: "Senior Visualizer", company: "Redsun Production & Marketing",
    color: "#a78bfa", rgb: "167,139,250", icon: Brain,
    focus: ["Digital Publishing","Creative Campaigns","Interactive Media","Marketing"],
    lesson: "Great storytelling creates memorable experiences.",
    milestone: undefined,
  },
  {
    period: "2014 – 2019", role: "UI / UX Designer", company: "Access Healthcare",
    color: "#c084fc", rgb: "192,132,252", icon: MousePointer2,
    focus: ["Enterprise Healthcare","User Research","Usability","Information Architecture","Interaction Design"],
    lesson: "Beautiful interfaces matter — but solving user problems matters more.",
    milestone: "Transitioned from Visual Design into Enterprise UX.",
  },
  {
    period: "2019 – 2024", role: "Project Manager – UI/UX", company: "Clarity Travel Technology Solutions",
    color: "#34d399", rgb: "52,211,153", icon: Target,
    focus: ["Enterprise SaaS","Travel Technology","UX Strategy","Product Thinking","Team Leadership","Cross-functional Collaboration"],
    projects: ["Enterprise Travel Platforms","Workflow Management","Enterprise Applications"],
    lesson: "Great products emerge when design, business, and engineering work together.",
  },
  {
    period: "2024 – Present", role: "Associate Manager – User Experience Design", company: "Bounteous",
    color: "#a78bfa", rgb: "167,139,250", icon: Cpu,
    focus: ["Enterprise UX","UX Strategy","Design Systems","AI-Augmented UX","Leadership","Mentoring"],
    projects: ["ARCONE Enterprise Platform","Enterprise Experience Design System","Nestlé Coffee Partners","UX Audits","AI Workflows"],
    lesson: "Leadership is about enabling teams to succeed — not making every design decision yourself.",
    active: true,
  },
];

const CAREER_SKILLS_EVOLUTION = [
  { stage: "Visual Storytelling",     year: "2009", desc: "Typography, brand identity, and print communication foundations.",           color: "#6b6b7a" },
  { stage: "UI Design",               year: "2011", desc: "Interface design, digital layouts, and visual interaction principles.",       color: "#60a5fa" },
  { stage: "UX Design",               year: "2014", desc: "User research, usability testing, and information architecture.",             color: "#818cf8" },
  { stage: "Product Design",          year: "2016", desc: "End-to-end product thinking across enterprise applications.",                 color: "#a78bfa" },
  { stage: "UX Strategy",             year: "2019", desc: "Aligning design decisions with business goals and product roadmaps.",         color: "#c084fc" },
  { stage: "Design Leadership",       year: "2021", desc: "Leading design teams, reviews, and cross-functional collaboration.",          color: "#34d399" },
  { stage: "Enterprise Design Systems", year: "2022", desc: "Token architecture, component governance, and scalable delivery.",         color: "#f59e0b" },
  { stage: "AI-Augmented UX",         year: "2024", desc: "Integrating AI across research, design, documentation, and handoff.",        color: "#a78bfa", active: true },
];

const CAREER_LEADERSHIP_EVOLUTION = [
  { stage: "Individual Contributor",  desc: "Designing interfaces and solving user problems independently.",                           color: "#6b6b7a" },
  { stage: "Feature Owner",           desc: "Owning end-to-end design for product features and user flows.",                           color: "#60a5fa" },
  { stage: "Project Lead",            desc: "Leading design across full project engagements with cross-functional teams.",             color: "#818cf8" },
  { stage: "UX Lead",                 desc: "Setting UX direction, mentoring junior designers, and driving quality standards.",        color: "#a78bfa" },
  { stage: "Associate Manager",       desc: "Leading UX strategy, audits, design systems, and AI-enabled workflows at Bounteous.",    color: "#c084fc" },
  { stage: "Enterprise UX Leader",    desc: "Influencing products, teams, and organisational design strategy at scale.",               color: "#34d399", active: true },
];

const CAREER_INDUSTRIES = [
  { name: "Healthcare",               desc: "Enterprise clinical workflows, patient experiences, and healthcare application UX.",         color: "#fb7185" },
  { name: "Travel Technology",        desc: "B2B travel platforms, booking engines, and enterprise operations tools.",                   color: "#60a5fa" },
  { name: "Retail",                   desc: "Consumer retail branding, packaging design, and commerce experiences.",                     color: "#34d399" },
  { name: "Consumer Products",        desc: "Brand identity, packaging, and marketing communication for consumer brands.",               color: "#f59e0b" },
  { name: "Enterprise SaaS",          desc: "Multi-module enterprise platforms, workflow tools, and operational dashboards.",            color: "#818cf8" },
  { name: "AI Platforms",             desc: "AI-powered enterprise experiences with intelligent search and knowledge management.",       color: "#a78bfa" },
  { name: "Digital Transformation",   desc: "Modernizing enterprise digital products through UX strategy and design systems.",          color: "#c084fc" },
  { name: "Enterprise Design Systems", desc: "Scalable design infrastructure powering multiple products with consistent foundations.", color: "#60a5fa" },
];

const CAREER_AWARDS_TIMELINE = [
  { year: "2015", title: "Support Enthusiasts",  org: "Access Healthcare",                  color: "#6b6b7a" },
  { year: "2017", title: "Spreading Smiles",     org: "Access Healthcare",                  color: "#818cf8" },
  { year: "2018", title: "Gem Award",            org: "Access Healthcare",                  color: "#818cf8" },
  { year: "2022", title: "Helping Hands",        org: "Clarity Travel Technology Solutions", color: "#a78bfa" },
  { year: "2023", title: "Leadership Award",     org: "Clarity Travel Technology Solutions", color: "#f59e0b" },
  { year: "2025", title: "Customer First Award", org: "Bounteous",                          color: "#f59e0b", active: true },
];

const CAREER_LESSONS = [
  { n: "01", lesson: "Design begins with empathy.",                                    color: "#60a5fa" },
  { n: "02", lesson: "Systems scale better than individual effort.",                  color: "#a78bfa" },
  { n: "03", lesson: "Consistency enables innovation.",                               color: "#818cf8" },
  { n: "04", lesson: "Business success and user success go hand in hand.",            color: "#34d399" },
  { n: "05", lesson: "Leadership means creating opportunities for others.",           color: "#c084fc" },
  { n: "06", lesson: "AI amplifies thoughtful design — it never replaces human judgment.", color: "#f59e0b" },
];

/* ── Module-level section wrapper — stable reference, no remount on scroll ── */
function CJSection({ id, n, label, children }: { id: string; n: string; label: string; children: React.ReactNode }) {
  return (
    <section id={`cj-${id}`} className="py-20 border-t border-border">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="text-xs font-medium shrink-0" style={{ color: "#a78bfa", fontFamily: "'JetBrains Mono',monospace" }}>{n}</span>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{label}</h2>
      </div>
      {children}
    </section>
  );
}

export function CareerJourneyPage({ onBack, onNavigate }: { onBack: () => void; onNavigate?: (view: string) => void }) {
  const progress = useScrollProgress();
  const active = useActiveSectionBase(CAREER_TOC.map(t => t.id), "cj-");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(`cj-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Sticky header */}
      <div className="fixed top-0 left-0 right-0 z-50 border-b border-border"
        style={{ background: "rgba(9,9,11,0.92)", backdropFilter: "blur(20px)" }}>
        <div className="absolute bottom-0 left-0 h-[1px] transition-all duration-150"
          style={{ width: `${progress}%`, background: "linear-gradient(90deg,#7c3aed,#a78bfa)" }} />
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-4">
          <button onClick={onBack}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors shrink-0"
            style={{ fontFamily: "'Inter',sans-serif" }}>
            <ArrowRight size={12} className="rotate-180" />Portfolio
          </button>
          <div className="w-px h-4 bg-border shrink-0" />
          <span className="text-xs font-semibold text-foreground/80 truncate" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
            Career Journey
          </span>
          <div className="ml-auto hidden lg:flex items-center gap-1">
            {CAREER_TOC.slice(0, 6).map(t => (
              <button key={t.id} onClick={() => scrollTo(t.id)}
                className="px-2.5 py-1 text-[10px] rounded-lg transition-all duration-200"
                style={{ fontFamily: "'JetBrains Mono',monospace", color: active === t.id ? "#a78bfa" : "rgba(236,236,236,0.35)", background: active === t.id ? "rgba(167,139,250,0.08)" : "transparent" }}>
                {t.label}
              </button>
            ))}
            <span className="text-muted-foreground/30 text-xs px-1">···</span>
          </div>
          <button className="lg:hidden ml-auto p-1.5 text-muted-foreground" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile TOC */}
      {menuOpen && (
        <div className="fixed top-14 left-0 right-0 z-40 border-b border-border lg:hidden"
          style={{ background: "rgba(9,9,11,0.97)", backdropFilter: "blur(20px)" }}>
          <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-2 gap-1">
            {CAREER_TOC.map(t => (
              <button key={t.id} onClick={() => scrollTo(t.id)}
                className="text-left px-3 py-2 text-xs rounded-lg hover:bg-white/5 transition-colors"
                style={{ color: active === t.id ? "#a78bfa" : "rgba(236,236,236,0.5)", fontFamily: "'Inter',sans-serif" }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hero */}
      <div className="pt-14 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
          <div className="absolute top-0 left-1/4 w-96 h-96"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)", filter: "blur(48px)" }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 relative">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-border"
              style={{ background: "rgba(167,139,250,0.06)" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-medium" style={{ color: "#a78bfa", fontFamily: "'JetBrains Mono',monospace" }}>
                16+ Years · UX Design Leadership
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.0] text-foreground mb-5"
              style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
              Career{" "}
              <span style={{ background: "linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Journey.
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4 max-w-2xl"
              style={{ fontFamily: "'Inter',sans-serif" }}>
              From visual storytelling to enterprise UX leadership — 16+ years of building products, systems, and teams that create meaningful business impact.
            </p>
            <p className="text-base text-muted-foreground/60 leading-relaxed max-w-2xl"
              style={{ fontFamily: "'Inter',sans-serif" }}>
              Every stage of my career added a new perspective. Beginning with graphic design and visual communication, my journey evolved through user experience, enterprise product design, design systems, leadership, and AI-enabled workflows. Today, I help organisations transform complex business challenges into scalable digital experiences.
            </p>
          </div>

          {/* Animated career timeline strip */}
          <div className="relative max-w-3xl">
            <div className="absolute top-5 left-4 right-4 h-px"
              style={{ background: "linear-gradient(90deg,rgba(107,107,122,0.2),rgba(167,139,250,0.6),rgba(167,139,250,0.9))" }} />
            <div className="grid grid-cols-6 gap-0 relative">
              {[["2009","Visual Design"],["2012","Digital Media"],["2014","Enterprise UX"],["2019","UX Strategy"],["2024","Leadership"],["Now","AI-Augmented"]].map(([yr, lbl], i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.1, ease: [0.25,0.1,0.25,1] }}
                  className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center mb-2"
                    style={{ background: i === 5 ? "linear-gradient(135deg,rgba(167,139,250,0.25),rgba(124,58,237,0.15))" : `rgba(255,255,255,${0.02+i*0.01})`, border: `1px solid ${i === 5 ? "rgba(167,139,250,0.5)" : `rgba(255,255,255,${0.06+i*0.02})`}`, boxShadow: i === 5 ? "0 0 16px rgba(167,139,250,0.25)" : "none" }}>
                    {i === 5 && <div className="absolute inset-0 rounded-full animate-ping" style={{ background: "rgba(167,139,250,0.15)", animationDuration: "2.4s" }} />}
                    <span className="relative text-[8px] font-bold" style={{ color: i === 5 ? "#a78bfa" : `rgba(236,236,236,${0.3+i*0.12})`, fontFamily: "'JetBrains Mono',monospace" }}>{yr}</span>
                  </div>
                  <span className="text-[8px] leading-tight" style={{ color: i === 5 ? "rgba(167,139,250,0.7)" : `rgba(236,236,236,${0.25+i*0.1})`, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{lbl}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main layout: TOC + content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">

          {/* Sticky TOC sidebar */}
          <aside className="hidden lg:block col-span-3">
            <div className="sticky top-20 py-8">
              <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-4" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Contents</div>
              <nav className="space-y-0.5">
                {CAREER_TOC.map(t => (
                  <button key={t.id} onClick={() => scrollTo(t.id)}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs transition-all duration-200 flex items-center gap-2.5"
                    style={{ fontFamily: "'Inter',sans-serif", color: active === t.id ? "#ececec" : "rgba(236,236,236,0.35)", background: active === t.id ? "rgba(167,139,250,0.07)" : "transparent" }}>
                    <div className="w-1 h-1 rounded-full shrink-0" style={{ background: active === t.id ? "#a78bfa" : "rgba(255,255,255,0.15)" }} />
                    {t.label}
                  </button>
                ))}
              </nav>
              <div className="mt-8 pt-6 border-t border-border">
                <button onClick={onBack}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-muted-foreground/40 hover:text-muted-foreground transition-colors"
                  style={{ fontFamily: "'Inter',sans-serif" }}>
                  <ArrowRight size={12} className="rotate-180" />Back to Portfolio
                </button>
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="col-span-12 lg:col-span-9 pb-32">

            {/* 01 — My Story */}
            <CJSection id="story" n="01" label="Every Experience Built the Next One">
              <div className="space-y-4 max-w-2xl">
                <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily: "'Inter',sans-serif" }}>
                  My career didn't follow a straight line. It followed curiosity — and every detour taught me something that the next role required. Graphic design taught me to communicate with clarity. VFX production taught me precision and collaboration at scale. Healthcare UX taught me that design decisions have real consequences. Travel technology taught me that great enterprise products emerge from the intersection of business, design, and engineering.
                </p>
                <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily: "'Inter',sans-serif" }}>
                  Each industry introduced new constraints, new stakeholders, and new definitions of success. Each role expanded my thinking beyond the interface — toward systems, strategy, and the organisational dynamics that determine whether good design actually ships.
                </p>
                <p className="text-[15px] text-foreground/80 leading-[1.8] font-medium" style={{ fontFamily: "'Inter',sans-serif" }}>
                  Today I combine design thinking, systems thinking, business strategy, and AI-enabled workflows to help organisations build scalable digital products.
                </p>
              </div>
            </CJSection>

            {/* 02 — Career Timeline */}
            <CJSection id="timeline" n="02" label="Career Timeline">
              <div className="relative">
                {/* Vertical connector */}
                <div className="absolute left-[19px] top-5 bottom-5 w-px hidden md:block pointer-events-none"
                  style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.04) 0%, rgba(167,139,250,0.7) 100%)" }} />

                <div className="space-y-4">
                  {CAREER_MILESTONES_FULL.map((m, i) => {
                    const Icon = m.icon;
                    return (
                      <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.06 }}
                        className="flex gap-5 items-start group">
                        {/* Node */}
                        <div className="hidden md:flex shrink-0 flex-col items-center" style={{ width: 40 }}>
                          {(m as any).active ? (
                            <div className="relative">
                              <div className="absolute inset-0 rounded-full animate-ping" style={{ background: `${m.color}20`, animationDuration: "2.4s" }} />
                              <div className="relative w-10 h-10 rounded-full flex items-center justify-center z-10"
                                style={{ background: `${m.color}15`, border: `1.5px solid ${m.color}55`, boxShadow: `0 0 16px ${m.color}25` }}>
                                <Icon size={14} style={{ color: m.color }} />
                              </div>
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-full flex items-center justify-center"
                              style={{ background: `rgba(${m.rgb},0.06)`, border: `1px solid rgba(${m.rgb},0.25)` }}>
                              <Icon size={13} style={{ color: m.color }} />
                            </div>
                          )}
                        </div>

                        {/* Card */}
                        <div className="flex-1 rounded-[20px] border overflow-hidden transition-all duration-300 hover:border-white/14"
                          style={{ borderColor: (m as any).active ? `${m.color}35` : "rgba(255,255,255,0.07)", background: (m as any).active ? `linear-gradient(135deg,rgba(${m.rgb},0.06) 0%,rgba(17,17,20,0.4) 60%)` : "#111114" }}>
                          {(m as any).active && <div className="h-px" style={{ background: `linear-gradient(90deg,transparent,${m.color}55,transparent)` }} />}
                          <div className="p-6 md:p-8">
                            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                              <div>
                                <span className="text-[10px] font-medium" style={{ color: m.color, fontFamily: "'JetBrains Mono',monospace" }}>{m.period}</span>
                                {(m as any).active && <span className="ml-2 text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: `${m.color}12`, color: m.color, border: `1px solid ${m.color}30`, fontFamily: "'JetBrains Mono',monospace" }}>CURRENT</span>}
                                <h3 className="text-lg font-bold text-foreground mt-1" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{m.role}</h3>
                                <p className="text-sm text-muted-foreground/60" style={{ fontFamily: "'Inter',sans-serif" }}>{m.company}</p>
                              </div>
                            </div>

                            <div className="h-px bg-border mb-5" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                              <div>
                                <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Focus Areas</div>
                                <div className="flex flex-wrap gap-1.5">
                                  {m.focus.map(f => (
                                    <span key={f} className="text-[10px] px-2 py-0.5 rounded-md border border-border text-muted-foreground/55"
                                      style={{ fontFamily: "'JetBrains Mono',monospace", background: "rgba(255,255,255,0.02)" }}>{f}</span>
                                  ))}
                                </div>
                              </div>
                              <div>
                                {(m as any).projects && (
                                  <div className="mb-3">
                                    <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-2" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Major Projects</div>
                                    {(m as any).projects.map((p: string) => (
                                      <div key={p} className="flex items-center gap-2 text-xs text-muted-foreground/60 mb-1" style={{ fontFamily: "'Inter',sans-serif" }}>
                                        <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: m.color }} />{p}
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {(m as any).milestone && (
                                  <div className="mb-3">
                                    <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-1" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Major Milestone</div>
                                    <p className="text-xs font-medium" style={{ color: m.color, fontFamily: "'Inter',sans-serif" }}>{(m as any).milestone}</p>
                                  </div>
                                )}
                                <div className="rounded-xl p-3 relative overflow-hidden" style={{ background: `rgba(${m.rgb},0.06)`, border: `1px solid rgba(${m.rgb},0.15)` }}>
                                  <div className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full" style={{ background: m.color }} />
                                  <div className="pl-3">
                                    <div className="text-[8px] uppercase tracking-widest mb-1" style={{ color: m.color, fontFamily: "'JetBrains Mono',monospace" }}>Key Learning</div>
                                    <p className="text-[11px] text-foreground/70 italic leading-relaxed" style={{ fontFamily: "'Inter',sans-serif" }}>"{m.lesson}"</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </CJSection>

            {/* 03 — Skills Evolution */}
            <CJSection id="skills" n="03" label="Skills Evolution">
              <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily: "'Inter',sans-serif" }}>
                Each stage expanded my capabilities — building on what came before rather than replacing it. Every skill I developed remains active in how I approach enterprise UX today.
              </p>
              <div className="relative">
                <div className="absolute left-[19px] top-5 bottom-5 w-px hidden md:block"
                  style={{ background: "linear-gradient(to bottom,rgba(255,255,255,0.04),rgba(167,139,250,0.7))" }} />
                <div className="space-y-2">
                  {CAREER_SKILLS_EVOLUTION.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.07, ease: [0.25,0.1,0.25,1] }}
                      className="flex items-center gap-4 group">
                      <div className="hidden md:flex shrink-0 items-center justify-center w-10 h-10 rounded-full relative z-10"
                        style={{ background: (s as any).active ? `${s.color}18` : `rgba(255,255,255,0.03)`, border: `1px solid ${(s as any).active ? s.color+"45" : `rgba(255,255,255,0.08)`}`, boxShadow: (s as any).active ? `0 0 14px ${s.color}20` : "none" }}>
                        <span className="text-[9px] font-bold" style={{ color: s.color, fontFamily: "'JetBrains Mono',monospace" }}>{String(i+1).padStart(2,"0")}</span>
                      </div>
                      <div className="flex-1 rounded-xl border border-border p-4 hover:border-white/14 transition-colors"
                        style={{ background: `${s.color}05` }}>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-sm font-bold" style={{ color: s.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{s.stage}</span>
                          <span className="text-[9px] text-muted-foreground/30" style={{ fontFamily: "'JetBrains Mono',monospace" }}>since {s.year}</span>
                          <span className="text-[11px] text-muted-foreground/55 flex-1" style={{ fontFamily: "'Inter',sans-serif" }}>{s.desc}</span>
                          {(s as any).active && <span className="text-[8px] px-1.5 py-0.5 rounded-full" style={{ color: s.color, background: `${s.color}12`, border: `1px solid ${s.color}25`, fontFamily: "'JetBrains Mono',monospace" }}>NOW</span>}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CJSection>

            {/* 04 — Leadership Evolution */}
            <CJSection id="leadership" n="04" label="Leadership Growth">
              <p className="text-[15px] text-muted-foreground leading-[1.8] max-w-2xl mb-8" style={{ fontFamily: "'Inter',sans-serif" }}>
                My role evolved from designing interfaces to influencing products, teams, and organisational strategy. Leadership wasn't a title change — it was a gradual expansion of responsibility, perspective, and impact.
              </p>
              <div className="relative">
                <div className="absolute hidden sm:block top-5 left-4 right-4 h-px"
                  style={{ background: "linear-gradient(90deg,rgba(107,107,122,0.2),rgba(167,139,250,0.6) 70%,rgba(52,211,153,0.8))" }} />
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 sm:gap-0 relative">
                  {CAREER_LEADERSHIP_EVOLUTION.map((l, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.09, ease: [0.25,0.1,0.25,1] }}
                      className="flex flex-col items-center text-center sm:px-2 cursor-default group">
                      <div className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110"
                        style={{ background: (l as any).active ? `${l.color}18` : `rgba(255,255,255,${0.02+i*0.01})`, border: `1px solid ${(l as any).active ? l.color+"45" : `rgba(255,255,255,${0.06+i*0.02})`}`, boxShadow: (l as any).active ? `0 0 14px ${l.color}25` : "none" }}>
                        {(l as any).active && <div className="absolute inset-0 rounded-full animate-ping" style={{ background: `${l.color}15`, animationDuration: "2.4s" }} />}
                        <span className="relative text-[8px] font-bold" style={{ color: l.color, fontFamily: "'JetBrains Mono',monospace" }}>{String(i+1).padStart(2,"0")}</span>
                      </div>
                      <div className="text-[10px] font-bold mb-1 leading-tight" style={{ color: (l as any).active ? l.color : `rgba(236,236,236,${0.4+i*0.1})`, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{l.stage}</div>
                      <div className="text-[8px] text-muted-foreground/35 leading-tight hidden sm:block" style={{ fontFamily: "'Inter',sans-serif" }}>{l.desc}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CJSection>

            {/* 05 — Industries */}
            <CJSection id="industries" n="05" label="Industries &amp; Domains">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {CAREER_INDUSTRIES.map((ind, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.06, ease: [0.25,0.1,0.25,1] }}
                    className="rounded-2xl border border-border p-5 hover:border-white/14 transition-colors"
                    style={{ background: `${ind.color}05` }}>
                    <div className="w-2.5 h-2.5 rounded-full mb-3" style={{ background: ind.color }} />
                    <div className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{ind.name}</div>
                    <p className="text-[10px] text-muted-foreground/55 leading-relaxed" style={{ fontFamily: "'Inter',sans-serif" }}>{ind.desc}</p>
                  </motion.div>
                ))}
              </div>
            </CJSection>

            {/* 06 — Recognition */}
            <CJSection id="awards" n="06" label="Recognition">
              <p className="text-sm text-muted-foreground/60 mb-8 italic" style={{ fontFamily: "'Inter',sans-serif" }}>
                Recognition reflects trust, collaboration, and the success of the teams and products I've had the privilege to contribute to.
              </p>
              <div className="space-y-1">
                {CAREER_AWARDS_TIMELINE.map((award, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.07, ease: [0.25,0.1,0.25,1] }}
                    className="flex items-center gap-5 py-4 border-b border-border group hover:border-white/14 transition-colors">
                    <span className="text-[10px] font-medium w-12 shrink-0" style={{ color: award.color, fontFamily: "'JetBrains Mono',monospace" }}>{award.year}</span>
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: award.color, boxShadow: (award as any).active ? `0 0 8px ${award.color}50` : "none" }} />
                    <div className="flex-1">
                      <span className="text-sm font-semibold text-foreground/85" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{award.title}</span>
                      <span className="text-muted-foreground/30 mx-2">·</span>
                      <span className="text-xs text-muted-foreground/50" style={{ fontFamily: "'Inter',sans-serif" }}>{award.org}</span>
                    </div>
                    {(award as any).active && <span className="text-[9px] px-2 py-0.5 rounded-full" style={{ color: award.color, background: `${award.color}12`, border: `1px solid ${award.color}25`, fontFamily: "'JetBrains Mono',monospace" }}>2025</span>}
                  </motion.div>
                ))}
              </div>
            </CJSection>

            {/* 07 — Lessons */}
            <CJSection id="lessons" n="07" label="Lessons That Shaped My Career">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {CAREER_LESSONS.map((l, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: i * 0.08, ease: [0.25,0.1,0.25,1] }}
                    className="rounded-2xl border border-border p-6 relative overflow-hidden hover:border-white/14 transition-all duration-300"
                    style={{ background: `${l.color}05` }}>
                    <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg,transparent,${l.color}40,transparent)` }} />
                    <div className="text-2xl font-bold mb-3 opacity-15" style={{ color: l.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{l.n}</div>
                    <p className="text-sm font-semibold text-foreground/85 leading-relaxed" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>{l.lesson}</p>
                  </motion.div>
                ))}
              </div>
            </CJSection>

            {/* 08 — Looking Ahead */}
            <CJSection id="ahead" n="08" label="The Next Chapter">
              <div className="grid grid-cols-12 gap-8 items-start">
                <div className="col-span-12 lg:col-span-7">
                  <p className="text-[15px] text-muted-foreground leading-[1.8] mb-6" style={{ fontFamily: "'Inter',sans-serif" }}>
                    The next chapter continues the same principles that shaped the last 16 years — focus on the user, build systems that scale, and create environments where great design consistently happens.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {["Enterprise UX Leadership","Design Systems","Product Strategy","AI-Augmented Design","Design Operations","Mentoring Design Teams"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#a78bfa" }} />
                        <span className="text-sm text-muted-foreground/70" style={{ fontFamily: "'Inter',sans-serif" }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-5">
                  <div className="rounded-2xl border border-border p-6" style={{ background: "rgba(167,139,250,0.04)" }}>
                    <div className="text-[9px] text-muted-foreground/40 uppercase tracking-widest mb-3" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Mission</div>
                    <p className="text-base font-semibold text-foreground/85 leading-[1.5]" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
                      Building scalable digital products that create measurable business value through enterprise UX leadership, design systems, and thoughtful collaboration.
                    </p>
                  </div>
                </div>
              </div>
            </CJSection>

            {/* 09 — Final Reflection */}
            <CJSection id="reflection" n="09" label="If I Could Start Again...">
              <div className="rounded-[20px] border border-border p-8 lg:p-14 mb-12 relative overflow-hidden"
                style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.06) 0%,rgba(17,17,20,0) 60%)" }}>
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(167,139,250,0.5),transparent)" }} />
                <div className="absolute top-6 left-7 text-[100px] font-bold leading-none pointer-events-none select-none" style={{ color: "rgba(167,139,250,0.05)", fontFamily: "'Bricolage Grotesque',sans-serif" }}>"</div>
                <div className="relative max-w-2xl">
                  <blockquote className="text-xl md:text-2xl font-semibold text-foreground/88 leading-[1.35] mb-5" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
                    "Don't focus on mastering tools — focus on understanding people, systems, and the business problems you're trying to solve. Tools will change. Great thinking, curiosity, and empathy will always remain relevant."
                  </blockquote>
                  <p className="text-sm text-muted-foreground/60" style={{ fontFamily: "'Inter',sans-serif" }}>
                    If I could give one piece of advice to my younger self, this would be it.
                  </p>
                </div>
              </div>

              {/* Final CTA */}
              <div className="rounded-[20px] border border-border p-8 lg:p-10 relative overflow-hidden"
                style={{ background: "rgba(255,255,255,0.015)" }}>
                <h3 className="text-2xl font-bold text-foreground mb-3" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
                  {"Let's Build What's Next"}
                </h3>
                <p className="text-sm text-muted-foreground/70 leading-relaxed mb-8 max-w-lg" style={{ fontFamily: "'Inter',sans-serif" }}>
                  Whether you're modernizing enterprise products, establishing a scalable design system, or building AI-powered experiences, I'd love to connect and explore how great design can create meaningful business impact.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => { onBack(); setTimeout(() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" }), 300); }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                    style={{ background: "linear-gradient(135deg,#a78bfa,#7c3aed)", fontFamily: "'Inter',sans-serif", boxShadow: "0 4px 16px rgba(124,58,237,0.3)" }}>
                    Explore Case Studies <ArrowRight size={14} />
                  </button>
                  <a href={resumePDF} download="Aditya_Sivakumar_UX_Resume_Jul_2026.pdf" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm border border-border text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
                    style={{ fontFamily: "'Inter',sans-serif" }}>
                    <ArrowUpRight size={13} />Download Resume
                  </a>
                  <button onClick={() => { onBack(); setTimeout(() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }), 300); }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm border border-border text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
                    style={{ fontFamily: "'Inter',sans-serif" }}>
                    Contact Me
                  </button>
                </div>
              </div>
            </CJSection>

          </div>
        </div>
      </div>
    </div>
  );
}
