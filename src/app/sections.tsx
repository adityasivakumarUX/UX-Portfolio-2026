import { useState, useEffect, useRef } from "react";
import resumePDF from "@/imports/Aditya_Sivakumar_UX_Resume_Jul_2026.pdf";
import { motion } from "motion/react";
import {
  Menu, X, ArrowRight, ArrowUpRight, Layers, Users, Zap, Award,
  BarChart3, GitBranch, Sparkles, Mail, MapPin, ExternalLink,
  ChevronRight, CheckCircle2, Code2, Brain, Target, TrendingUp,
  Shield, Globe, MousePointer2, PenLine, Monitor, Cpu, HeartPulse,
  Building2, ShoppingBag, Plane, TrendingDown, Zap as ZapIcon,
  LayoutGrid, GalleryVertical, Phone,
} from "lucide-react";
import {
  SectionLabel, SectionHeading, Card, BentoCard,
  Sparkline, ArcRing, DotGrid, ScreenStack, stageColor, useCountUp,
} from "./shared";

export const NAV_LINKS = [
  { label: "About",        href: "#about" },
  { label: "Case Studies", href: "#work" },
  { label: "Approach",     href: "#approach" },
  { label: "Recognition",  href: "#recognition" },
  { label: "Contact",      href: "#contact" },
];

const METRICS = [
  { value: "12+", label: "Years of Experience", sub: "Enterprise & consumer products" },
  { value: "4", label: "Design Systems Built", sub: "Adopted by 200+ engineers" },
  { value: "60+", label: "Designers Led", sub: "Across 3 continents" },
  { value: "3×", label: "Faster Time-to-Ship", sub: "Via systems & process ops" },
  { value: "$2B+", label: "Product Revenue Influenced", sub: "Through UX-led initiatives" },
  { value: "94", label: "Average NPS Score", sub: "Across flagship products" },
];

export const CAREER_MILESTONES = [
  {
    num: "01",
    period: "2009 – 2012",
    title: "Building a Strong Visual Foundation",
    role: "Graphic Designer · Compositor",
    company: "Synergy Display Solutions · Nexino Group · FutureWorks",
    focus: "Brand Identity · Visual Communication · VFX",
    icon: PenLine,
    color: "#6b6b7a",
    colorRgb: "107,107,122",
    achievements: [
      "Designed retail displays, packaging, and brand communication materials at Synergy Display Solutions and Nexino Group — building deep expertise in visual hierarchy and typography",
      "Created consumer marketing assets for leading brands, establishing a foundation in how design communicates at scale",
      "Worked on stereoscopic VFX conversion at FutureWorks for Hollywood productions including Titanic 3D, John Carter, and Abraham Lincoln: Vampire Hunter",
    ],
    learning: "Great UX starts with great visual craft. Typography, hierarchy, and brand storytelling are not decoration — they are the foundation of every communication decision that follows.",
    active: false,
  },
  {
    num: "02",
    period: "2012 – 2014",
    title: "Discovering Digital Storytelling",
    role: "Senior Visualizer",
    company: "Redsun Production & Marketing",
    focus: "Digital Publishing · Creative Campaigns · Multimedia",
    icon: Monitor,
    color: "#60a5fa",
    colorRgb: "96,165,250",
    achievements: [
      "Led digital publishing initiatives and creative campaigns for consumer brands — bridging print design expertise with emerging digital channels",
      "Developed multimedia experiences that expanded visual storytelling from static to interactive formats",
      "Built foundational expertise in digital design systems that would directly inform later UX and product work",
    ],
    learning: "Moving from print to digital taught me that design is not about pixels or paper — it is about how people engage with information at every touchpoint.",
    active: false,
  },
  {
    num: "03",
    period: "2014 – 2019",
    title: "Entering Healthcare UX",
    role: "UI / UX Designer",
    company: "Access Healthcare",
    focus: "Healthcare UX · Research · Interaction Design",
    icon: MousePointer2,
    color: "#818cf8",
    colorRgb: "129,140,248",
    achievements: [
      "Designed enterprise healthcare applications through end-to-end research, usability testing, interaction design, and user-centered design practices",
      "Established structured research practices including usability testing and heuristic evaluations across multiple clinical product lines",
      "Translated complex clinical workflows into intuitive digital experiences for healthcare professionals — balancing compliance requirements with usability",
    ],
    learning: "Healthcare UX taught me that design decisions carry real-world consequences. When the user is a nurse under pressure, clarity is not a design preference — it is a safety requirement.",
    active: false,
  },
  {
    num: "04",
    period: "2019 – 2024",
    title: "Leading Enterprise Travel Platform UX",
    role: "Project Manager – UI/UX",
    company: "Clarity Travel Technology Solutions",
    focus: "Enterprise SaaS · UX Strategy · Cross-functional Leadership",
    icon: Building2,
    color: "#a78bfa",
    colorRgb: "167,139,250",
    achievements: [
      "Led UX initiatives for enterprise travel platforms, collaborating with product managers, developers, and business stakeholders to deliver scalable SaaS experiences",
      "Managed end-to-end design delivery across complex enterprise products — aligning design decisions with technical constraints and business objectives",
      "Established cross-functional collaboration models and UX governance practices that improved design consistency and delivery speed",
    ],
    learning: "Leading UX at the enterprise level means understanding that your most important design output is often the process itself — the rituals, reviews, and alignment frameworks that enable teams to ship great work consistently.",
    active: false,
  },
  {
    num: "05",
    period: "2024 – Present",
    title: "Scaling Design Through AI & Leadership",
    role: "Associate Manager – User Experience Design",
    company: "Bounteous",
    focus: "UX Leadership · Design Systems · AI-Augmented Workflows",
    icon: Cpu,
    color: "#a78bfa",
    colorRgb: "167,139,250",
    achievements: [
      "Leading UX strategy for enterprise clients — mentoring designers, conducting UX audits, and driving design system adoption across organisations",
      "Facilitating stakeholder workshops and cross-functional collaboration to align business objectives with user-centred design strategy",
      "Integrating AI-assisted workflows across research, design, documentation, and developer handoff — enabling teams to deliver with greater speed and quality",
    ],
    learning: "The future of design leadership is not about doing more. It is about building organisations, systems, and cultures that enable great design to happen consistently — with or without your direct involvement.",
    active: true,
  },
];

export const CAREER_EVOLUTION = [
  { label: "Visual Design",     icon: PenLine,      year: "2009", color: "#6b6b7a" },
  { label: "Digital Design",    icon: Monitor,       year: "2011", color: "#60a5fa" },
  { label: "User Experience",   icon: MousePointer2, year: "2014", color: "#818cf8" },
  { label: "Product Thinking",  icon: Target,        year: "2016", color: "#a78bfa" },
  { label: "Enterprise UX",     icon: Building2,     year: "2019", color: "#c084fc" },
  { label: "Design Leadership", icon: Users,         year: "2021", color: "#a78bfa" },
  { label: "Design Systems",    icon: Layers,        year: "2022", color: "#818cf8" },
  { label: "AI-Augmented UX",   icon: Cpu,           year: "2024", color: "#a78bfa", active: true },
];

export const WORK_PROJECTS = [
  {
    index: "01",
    title: "Enterprise Design System",
    industry: "Enterprise SaaS",
    role: "UX Design Leader",
    duration: "Enterprise · Multi-year",
    outcome: "Enabled scalable design operations through reusable components, standardised design practices, and improved collaboration between design and engineering.",
    description: "Designed and architected a scalable enterprise design system using reusable components, design tokens, Figma Variables, experience patterns, governance models, and AI-assisted workflows — improving consistency and accelerating product delivery across the organisation.",
    tags: ["Design Systems", "Figma Variables", "Design Tokens", "Governance", "AI Workflows"],
    accent: "#a78bfa",
    accentRgb: "167,139,250",
    visual: "design-system",
  },
  {
    index: "02",
    title: "ARCONE AI Platform",
    industry: "B2B AI / Enterprise",
    role: "UX Strategy & Experience Design",
    duration: "Enterprise · AI Platform",
    outcome: "Improved enterprise workflows through user-centered design and AI-driven product experiences.",
    description: "Led UX strategy and experience design for ARCONE, an AI-powered enterprise platform. Simplified complex workflows and improved decision-making through intuitive user experiences — making powerful AI capabilities accessible to non-technical enterprise users.",
    tags: ["AI/ML", "UX Strategy", "Enterprise", "Conversational UX", "Workflow Design"],
    accent: "#60a5fa",
    accentRgb: "96,165,250",
    visual: "ai-platform",
  },
  {
    index: "03",
    title: "Nestlé NPS Platform",
    industry: "FMCG / Consumer Goods",
    role: "UX Strategy Lead",
    duration: "Enterprise · Commerce",
    outcome: "Established scalable UX patterns and reusable components supporting enterprise product consistency.",
    description: "Led UX strategy and experience design for Nestlé's NPS platform — creating reusable commerce patterns, scalable product experiences, and improving customer engagement. Contributed design system components and experience patterns that supported long-term product consistency.",
    tags: ["UX Strategy", "Commerce Patterns", "Design Systems", "Research", "NPS"],
    accent: "#34d399",
    accentRgb: "52,211,153",
    visual: "nps-platform",
  },
];

export const DESIGN_SYSTEM_FEATURES = [
  {
    icon: Layers,
    title: "Token Architecture",
    description: "Multi-tier token system (global → semantic → component) enabling brand theming across 7 product lines without code duplication.",
  },
  {
    icon: Code2,
    title: "Component Library",
    description: "400+ Figma and React components with full Storybook documentation, auto-generated a11y annotations, and design-token linkage.",
  },
  {
    icon: GitBranch,
    title: "Contribution Model",
    description: "Structured RFC process and governance board enabling 80+ contributors across 12 squads — with zero regression to core standards.",
  },
  {
    icon: Shield,
    title: "Accessibility First",
    description: "WCAG 2.2 AA baseline enforced at token level. Automated audits in CI/CD pipeline catch regressions before they reach production.",
  },
  {
    icon: Globe,
    title: "Multi-Brand Theming",
    description: "Semantic token layer supports 3 distinct brand expressions from a shared component foundation — launched in 4 weeks per brand.",
  },
  {
    icon: BarChart3,
    title: "Adoption Metrics",
    description: "Live dashboard tracking component adoption, drift detection, and design-dev sync rates. Used weekly by design and engineering leadership.",
  },
];

export const LEADERSHIP_CARDS = [
  {
    icon: Users,
    title: "Team Building",
    description: "Hired and developed 60+ designers across IC and management tracks. Instituted bi-annual calibration, growth frameworks, and public design crits.",
    stat: "60+ designers",
  },
  {
    icon: Target,
    title: "Design Strategy",
    description: "Partnered with C-suite to define 3-year design vision tied to product roadmap. Translated business outcomes into measurable design OKRs.",
    stat: "3-year vision",
  },
  {
    icon: TrendingUp,
    title: "Process & Operations",
    description: "Built design ops function from scratch: tooling stack, rituals, cross-functional playbooks, and headcount planning that scaled the org 10×.",
    stat: "10× org growth",
  },
  {
    icon: Brain,
    title: "Stakeholder Alignment",
    description: "Facilitated quarterly design reviews with CPO, CTO, and board. Championed UX as a revenue lever in budget cycles and roadmap negotiations.",
    stat: "C-suite partner",
  },
];

export const AI_WORKFLOW_STEPS = [
  { step: "01", title: "Research Synthesis", description: "GPT-4 + Dovetail to process 500+ user interviews — clustering themes in hours, not weeks." },
  { step: "02", title: "Concept Generation", description: "Midjourney + Figma AI for rapid moodboarding and lo-fi concept exploration at 10× velocity." },
  { step: "03", title: "Prototype Acceleration", description: "Cursor + V0 to scaffold interactive prototypes directly from design specs — bridging Figma to code." },
  { step: "04", title: "Copy & Content", description: "Claude for UX writing iteration, microcopy A/B variants, and onboarding flow scripting." },
  { step: "05", title: "Accessibility Audit", description: "Automated a11y checks via Axe + AI annotation of WCAG gaps — embedded in every design review." },
  { step: "06", title: "Metrics & Decisions", description: "AI-assisted analysis of usability test recordings and quantitative data to prioritize roadmap bets." },
];

/* ── AI Workflow section premium data ── */
const AIUX_WORKFLOW_STAGES = [
  { num:"01", label:"Business Goals",            color:"#6b6b7a", rgb:"107,107,122", ai:"Context framing, OKR alignment, stakeholder briefing" },
  { num:"02", label:"Research & Discovery",      color:"#60a5fa", rgb:"96,165,250",  ai:"AI interview analysis, pattern detection at scale" },
  { num:"03", label:"Insight Synthesis",         color:"#818cf8", rgb:"129,140,248", ai:"Automated clustering, affinity mapping, gap analysis" },
  { num:"04", label:"Information Architecture",  color:"#a78bfa", rgb:"167,139,250", ai:"IA validation, card sort analysis, nav testing" },
  { num:"05", label:"Wireframes & Concepts",     color:"#c084fc", rgb:"192,132,252", ai:"10× concept generation, rapid variant exploration" },
  { num:"06", label:"Design System",             color:"#a78bfa", rgb:"167,139,250", ai:"Token suggestions, consistency auditing, drift detection" },
  { num:"07", label:"High-Fidelity UI",          color:"#818cf8", rgb:"129,140,248", ai:"a11y audit, copy generation, edge-case detection" },
  { num:"08", label:"Documentation",             color:"#60a5fa", rgb:"96,165,250",  ai:"Auto-generated specs, usage guidelines, changelogs" },
  { num:"09", label:"Developer Handoff",         color:"#34d399", rgb:"52,211,153",  ai:"Code scaffolding, Storybook stories, annotation automation" },
  { num:"10", label:"Continuous Improvement",    color:"#f59e0b", rgb:"245,158,11",  ai:"Analytics synthesis, test analysis, roadmap prioritisation" },
];

const AIUX_CAPABILITIES = [
  { icon: Brain,         color:"#60a5fa", rgb:"96,165,250",   title:"Research & Discovery",       desc:"AI processes hundreds of user interviews in hours — clustering themes, extracting patterns, and flagging contradictions that would take weeks to surface manually." },
  { icon: Target,        color:"#a78bfa", rgb:"167,139,250",  title:"Ideation & Product Thinking", desc:"AI-assisted brainstorming generates 40+ divergent concept directions per session, letting the team invest human energy in evaluation and refinement rather than generation." },
  { icon: MousePointer2, color:"#818cf8", rgb:"129,140,248",  title:"UX Design",                  desc:"From wireframe to high-fidelity, AI accelerates variant exploration, flags accessibility gaps, and generates contextually accurate content — without compromising craft." },
  { icon: Layers,        color:"#34d399", rgb:"52,211,153",   title:"Design Systems",             desc:"AI suggests token naming conventions, identifies component drift, and auto-generates Storybook stories — keeping the system consistent as it scales across squads." },
  { icon: GitBranch,     color:"#f59e0b", rgb:"245,158,11",   title:"Documentation & Handoff",    desc:"First-draft component docs, developer annotations, and changelogs are AI-generated in minutes — freeing designers to focus on quality review rather than mechanical writing." },
  { icon: TrendingUp,    color:"#c084fc", rgb:"192,132,252",  title:"Continuous Improvement",     desc:"AI synthesises session recordings, analytics, and support tickets into prioritised insight briefs — turning qualitative signal into specific, actionable design improvements." },
];

const AIUX_TOOLS = [
  { group:"Research",      color:"#60a5fa", rgb:"96,165,250",  tools:["ChatGPT","Claude","Gemini","FigJam AI","Figma Make"] },
  { group:"Design",        color:"#a78bfa", rgb:"167,139,250", tools:["Figma Make","Builder.io","Cursor","GitHub Copilot"] },
  { group:"Documentation", color:"#34d399", rgb:"52,211,153",  tools:["Claude","ChatGPT","Gemini","Notion AI","GitHub Copilot"] },
  { group:"Productivity",  color:"#f59e0b", rgb:"245,158,11",  tools:["Cursor","Microsoft Copilot","ChatGPT","Gemini","GitHub"] },
];

const AIUX_PRINCIPLES = [
  { icon: Users,         color:"#60a5fa", rgb:"96,165,250",  title:"Human-Centered",  desc:"AI amplifies human judgment — it never replaces the empathy, creativity, and ethical reasoning at the heart of great design." },
  { icon: BarChart3,     color:"#a78bfa", rgb:"167,139,250", title:"Evidence-Based",  desc:"Every AI-assisted decision is grounded in user data, validated through real testing, and measured against outcomes that matter." },
  { icon: Shield,        color:"#34d399", rgb:"52,211,153",  title:"Transparent",     desc:"AI contributions are explicitly disclosed to stakeholders and engineers. We are always clear about what AI made and what humans made." },
  { icon: CheckCircle2,  color:"#f59e0b", rgb:"245,158,11",  title:"Responsible",     desc:"We audit AI outputs for bias, accessibility failures, and factual errors before anything reaches production — quality is not optional." },
];

const AIUX_IMPACT = [
  { metric:"70%", label:"Faster Research",         sub:"AI synthesis cuts analysis from weeks to 48 hours",       color:"#60a5fa", rgb:"96,165,250" },
  { metric:"10×", label:"Accelerated Design",      sub:"More concepts explored per sprint vs. pre-AI baseline",   color:"#a78bfa", rgb:"167,139,250" },
  { metric:"75%", label:"Better Documentation",    sub:"Reduction in time writing component and handoff docs",     color:"#34d399", rgb:"52,211,153" },
  { metric:"3×",  label:"Scalable Design Systems", sub:"Faster token generation and component variant creation",   color:"#818cf8", rgb:"129,140,248" },
  { metric:"60%", label:"Stronger Collaboration",  sub:"Fewer handoff errors and engineering rework rounds",       color:"#c084fc", rgb:"192,132,252" },
  { metric:"30%", label:"Faster Product Delivery", sub:"Overall sprint velocity improvement post-AI integration",  color:"#f59e0b", rgb:"245,158,11" },
];

export const AWARDS = [
  { year: "2024", title: "Fast Company Innovation Award", category: "Enterprise UX", org: "Fast Company" },
  { year: "2023", title: "UX Design Leader of the Year", category: "Leadership", org: "Nielsen Norman Group" },
  { year: "2023", title: "Webby Award — Best User Experience", category: "B2B Tools", org: "The Webby Awards" },
  { year: "2022", title: "Core77 Design Award", category: "Interaction Design", org: "Core77" },
  { year: "2021", title: "UXPA Excellence Award", category: "Research Practice", org: "UXPA International" },
  { year: "2019", title: "CSS Design Award — Site of the Year", category: "Design Systems", org: "CSS Design Awards" },
];

export const SKILLS = {
  "Strategy & Leadership": ["Design Vision & Roadmapping", "Design Ops", "Headcount Planning", "Executive Communication", "OKR Framework", "Stakeholder Alignment"],
  "UX Practice": ["User Research", "Information Architecture", "Interaction Design", "Usability Testing", "Journey Mapping", "Jobs-to-be-Done"],
  "Design Systems": ["Token Architecture", "Component Governance", "Multi-Brand Theming", "Design-Dev Handoff", "Figma Variables", "Storybook"],
  "Tools & Craft": ["Figma", "Protopie", "Framer", "Lyssna", "Dovetail", "Notion", "Linear", "Jira"],
  "Technical Fluency": ["HTML/CSS", "React Basics", "Design Tokens", "API Mental Models", "CI/CD Awareness", "a11y Standards"],
};

/* ── Skills section premium data ── */
const CAPABILITY_PILLARS = [
  {
    num: "01", icon: Target, color: "#60a5fa", rgb: "96,165,250",
    title: "UX Strategy",
    desc: "Connecting design to business outcomes",
    skills: ["Product Strategy", "Information Architecture", "Experience Design", "Product Thinking", "Business Alignment", "Stakeholder Alignment", "Competitive Analysis", "UX Roadmapping"],
  },
  {
    num: "02", icon: MousePointer2, color: "#a78bfa", rgb: "167,139,250",
    title: "Product Design",
    desc: "Craft, clarity, and end-to-end execution",
    skills: ["Interaction Design", "Wireframing", "Prototyping", "Responsive Design", "Accessibility", "Usability", "Visual Design", "Design QA"],
  },
  {
    num: "03", icon: Layers, color: "#818cf8", rgb: "129,140,248",
    title: "Design Systems",
    desc: "Scalable infrastructure at enterprise scale",
    skills: ["Design Tokens", "Figma Variables", "Component Libraries", "Pattern Libraries", "Documentation", "Governance", "Developer Handoff", "Reusable Components"],
  },
  {
    num: "04", icon: BarChart3, color: "#34d399", rgb: "52,211,153",
    title: "UX Research",
    desc: "Evidence-based decisions at every stage",
    skills: ["User Interviews", "Journey Mapping", "Usability Testing", "Heuristic Evaluation", "Competitive Analysis", "Research Synthesis", "UX Audits", "Accessibility Reviews"],
  },
  {
    num: "05", icon: Users, color: "#c084fc", rgb: "192,132,252",
    title: "Leadership",
    desc: "Building teams that ship great work",
    skills: ["Mentoring", "Design Reviews", "Stakeholder Workshops", "Cross-functional Collaboration", "Design Operations", "UX Governance", "Delivery Excellence", "Design Critiques"],
  },
  {
    num: "06", icon: Cpu, color: "#f59e0b", rgb: "245,158,11",
    title: "AI & Modern Workflow",
    desc: "AI as an accelerator, not a replacement",
    skills: ["Prompt Engineering", "AI-assisted Research", "AI Documentation", "Workflow Automation", "AI-enabled Design Systems", "AI-assisted Collaboration", "Figma Make", "AI Prototyping"],
  },
];

const TOOLS_GROUPS = [
  {
    label: "Design", color: "#a78bfa",
    tools: ["Figma", "FigJam", "Adobe XD", "Photoshop", "Illustrator", "Builder.io"],
  },
  {
    label: "Collaboration", color: "#60a5fa",
    tools: ["GitHub", "Cursor", "Figma Make", "Microsoft Copilot", "Jira", "Confluence"],
  },
  {
    label: "Documentation", color: "#34d399",
    tools: ["ChatGPT", "Claude", "Gemini", "GitHub Copilot", "Notion AI"],
  },
  {
    label: "AI Tools", color: "#f59e0b",
    tools: ["Figma Make", "ChatGPT", "Claude", "Gemini", "Cursor", "Microsoft Copilot"],
  },
];

const INDUSTRIES = [
  { label: "Healthcare",               color: "#fb7185" },
  { label: "Travel Technology",        color: "#34d399" },
  { label: "Enterprise SaaS",          color: "#60a5fa" },
  { label: "Retail",                   color: "#f59e0b" },
  { label: "Consumer Products",        color: "#c084fc" },
  { label: "AI Platforms",             color: "#a78bfa" },
  { label: "Enterprise Digital Products", color: "#818cf8" },
];

export function NavBar({ onNavigatePage }: { onNavigatePage?: (view: string) => void } = {}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(9, 9, 11, 0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 group"
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  color: "#fff",
                }}
              >
                AS
              </div>
              <span
                className="text-sm font-semibold text-foreground/90 group-hover:text-foreground transition-colors"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Aditya Sivakumar
              </span>
            </button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {/* About */}
              <button
                onClick={() => handleNavClick(NAV_LINKS[0].href)}
                className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {NAV_LINKS[0].label}
              </button>
              {/* Career Journey — immediately after About */}
              <button
                onClick={() => onNavigatePage?.("career")}
                className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Career Journey
              </button>
              {/* Remaining links */}
              {NAV_LINKS.slice(1).map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={resumePDF}
                download="Aditya_Sivakumar_UX_Resume_Jul_2026.pdf"
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl transition-all hover:opacity-90"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                  color: "#fff",
                  boxShadow: "0 2px 12px rgba(124,58,237,0.3)",
                }}
              >
                <ArrowUpRight size={14} />
                Download Resume
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div
            className="md:hidden border-t border-border"
            style={{ background: "rgba(9, 9, 11, 0.97)", backdropFilter: "blur(20px)" }}
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {/* About */}
              <button
                onClick={() => handleNavClick(NAV_LINKS[0].href)}
                className="text-left px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {NAV_LINKS[0].label}
              </button>
              {/* Career Journey — immediately after About */}
              <button
                onClick={() => { setOpen(false); onNavigatePage?.("career"); }}
                className="text-left px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Career Journey
              </button>
              {/* Remaining links */}
              {NAV_LINKS.slice(1).map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-all"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-3 pt-3 border-t border-border">
                <a
                  href="#"
                  className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <ArrowUpRight size={14} />
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

/* ── Design System Abstract Visual ── */
const NODE_GRAPH = {
  center: { x: 300, y: 290, label: "Design\nSystem", r: 38 },
  satellites: [
    { x: 150, y: 130, label: "Tokens", r: 24, color: "#a78bfa", delay: 0 },
    { x: 310, y: 100, label: "Components", r: 22, color: "#818cf8", delay: 0.4 },
    { x: 460, y: 180, label: "Patterns", r: 20, color: "#60a5fa", delay: 0.8 },
    { x: 480, y: 340, label: "A11y", r: 22, color: "#34d399", delay: 1.2 },
    { x: 360, y: 460, label: "Docs", r: 20, color: "#f59e0b", delay: 1.6 },
    { x: 160, y: 430, label: "Research", r: 22, color: "#fb7185", delay: 2.0 },
    { x: 80,  y: 270, label: "Strategy", r: 20, color: "#c084fc", delay: 2.4 },
  ],
};

export function DesignSystemVisual() {
  const { center, satellites } = NODE_GRAPH;

  return (
    <div className="relative w-full h-full select-none" style={{ minHeight: 560 }}>

      {/* Deep ambient glows — behind everything */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 380, height: 380,
          top: "50%", left: "50%",
          transform: "translate(-50%, -52%)",
          background: "radial-gradient(circle, rgba(124,58,237,0.14) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 240, height: 240,
          top: "18%", left: "10%",
          background: "radial-gradient(circle, rgba(96,165,250,0.09) 0%, transparent 70%)",
          filter: "blur(32px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 200, height: 200,
          bottom: "10%", right: "5%",
          background: "radial-gradient(circle, rgba(52,211,153,0.07) 0%, transparent 70%)",
          filter: "blur(28px)",
        }}
      />

      {/* Node graph SVG */}
      <svg
        viewBox="0 0 580 580"
        className="absolute inset-0 w-full h-full"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Subtle grid pattern */}
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
          </pattern>
          {/* Radial gradient for center node */}
          <radialGradient id="centerGrad" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#7c3aed" />
          </radialGradient>
          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          {/* Subtle line gradient */}
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Background grid */}
        <rect width="580" height="580" fill="url(#grid)" rx="24" />

        {/* Connection lines — satellite to center */}
        {satellites.map((s, i) => (
          <g key={i}>
            {/* Outer glow line */}
            <line
              x1={center.x} y1={center.y}
              x2={s.x} y2={s.y}
              stroke={s.color}
              strokeWidth="0.5"
              strokeOpacity="0.2"
              strokeDasharray="4 6"
            />
            {/* Crisp inner line */}
            <line
              x1={center.x} y1={center.y}
              x2={s.x} y2={s.y}
              stroke={s.color}
              strokeWidth="0.75"
              strokeOpacity="0.35"
            />
            {/* Animated travelling dot */}
            <circle r="2" fill={s.color} fillOpacity="0.8">
              <animateMotion
                dur={`${3 + i * 0.5}s`}
                repeatCount="indefinite"
                begin={`${s.delay}s`}
              >
                <mpath xlinkHref={`#path-${i}`} />
              </animateMotion>
            </circle>
            <path
              id={`path-${i}`}
              d={`M ${center.x} ${center.y} L ${s.x} ${s.y}`}
              fill="none"
              style={{ display: "none" }}
            />
          </g>
        ))}

        {/* Satellite nodes */}
        {satellites.map((s, i) => (
          <g key={i}>
            {/* Outer ring pulse */}
            <circle cx={s.x} cy={s.y} r={s.r + 10} fill={s.color} fillOpacity="0.04" stroke={s.color} strokeWidth="0.5" strokeOpacity="0.2" />
            {/* Node background */}
            <circle cx={s.x} cy={s.y} r={s.r} fill="#09090b" stroke={s.color} strokeWidth="1" strokeOpacity="0.5" />
            {/* Node fill */}
            <circle cx={s.x} cy={s.y} r={s.r - 3} fill={s.color} fillOpacity="0.08" />
            {/* Label */}
            <text
              x={s.x} y={s.y + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="7.5"
              fontWeight="500"
              fill={s.color}
              fillOpacity="0.9"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {s.label}
            </text>
          </g>
        ))}

        {/* Center node */}
        <g filter="url(#glow)">
          {/* Outer glow ring */}
          <circle cx={center.x} cy={center.y} r={center.r + 18} fill="rgba(124,58,237,0.06)" stroke="rgba(167,139,250,0.15)" strokeWidth="0.5" />
          {/* Second ring */}
          <circle cx={center.x} cy={center.y} r={center.r + 8} fill="none" stroke="rgba(167,139,250,0.2)" strokeWidth="0.75" strokeDasharray="3 5" />
          {/* Main circle */}
          <circle cx={center.x} cy={center.y} r={center.r} fill="url(#centerGrad)" fillOpacity="0.95" />
          {/* Center label */}
          <text x={center.x} y={center.y - 6} textAnchor="middle" fontSize="8" fontWeight="700" fill="white" fillOpacity="0.9" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Design</text>
          <text x={center.x} y={center.y + 7} textAnchor="middle" fontSize="8" fontWeight="700" fill="white" fillOpacity="0.9" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>System</text>
        </g>
      </svg>

      {/* ── Floating UI Cards ── */}

      {/* Card 1: Design Token */}
      <motion.div
        className="absolute"
        style={{ top: "4%", right: "2%" }}
        animate={{ y: [0, -7, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      >
        <div
          className="rounded-2xl border border-border p-3 w-52"
          style={{
            background: "rgba(13,13,18,0.92)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.06) inset",
          }}
        >
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span className="text-[9px] text-muted-foreground/60 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Design Token</span>
          </div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-5 h-5 rounded-md shrink-0" style={{ background: "#7c3aed" }} />
            <code className="text-[9px] text-violet-300" style={{ fontFamily: "'JetBrains Mono', monospace" }}>--color-action-primary</code>
          </div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-5 h-5 rounded-md shrink-0" style={{ background: "#1e1b4b" }} />
            <code className="text-[9px] text-indigo-300" style={{ fontFamily: "'JetBrains Mono', monospace" }}>--color-surface-overlay</code>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md shrink-0" style={{ background: "#6d28d9" }} />
            <code className="text-[9px] text-purple-300" style={{ fontFamily: "'JetBrains Mono', monospace" }}>--color-focus-ring</code>
          </div>
        </div>
      </motion.div>

      {/* Card 2: Component Spec */}
      <motion.div
        className="absolute"
        style={{ bottom: "16%", right: "0%" }}
        animate={{ y: [0, -9, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
      >
        <div
          className="rounded-2xl border border-border p-3.5 w-48"
          style={{
            background: "rgba(13,13,18,0.92)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.06) inset",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] text-muted-foreground/60 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Button / Primary</span>
            <span className="text-[8px] text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-full">v3.2</span>
          </div>
          {/* Simulated button */}
          <div className="rounded-lg py-2 px-3 text-center text-[10px] font-semibold mb-2.5" style={{ background: "linear-gradient(135deg, #a78bfa, #7c3aed)", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
            Get Started
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[["Height", "40px"], ["Radius", "10px"], ["Font", "Inter 14/M"], ["Padding", "16px"]].map(([k, v]) => (
              <div key={k}>
                <div className="text-[7.5px] text-muted-foreground/40 mb-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{k}</div>
                <div className="text-[8px] text-foreground/70" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Card 3: Accessibility Badge */}
      <motion.div
        className="absolute"
        style={{ top: "38%", left: "-2%" }}
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.6 }}
      >
        <div
          className="rounded-2xl border border-border p-3 w-44"
          style={{
            background: "rgba(13,13,18,0.92)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.06) inset",
          }}
        >
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-6 h-6 rounded-lg bg-emerald-400/10 flex items-center justify-center">
              <Shield size={11} className="text-emerald-400" />
            </div>
            <div>
              <div className="text-[9px] font-semibold text-foreground/80" style={{ fontFamily: "'Inter', sans-serif" }}>WCAG 2.2</div>
              <div className="text-[7.5px] text-emerald-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Level AA Pass</div>
            </div>
          </div>
          <div className="space-y-1">
            {[["Contrast", "8.4:1 ✓"], ["Focus", "Visible ✓"], ["Labels", "100% ✓"]].map(([k, v]) => (
              <div key={k} className="flex justify-between items-center">
                <span className="text-[7.5px] text-muted-foreground/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{k}</span>
                <span className="text-[7.5px] text-emerald-400" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Card 4: Adoption Metric Pill */}
      <motion.div
        className="absolute"
        style={{ bottom: "6%", left: "8%" }}
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 1.8 }}
      >
        <div
          className="rounded-full border border-border px-4 py-2 flex items-center gap-3"
          style={{
            background: "rgba(13,13,18,0.92)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(255,255,255,0.06) inset",
          }}
        >
          <div className="flex -space-x-1">
            {["#7c3aed","#818cf8","#60a5fa","#34d399"].map((c, i) => (
              <div key={i} className="w-5 h-5 rounded-full border-2 border-[#09090b]" style={{ background: c }} />
            ))}
          </div>
          <span className="text-[10px] text-foreground/70" style={{ fontFamily: "'Inter', sans-serif" }}>
            <span className="font-semibold text-foreground">400+</span> components adopted
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </motion.div>

      {/* Card 5: AI Workflow mini-chip — top center */}
      <motion.div
        className="absolute"
        style={{ top: "2%", left: "28%" }}
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2.2 }}
      >
        <div
          className="rounded-full border border-border px-3 py-1.5 flex items-center gap-2"
          style={{
            background: "rgba(13,13,18,0.88)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(255,255,255,0.06) inset",
          }}
        >
          <Sparkles size={10} style={{ color: "#f59e0b" }} />
          <span className="text-[9px] text-muted-foreground/70" style={{ fontFamily: "'JetBrains Mono', monospace" }}>AI-augmented workflow</span>
        </div>
      </motion.div>

    </div>
  );
}

/* ── Sticky CTA — appears after Hero scroll ── */
export function StickyCTA() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 transition-all duration-500"
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)", pointerEvents: visible ? "auto" : "none" }}
    >
      <a
        href={resumePDF}
        download="Aditya_Sivakumar_UX_Resume_Jul_2026.pdf"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white shadow-lg transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
        style={{ background: "linear-gradient(135deg,#a78bfa,#7c3aed)", fontFamily:"'Inter',sans-serif", boxShadow:"0 4px 20px rgba(124,58,237,0.35)" }}
      >
        <ArrowUpRight size={13} />
        Download Resume
      </a>
      <button
        onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-border text-foreground/80 hover:text-foreground hover:border-white/20 transition-all duration-200 hover:scale-[1.02]"
        style={{ background:"rgba(9,9,11,0.9)", backdropFilter:"blur(12px)", fontFamily:"'Inter',sans-serif", boxShadow:"0 4px 16px rgba(0,0,0,0.4)" }}
      >
        <Mail size={13} />
        {"Let's Connect"}
      </button>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Full-bleed background treatment */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Base grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
            backgroundSize: "72px 72px",
          }}
        />
        {/* Left ambient */}
        <div
          className="absolute"
          style={{
            top: "-10%", left: "-5%",
            width: "50%", height: "80%",
            background: "radial-gradient(ellipse at top left, rgba(124,58,237,0.1) 0%, transparent 65%)",
          }}
        />
        {/* Right subtle warm */}
        <div
          className="absolute"
          style={{
            bottom: "0", right: "0",
            width: "45%", height: "60%",
            background: "radial-gradient(ellipse at bottom right, rgba(96,165,250,0.05) 0%, transparent 60%)",
          }}
        />
        {/* Center divider glow */}
        <div
          className="absolute top-1/4 bottom-1/4 hidden lg:block"
          style={{
            left: "50%",
            width: "1px",
            background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.06) 30%, rgba(255,255,255,0.06) 70%, transparent)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pt-20">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 min-h-screen items-center py-20">

          {/* ── LEFT: Copy ── */}
          <div className="col-span-12 lg:col-span-6 relative z-10">

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <div
                className="flex items-center gap-2 px-3 py-1 rounded-full border border-border"
                style={{ background: "rgba(167,139,250,0.06)" }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-medium tracking-wide" style={{ color: "#a78bfa", fontFamily: "'JetBrains Mono', monospace" }}>
                  UX Design Leader
                </span>
              </div>
              <div className="h-px flex-1 max-w-[40px] bg-border" />
              <span className="text-xs text-muted-foreground/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Chennai, India
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-bold tracking-tight leading-[1.0] text-foreground mb-7"
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: "clamp(2.8rem, 5.5vw, 4.5rem)",
              }}
            >
              Designing{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #c4b5fd 0%, #a78bfa 40%, #818cf8 80%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Enterprise
              </span>
              <br />
              Experiences That{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Scale.
              </span>
            </h1>

            {/* Supporting paragraph */}
            <p
              className="text-base lg:text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
            >
              Helping organizations transform complex business challenges into intuitive digital products through UX strategy, design systems, and AI-augmented workflows.
            </p>

            {/* Philosophy statement */}
            <p className="text-sm text-muted-foreground/60 leading-relaxed mb-10 max-w-lg border-l-2 border-border pl-4"
              style={{ fontFamily: "'Inter', sans-serif" }}>
              I believe great products are built through systems, not superheroes. My focus is helping teams deliver consistently through UX strategy, scalable design systems, and thoughtful collaboration.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-14">
              <button
                onClick={() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.01] active:scale-[0.98]"
                style={{
                  background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
                  color: "#fff",
                  fontFamily: "'Inter', sans-serif",
                  boxShadow: "0 0 0 1px rgba(167,139,250,0.3), 0 4px 24px rgba(124,58,237,0.35)",
                }}
              >
                Explore My Work
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <a
                href={resumePDF}
                download="Aditya_Sivakumar_UX_Resume_Jul_2026.pdf"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium border border-border text-foreground/70 hover:text-foreground hover:border-white/18 hover:bg-white/[0.03] transition-all duration-200"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <ArrowUpRight size={14} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                Download Resume
              </a>
            </div>

            {/* Capability chips — 6 items */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: "16+ Years Experience", color: "#a78bfa" },
                { label: "Enterprise UX",         color: "#60a5fa" },
                { label: "Design Systems",         color: "#818cf8" },
                { label: "AI-Augmented Design",   color: "#f59e0b" },
                { label: "Healthcare",             color: "#fb7185" },
                { label: "SaaS",                   color: "#34d399" },
              ].map((chip) => (
                <span key={chip.label}
                  className="inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-medium"
                  style={{ color: chip.color, borderColor: chip.color + "35", background: chip.color + "0d", fontFamily: "'JetBrains Mono', monospace" }}>
                  {chip.label}
                </span>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Abstract Visual ── */}
          <div className="hidden lg:block col-span-12 lg:col-span-6 relative" style={{ height: 580 }}>
            <DesignSystemVisual />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <motion.div
          className="flex flex-col items-center gap-1.5"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        >
          <span
            className="text-[10px] tracking-widest uppercase text-muted-foreground/40"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            scroll
          </span>
          <div
            className="w-px h-8 rounded-full"
            style={{ background: "linear-gradient(to bottom, rgba(167,139,250,0.4), transparent)" }}
          />
        </motion.div>
      </div>

    </section>
  );
}

/* ── About: Career Evolution Timeline data ── */
const EVOLUTION_STAGES = [
  {
    icon: PenLine,
    label: "Graphic Design",
    sub: "Visual craft, typography & brand communication",
    year: "2009",
    weight: 0,   // 0 = most muted, 6 = most vivid
  },
  {
    icon: Monitor,
    label: "UI Design",
    sub: "Interface systems, grids & visual interaction",
    year: "2011",
    weight: 1,
  },
  {
    icon: MousePointer2,
    label: "UX Design",
    sub: "Research-led product & experience design",
    year: "2013",
    weight: 2,
  },
  {
    icon: Target,
    label: "UX Strategy",
    sub: "Aligning design decisions to business outcomes",
    year: "2016",
    weight: 3,
  },
  {
    icon: Users,
    label: "UX Leadership",
    sub: "Building, scaling & mentoring design orgs",
    year: "2019",
    weight: 4,
  },
  {
    icon: Layers,
    label: "Design Systems",
    sub: "Enterprise-scale token architecture & governance",
    year: "2021",
    weight: 5,
  },
  {
    icon: Cpu,
    label: "AI-Augmented Product Design",
    sub: "Human-centred AI workflows & futures",
    year: "2023",
    weight: 6,
    active: true,
  },
] as const;

const CAREER_COMPACT = [
  { period: "2009",  stage: "Visual Storytelling", company: "Design foundations & brand communication",  color: "#6b6b7a", icon: PenLine },
  { period: "2012",  stage: "Problem Solving",     company: "Digital media & interactive experiences",   color: "#60a5fa", icon: Monitor },
  { period: "2014",  stage: "User Experience",     company: "Healthcare UX & enterprise applications",   color: "#818cf8", icon: MousePointer2 },
  { period: "2019",  stage: "Product Thinking",    company: "Enterprise SaaS & travel platforms",        color: "#a78bfa", icon: Target },
  { period: "2022",  stage: "Design Leadership",   company: "UX strategy & cross-functional leadership", color: "#c084fc", icon: Users },
  { period: "2024",  stage: "Enterprise Systems",  company: "Design systems & AI-augmented workflows",   color: "#a78bfa", icon: Cpu, active: true },
];

export function AboutSection({ onNavigatePage }: { onNavigatePage?: (view: string) => void } = {}) {
  return (
    <section id="about" className="py-20 lg:py-28 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-12 items-end">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>About</SectionLabel>
            <SectionHeading>
              My{" "}
              <span style={{ background:"linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                Journey.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <p className="text-base text-muted-foreground leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
              16+ years evolving from graphic design and digital media into enterprise UX strategy, design systems architecture, and AI-augmented product design — partnering with healthcare, travel, SaaS, and retail organisations to build scalable digital experiences.
            </p>
          </div>
        </div>

        {/* ── Compact horizontal career timeline ── */}
        <div className="relative mb-12">
          {/* Connector line */}
          <div className="absolute hidden sm:block top-5 left-5 right-5 h-px pointer-events-none"
            style={{ background:"linear-gradient(90deg,rgba(107,107,122,0.2),rgba(129,140,248,0.5) 50%,rgba(167,139,250,0.8))" }} />

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-0 relative">
            {CAREER_COMPACT.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease:[0.25,0.1,0.25,1] }}
                  className="flex flex-col items-center text-center group cursor-default"
                >
                  {/* Node */}
                  <div className="relative z-10 mb-3">
                    {s.active && (
                      <div className="absolute inset-0 rounded-full animate-ping" style={{ background:`${s.color}20`, animationDuration:"2.4s" }} />
                    )}
                    <div className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: s.active ? `linear-gradient(135deg,${s.color}22,${s.color}10)` : `rgba(255,255,255,0.03)`,
                        border:`1px solid ${s.active ? s.color+"50" : `rgba(255,255,255,${0.06 + i * 0.02})`}`,
                        boxShadow: s.active ? `0 0 16px ${s.color}22` : "none",
                      }}>
                      <Icon size={13} style={{ color: s.active ? s.color : `rgba(236,236,236,${0.25 + i*0.1})` }} />
                    </div>
                  </div>
                  <div className="text-[10px] font-medium mb-0.5"
                    style={{ color: s.active ? s.color : `rgba(236,236,236,${0.3+i*0.1})`, fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                    {s.stage}
                  </div>
                  <div className="text-[8px] text-muted-foreground/35 mb-1 leading-tight px-1"
                    style={{ fontFamily:"'JetBrains Mono',monospace" }}>{s.company}</div>
                  <div className="text-[8px]"
                    style={{ color: s.active ? `${s.color}70` : "rgba(255,255,255,0.15)", fontFamily:"'JetBrains Mono',monospace" }}>
                    {s.period}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Identity chips + career link ── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex flex-wrap gap-2">
            {["UX Design Leader","Enterprise Product Designer","Design Systems Architect","AI-Augmented UX Practitioner"].map((t) => (
              <span key={t} className="px-3 py-1.5 text-[11px] font-medium rounded-full border border-border text-muted-foreground/60 hover:text-foreground transition-colors cursor-default"
                style={{ fontFamily:"'Inter',sans-serif", background:"rgba(255,255,255,0.02)" }}>
                {t}
              </span>
            ))}
          </div>
          <button
            onClick={() => onNavigatePage?.("career")}
            className="shrink-0 inline-flex items-center gap-1.5 text-xs text-muted-foreground/50 hover:text-foreground transition-colors"
            style={{ fontFamily:"'JetBrains Mono',monospace" }}>
            Explore My Career Journey <ArrowRight size={11} />
          </button>
        </div>

      </div>
    </section>
  );
}

export function DesignPhilosophySection() {
  return (
    <section className="py-24 lg:py-32 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative">
          {/* Ambient glow */}
          <div className="absolute inset-0 pointer-events-none" style={{ background:"radial-gradient(ellipse 60% 50% at 50% 50%, rgba(124,58,237,0.07) 0%, transparent 70%)" }} />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative text-center max-w-4xl mx-auto"
          >
            <div className="text-[10px] font-medium uppercase tracking-widest mb-8" style={{ color:"#a78bfa", fontFamily:"'JetBrains Mono',monospace" }}>
              Design Philosophy
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight text-foreground mb-8"
              style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
              Design isn't about creating{" "}
              <span style={{ background:"linear-gradient(135deg,#c4b5fd,#a78bfa,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                interfaces.
              </span>
              <br />
              It's about creating{" "}
              <span style={{ background:"linear-gradient(135deg,#f59e0b,#fb923c)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                clarity.
              </span>
              <br className="hidden md:block" />
              The interface is simply the outcome.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground/70 leading-relaxed max-w-2xl mx-auto"
              style={{ fontFamily:"'Inter',sans-serif" }}>
              Every decision I make is grounded in user needs, business goals, and scalable systems — because great experiences are built through thoughtful collaboration, not isolated creativity.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export const INDUSTRY_VERTICALS = [
  { icon: HeartPulse, label: "Healthcare", desc: "Patient-facing portals & clinical tools for 2M+ users", color: "#fb7185" },
  { icon: Building2,  label: "Enterprise SaaS", desc: "B2B platforms, analytics dashboards & admin tools", color: "#60a5fa" },
  { icon: ShoppingBag,label: "Retail & Commerce", desc: "Checkout flows, mobile apps & loyalty experiences", color: "#34d399" },
  { icon: Plane,      label: "Travel", desc: "Booking engines, loyalty programs & trip management", color: "#f59e0b" },
];

export function MetricsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const years      = useCountUp(16,  1600, inView);
  const satisfy    = useCountUp(85,  1800, inView);
  const conversion = useCountUp(90,  1700, inView);
  const bounce     = useCountUp(70,  1700, inView);
  const delivery   = useCountUp(30,  1500, inView);
  const components = useCountUp(75,  1600, inView);
  const screens    = useCountUp(680, 2000, inView);

  return (
    <section ref={sectionRef} className="py-28 lg:py-36 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="grid grid-cols-12 gap-6 mb-12">
          <div className="col-span-12 md:col-span-8 lg:col-span-6">
            <SectionLabel>Impact Metrics</SectionLabel>
            <SectionHeading>
              Work measured in{" "}
              <span style={{ background: "linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                outcomes.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 md:col-span-4 lg:col-span-6 flex items-end">
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
              Data drawn from post-launch analytics, client CSAT studies, and internal design ops reporting across 16 years of practice.
            </p>
          </div>
        </div>

        {/* ── Bento grid ── */}
        <div className="grid grid-cols-12 gap-3">

          {/* ── A: 16+ Years — hero wide card ── */}
          <BentoCard
            span="col-span-12 lg:col-span-7"
            accentColor="#a78bfa"
            gradient="linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(17,17,20,0) 55%)"
          >
            <div className="p-8 flex flex-col h-full min-h-[220px] justify-between">
              <div>
                <div className="flex items-end gap-2 mb-3">
                  <span
                    className="font-bold leading-none"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: "clamp(3.5rem, 7vw, 5.5rem)",
                      background: "linear-gradient(135deg, #ececec 30%, #9ca3af)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    }}
                  >
                    {years}+
                  </span>
                  <span className="text-muted-foreground/50 text-sm mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>yrs</span>
                </div>
                <p className="text-lg font-semibold text-foreground/85 mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                  Years of UX &amp; Design Leadership
                </p>
                <p className="text-xs text-muted-foreground max-w-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Across enterprise UX, design systems, and AI-augmented product design.
                </p>
              </div>

              {/* Mini evolution timeline strip */}
              <div className="mt-8 relative">
                <div className="h-px bg-border mb-3" />
                <div className="flex items-center justify-between">
                  {["Graphic\nDesign", "UI\nDesign", "UX\nDesign", "UX\nStrategy", "Leadership", "Design\nSystems", "AI\nDesign"].map((label, i) => (
                    <div key={i} className="flex flex-col items-center gap-1.5">
                      <div
                        className="w-2 h-2 rounded-full -mt-4 relative z-10"
                        style={{ background: i === 6 ? "#a78bfa" : `rgba(255,255,255,${0.1 + i * 0.1})`, boxShadow: i === 6 ? "0 0 8px #a78bfa88" : "none" }}
                      />
                      <span
                        className="text-center leading-tight hidden sm:block"
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "8px",
                          color: i === 6 ? "rgba(167,139,250,0.7)" : `rgba(255,255,255,${0.15 + i * 0.08})`,
                          whiteSpace: "pre-line",
                        }}
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>

          {/* ── B: 85% Satisfaction ── */}
          <BentoCard
            span="col-span-12 sm:col-span-6 lg:col-span-5"
            accentColor="#34d399"
            gradient="linear-gradient(145deg, rgba(52,211,153,0.07) 0%, rgba(17,17,20,0) 60%)"
          >
            <div className="p-7 flex flex-col h-full min-h-[220px] justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-end gap-1 mb-2">
                    <span
                      className="font-bold leading-none"
                      style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.8rem,5vw,4rem)",
                        background: "linear-gradient(135deg, #ececec, #9ca3af)",
                        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                      }}
                    >
                      {satisfy}
                    </span>
                    <span className="text-2xl font-bold text-muted-foreground/50 mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>%</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground/80 mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
                    User Satisfaction Improvement
                  </p>
                  <p className="text-xs text-muted-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Average improvement across enterprise product launches
                  </p>
                </div>
                <div className="shrink-0 relative flex items-center justify-center" style={{ width: 80, height: 80 }}>
                  <ArcRing pct={satisfy} color="#34d399" size={80} stroke={5} inView={inView} />
                  <span
                    className="absolute text-xs font-semibold"
                    style={{ color: "#34d399", fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {satisfy}%
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[9px] text-muted-foreground/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Baseline</span>
                  <span className="text-[9px] text-muted-foreground/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Post-launch</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: inView ? `${satisfy}%` : "0%",
                      background: "linear-gradient(90deg, #34d399, #6ee7b7)",
                      transition: "width 1.8s cubic-bezier(0.25,0.1,0.25,1) 0.2s",
                    }}
                  />
                </div>
              </div>
            </div>
          </BentoCard>

          {/* ── C: 90% Conversion ── */}
          <BentoCard
            span="col-span-12 sm:col-span-6 lg:col-span-4"
            accentColor="#60a5fa"
            gradient="linear-gradient(145deg, rgba(96,165,250,0.07) 0%, rgba(17,17,20,0) 60%)"
          >
            <div className="p-7 h-full min-h-[200px] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(96,165,250,0.12)" }}>
                    <TrendingUp size={12} style={{ color: "#60a5fa" }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground/50 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Conversion
                  </span>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className="font-bold leading-none"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.5rem,4.5vw,3.5rem)",
                      background: "linear-gradient(135deg,#ececec,#9ca3af)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    }}
                  >
                    {conversion}
                  </span>
                  <span className="text-xl font-bold text-muted-foreground/40 mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>%</span>
                </div>
                <p className="text-xs font-medium text-foreground/70 mb-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>Conversion Rate Increase</p>
                <p className="text-[11px] text-muted-foreground/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Across enterprise product initiatives
                </p>
              </div>
              <Sparkline
                points={[18, 24, 22, 30, 36, 42, 48, 55, 62, 72, 82, 90]}
                color="#60a5fa"
                inView={inView}
              />
            </div>
          </BentoCard>

          {/* ── D: 70% Bounce Reduction ── */}
          <BentoCard
            span="col-span-12 sm:col-span-6 lg:col-span-4"
            accentColor="#fb7185"
            gradient="linear-gradient(145deg, rgba(251,113,133,0.06) 0%, rgba(17,17,20,0) 60%)"
          >
            <div className="p-7 h-full min-h-[200px] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(251,113,133,0.12)" }}>
                    <TrendingDown size={12} style={{ color: "#fb7185" }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground/50 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Bounce Rate
                  </span>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className="font-bold leading-none"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.5rem,4.5vw,3.5rem)",
                      background: "linear-gradient(135deg,#ececec,#9ca3af)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    }}
                  >
                    {bounce}
                  </span>
                  <span className="text-xl font-bold text-muted-foreground/40 mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>%</span>
                </div>
                <p className="text-xs font-medium text-foreground/70 mb-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>Bounce Rate Reduction</p>
                <p className="text-[11px] text-muted-foreground/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Average reduction post UX redesign
                </p>
              </div>
              {/* Inverted sparkline — goes down = good */}
              <Sparkline
                points={[90, 84, 78, 72, 68, 62, 58, 52, 46, 38, 32, 30]}
                color="#fb7185"
                inView={inView}
              />
            </div>
          </BentoCard>

          {/* ── E: 30% Faster Delivery ── */}
          <BentoCard
            span="col-span-12 sm:col-span-6 lg:col-span-4"
            accentColor="#f59e0b"
            gradient="linear-gradient(145deg, rgba(245,158,11,0.07) 0%, rgba(17,17,20,0) 60%)"
          >
            <div className="p-7 h-full min-h-[200px] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(245,158,11,0.12)" }}>
                    <ZapIcon size={12} style={{ color: "#f59e0b" }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground/50 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Time to Delivery
                  </span>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className="font-bold leading-none"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.5rem,4.5vw,3.5rem)",
                      background: "linear-gradient(135deg,#ececec,#9ca3af)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    }}
                  >
                    {delivery}
                  </span>
                  <span className="text-xl font-bold text-muted-foreground/40 mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>%</span>
                </div>
                <p className="text-xs font-medium text-foreground/70 mb-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>Faster Time to Delivery</p>
                <p className="text-[11px] text-muted-foreground/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Via design systems & handoff ops
                </p>
              </div>
              <div className="mt-4 flex items-end gap-1.5">
                {[40, 55, 50, 62, 58, 70, 65, 80, 76, 88, 82, 100].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-sm transition-all duration-700"
                    style={{
                      height: inView ? `${(h / 100) * 40}px` : "2px",
                      background: i === 11 ? "#f59e0b" : `rgba(245,158,11,${0.15 + i * 0.06})`,
                      transitionDelay: `${i * 60}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          </BentoCard>

          {/* ── F: 75+ Components ── */}
          <BentoCard
            span="col-span-12 lg:col-span-5"
            accentColor="#c084fc"
            gradient="linear-gradient(145deg, rgba(192,132,252,0.07) 0%, rgba(17,17,20,0) 60%)"
          >
            <div className="p-7 flex flex-col h-full min-h-[220px] justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(192,132,252,0.12)" }}>
                    <LayoutGrid size={12} style={{ color: "#c084fc" }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground/50 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Component Library
                  </span>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className="font-bold leading-none"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.8rem,5vw,4rem)",
                      background: "linear-gradient(135deg,#ececec,#9ca3af)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    }}
                  >
                    {components}+
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground/75 mb-0.5" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Reusable Components</p>
                <p className="text-[11px] text-muted-foreground/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Enterprise design system — components built and documented
                </p>
              </div>
              <div className="mt-6">
                <DotGrid inView={inView} />
              </div>
            </div>
          </BentoCard>

          {/* ── G: 680+ Screens ── */}
          <BentoCard
            span="col-span-12 lg:col-span-7"
            accentColor="#818cf8"
            gradient="linear-gradient(145deg, rgba(129,140,248,0.07) 0%, rgba(17,17,20,0) 55%)"
          >
            <div className="p-7 flex flex-col sm:flex-row sm:items-start justify-between h-full min-h-[220px] gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(129,140,248,0.12)" }}>
                    <GalleryVertical size={12} style={{ color: "#818cf8" }} />
                  </div>
                  <span className="text-[10px] text-muted-foreground/50 uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Screens Designed
                  </span>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className="font-bold leading-none"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2.8rem,5vw,4rem)",
                      background: "linear-gradient(135deg,#ececec,#9ca3af)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    }}
                  >
                    {screens}+
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground/75 mb-1" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>Screens Designed</p>
                <p className="text-[11px] text-muted-foreground/50 max-w-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Enterprise web, mobile, and embedded platforms across 16+ years
                </p>

                {/* Platform breakdown */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {[["Web App", "340+", "#818cf8"], ["Mobile", "210+", "#a78bfa"], ["Embedded", "130+", "#60a5fa"]].map(([p, v, c]) => (
                    <div key={p} className="px-3 py-1.5 rounded-lg border border-border flex items-center gap-2"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: c as string }} />
                      <span className="text-[9px] text-muted-foreground/60" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{p}</span>
                      <span className="text-[9px] font-semibold text-foreground/70" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="shrink-0 flex items-end">
                <ScreenStack inView={inView} />
              </div>
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  );
}

export function CareerSection() {
  return (
    <section id="career" className="py-28 lg:py-36 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div className="col-span-12 md:col-span-6">
            <SectionLabel>Career Journey</SectionLabel>
            <SectionHeading>
              16 years of{" "}
              <span style={{ background: "linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                deliberate evolution.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 md:col-span-6 flex items-end">
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm" style={{ fontFamily:"'Inter',sans-serif" }}>
              From graphic design foundations to AI-augmented enterprise product leadership — five distinct chapters, each building irreversibly on the last.
            </p>
          </div>
        </div>

        {/* ── Timeline ── */}
        <div className="relative">

          {/* Vertical connector line */}
          <div
            className="absolute hidden md:block w-px top-5 bottom-5 pointer-events-none"
            style={{
              left: 19,
              background: "linear-gradient(to bottom, rgba(255,255,255,0.04) 0%, rgba(129,140,248,0.3) 40%, rgba(167,139,250,0.7) 85%, rgba(167,139,250,0.9) 100%)",
            }}
          />

          <div className="space-y-4">
            {CAREER_MILESTONES.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
                  className="flex gap-0 md:gap-6 items-start group"
                >
                  {/* ── Node ── */}
                  <div className="hidden md:flex shrink-0 flex-col items-center" style={{ width: 40 }}>
                    {m.active ? (
                      <div className="relative">
                        {/* Outer pulse ring */}
                        <div
                          className="absolute inset-0 rounded-full animate-ping"
                          style={{ background: `${m.color}25`, animationDuration: "2.4s", animationDelay: "0.5s" }}
                        />
                        <div
                          className="relative w-10 h-10 rounded-full flex items-center justify-center z-10"
                          style={{
                            background: `linear-gradient(135deg, ${m.color}22, ${m.color}10)`,
                            border: `1.5px solid ${m.color}60`,
                            boxShadow: `0 0 20px ${m.color}30`,
                          }}
                        >
                          <Icon size={14} style={{ color: m.color }} />
                        </div>
                      </div>
                    ) : (
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-400 group-hover:border-white/20 group-hover:shadow-sm"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: `1px solid rgba(255,255,255,${0.05 + i * 0.025})`,
                        }}
                      >
                        <Icon size={13} style={{ color: m.color }} />
                      </div>
                    )}
                  </div>

                  {/* ── Card ── */}
                  <div
                    className="flex-1 rounded-[20px] border overflow-hidden transition-all duration-400 group-hover:shadow-lg"
                    style={{
                      borderColor: m.active ? `${m.color}35` : "rgba(255,255,255,0.07)",
                      background: m.active
                        ? `linear-gradient(135deg, rgba(${m.colorRgb},0.07) 0%, rgba(17,17,20,0.4) 60%)`
                        : "#111114",
                      boxShadow: m.active
                        ? `0 0 0 0.5px rgba(${m.colorRgb},0.15), 0 4px 24px rgba(0,0,0,0.4)`
                        : "0 1px 2px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.04) inset",
                    }}
                  >
                    {/* Top accent line (active milestone only) */}
                    {m.active && (
                      <div
                        className="h-px w-full"
                        style={{ background: `linear-gradient(90deg, transparent, ${m.color}60, transparent)` }}
                      />
                    )}

                    <div className="p-7 lg:p-8">
                      {/* ── Card header ── */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                        <div className="flex-1">
                          {/* Mobile: icon */}
                          <div className="flex items-center gap-3 mb-3 md:hidden">
                            <div
                              className="w-8 h-8 rounded-xl flex items-center justify-center"
                              style={{ background: `${m.color}15`, border: `1px solid ${m.color}30` }}
                            >
                              <Icon size={13} style={{ color: m.color }} />
                            </div>
                            <span className="text-[10px]" style={{ color: m.color, fontFamily:"'JetBrains Mono',monospace" }}>{m.period}</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            {/* Period — desktop */}
                            <span
                              className="hidden md:inline text-[10px] font-medium"
                              style={{ color: m.color, fontFamily:"'JetBrains Mono',monospace" }}
                            >
                              {m.period}
                            </span>
                            {m.active && (
                              <span
                                className="text-[9px] px-2 py-0.5 rounded-full font-medium"
                                style={{ background: `${m.color}12`, color: m.color, border: `1px solid ${m.color}30`, fontFamily:"'JetBrains Mono',monospace" }}
                              >
                                CURRENT
                              </span>
                            )}
                          </div>

                          <h3
                            className="text-xl lg:text-2xl font-bold text-foreground leading-tight mb-1.5"
                            style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}
                          >
                            {m.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-medium text-foreground/70" style={{ fontFamily:"'Inter',sans-serif" }}>{m.role}</span>
                            <span className="text-muted-foreground/30">·</span>
                            <span className="text-sm text-muted-foreground/60" style={{ fontFamily:"'Inter',sans-serif" }}>{m.company}</span>
                          </div>
                        </div>

                        {/* Focus area chip */}
                        <div
                          className="shrink-0 self-start px-3 py-1.5 rounded-xl text-[9px] font-medium leading-relaxed text-right"
                          style={{
                            background: `${m.color}08`,
                            border: `1px solid ${m.color}25`,
                            color: m.color,
                            fontFamily:"'JetBrains Mono',monospace",
                            maxWidth: 180,
                          }}
                        >
                          {m.focus.split(" · ").map((f, fi) => (
                            <div key={fi}>{f}</div>
                          ))}
                        </div>
                      </div>

                      {/* ── Divider ── */}
                      <div className="h-px bg-border mb-5" />

                      {/* ── Achievements ── */}
                      <div className="space-y-3 mb-6">
                        {m.achievements.map((a, ai) => (
                          <div key={ai} className="flex items-start gap-3">
                            <div
                              className="w-1.5 h-1.5 rounded-full shrink-0 mt-[7px]"
                              style={{ background: m.color, opacity: 0.7 }}
                            />
                            <p className="text-[14px] text-muted-foreground/70 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
                              {a}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* ── Key Learning ── */}
                      <div
                        className="rounded-xl p-4 relative overflow-hidden"
                        style={{
                          background: `rgba(${m.colorRgb},0.05)`,
                          border: `1px solid rgba(${m.colorRgb},0.15)`,
                        }}
                      >
                        {/* Left accent bar */}
                        <div
                          className="absolute left-0 top-3 bottom-3 w-[2px] rounded-full"
                          style={{ background: m.color }}
                        />
                        <div className="pl-4">
                          <div
                            className="text-[9px] uppercase tracking-widest mb-1.5 font-medium"
                            style={{ color: m.color, fontFamily:"'JetBrains Mono',monospace" }}
                          >
                            Key Learning
                          </div>
                          <p
                            className="text-[13px] text-foreground/75 leading-relaxed italic"
                            style={{ fontFamily:"'Inter',sans-serif" }}
                          >
                            "{m.learning}"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Career Evolution Roadmap ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-20 pt-16 border-t border-border"
        >
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span
                className="text-[10px] font-medium uppercase tracking-widest block mb-2"
                style={{ color: "#a78bfa", fontFamily:"'JetBrains Mono',monospace" }}
              >
                Career Evolution
              </span>
              <p className="text-xl font-bold text-foreground/85" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                The progression from pixel to platform.
              </p>
            </div>
            <p className="text-xs text-muted-foreground/40 max-w-[200px] text-right leading-relaxed" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
              Each discipline built upon — never abandoned
            </p>
          </div>

          {/* Roadmap strip */}
          <div className="relative">
            {/* Connector line */}
            <div
              className="absolute hidden sm:block top-5 left-5 right-5 h-px pointer-events-none"
              style={{ background: "linear-gradient(90deg, rgba(107,107,122,0.2) 0%, rgba(129,140,248,0.5) 50%, rgba(167,139,250,0.9) 100%)" }}
            />

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-0 relative">
              {CAREER_EVOLUTION.map((stage, i) => {
                const Icon = stage.icon;
                const isActive = (stage as any).active;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.05 + i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
                    className="flex flex-col items-center gap-2 group cursor-default"
                  >
                    {/* Node */}
                    <div className="relative z-10">
                      {isActive && (
                        <div
                          className="absolute inset-0 rounded-full animate-ping"
                          style={{ background: `${stage.color}20`, animationDuration: "2.8s" }}
                        />
                      )}
                      <div
                        className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{
                          background: isActive
                            ? `linear-gradient(135deg, ${stage.color}25, ${stage.color}12)`
                            : `rgba(255,255,255,${0.02 + i * 0.006})`,
                          border: `1px solid ${isActive ? stage.color + "50" : `rgba(255,255,255,${0.06 + i * 0.018})`}`,
                          boxShadow: isActive ? `0 0 16px ${stage.color}20` : "none",
                        }}
                      >
                        <Icon size={13} style={{ color: isActive ? stage.color : `rgba(236,236,236,${0.2 + i * 0.1})` }} />
                      </div>
                    </div>

                    {/* Label + year */}
                    <div className="text-center">
                      <div
                        className="text-[9px] font-medium leading-tight mb-0.5 whitespace-nowrap"
                        style={{
                          fontFamily:"'Bricolage Grotesque',sans-serif",
                          color: isActive ? stage.color : `rgba(236,236,236,${0.25 + i * 0.08})`,
                        }}
                      >
                        {stage.label}
                      </div>
                      <div
                        className="text-[8px]"
                        style={{ color: isActive ? `${stage.color}70` : "rgba(255,255,255,0.15)", fontFamily:"'JetBrains Mono',monospace" }}
                      >
                        {stage.year}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   Abstract Project Visuals
───────────────────────────────────────── */

export function VisualDesignSystem({ accent }: { accent: string }) {
  const tokens = [
    { label: "--color-action-primary", swatch: "#7c3aed" },
    { label: "--color-surface-raised", swatch: "#1e1b4b" },
    { label: "--color-text-default",   swatch: "#ececec" },
    { label: "--color-focus-ring",     swatch: "#a78bfa" },
    { label: "--color-border-subtle",  swatch: "#27272a" },
    { label: "--color-success",        swatch: "#34d399" },
  ];
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 select-none overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "36px 36px" }} />

      {/* Top: hierarchy label row */}
      <div className="relative z-10 flex items-center gap-4">
        {["Global Tokens", "→", "Semantic Tokens", "→", "Component Tokens"].map((t, i) => (
          <span key={i} className="text-[10px]"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: t === "→" ? "rgba(255,255,255,0.15)" : i === 4 ? accent : "rgba(255,255,255,0.35)" }}>
            {t}
          </span>
        ))}
      </div>

      {/* Middle: token swatches */}
      <div className="relative z-10 grid grid-cols-3 gap-2 my-4">
        {tokens.map((t) => (
          <div key={t.label} className="flex items-center gap-2 rounded-lg border border-white/[0.06] px-2.5 py-2"
            style={{ background: "rgba(255,255,255,0.03)" }}>
            <div className="w-4 h-4 rounded-md shrink-0" style={{ background: t.swatch }} />
            <span className="text-[8px] text-white/30 truncate leading-tight" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{t.label}</span>
          </div>
        ))}
      </div>

      {/* Bottom: simulated component row */}
      <div className="relative z-10 flex items-center gap-3 flex-wrap">
        {/* Button */}
        <div className="rounded-lg px-4 py-2 text-[10px] font-semibold text-white"
          style={{ background: accent, fontFamily: "'Inter', sans-serif", boxShadow: `0 0 16px ${accent}44` }}>
          Get Started
        </div>
        {/* Ghost button */}
        <div className="rounded-lg px-4 py-2 text-[10px] font-medium border text-white/50"
          style={{ borderColor: "rgba(255,255,255,0.12)", fontFamily: "'Inter', sans-serif" }}>
          Learn more
        </div>
        {/* Input */}
        <div className="flex-1 min-w-[100px] rounded-lg px-3 py-2 text-[10px] text-white/20 border"
          style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)", fontFamily: "'JetBrains Mono', monospace" }}>
          user@company.com
        </div>
        {/* Badge */}
        <div className="rounded-full px-2.5 py-1 text-[9px]"
          style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}30`, fontFamily: "'JetBrains Mono', monospace" }}>
          v3.2.0
        </div>
      </div>

      {/* Glow orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(ellipse, ${accent}20 0%, transparent 70%)`, filter: "blur(24px)" }} />
    </div>
  );
}

export function VisualAIPlatform({ accent }: { accent: string }) {
  const satellites = [
    { label: "Query", angle: -60,  dist: 100 },
    { label: "Insights", angle: 0,   dist: 110 },
    { label: "Alerts",   angle: 60,  dist: 100 },
    { label: "Trends",   angle: 150, dist: 105 },
    { label: "Data",     angle: 220, dist: 108 },
  ];
  const cx = 200; const cy = 160;
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden select-none">
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.035]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "36px 36px" }} />

      {/* Centre glow */}
      <div className="absolute rounded-full pointer-events-none"
        style={{ width: 200, height: 200, top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`, filter: "blur(32px)" }} />

      <svg viewBox="0 0 400 320" className="absolute inset-0 w-full h-full overflow-visible">
        <defs>
          <radialGradient id="aiCenter" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1e40af" stopOpacity="0.7" />
          </radialGradient>
          <filter id="aiGlow"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        {satellites.map((s, i) => {
          const rad = (s.angle * Math.PI) / 180;
          const sx = cx + Math.cos(rad) * s.dist;
          const sy = cy + Math.sin(rad) * s.dist;
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={sx} y2={sy} stroke={accent} strokeWidth="0.75" strokeOpacity="0.25" strokeDasharray="4 5" />
              <circle cx={sx} cy={sy} r="20" fill="#09090b" stroke={accent} strokeWidth="0.75" strokeOpacity="0.4" />
              <circle cx={sx} cy={sy} r="16" fill={accent} fillOpacity="0.07" />
              <text x={sx} y={sy+1} textAnchor="middle" dominantBaseline="middle" fontSize="7" fill={accent} fillOpacity="0.7"
                style={{ fontFamily: "'JetBrains Mono',monospace" }}>{s.label}</text>
              {/* Travel dot */}
              <circle r="2.5" fill={accent} fillOpacity="0.8">
                <animateMotion dur={`${2.8 + i * 0.4}s`} repeatCount="indefinite" begin={`${i * 0.5}s`}>
                  <mpath xlinkHref={`#aipath-${i}`} />
                </animateMotion>
              </circle>
              <path id={`aipath-${i}`} d={`M ${cx} ${cy} L ${sx} ${sy}`} fill="none" style={{ display:"none" }} />
            </g>
          );
        })}
        {/* Centre node */}
        <g filter="url(#aiGlow)">
          <circle cx={cx} cy={cy} r={34} fill="url(#aiCenter)" />
          <circle cx={cx} cy={cy} r={42} fill="none" stroke={accent} strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="3 5" />
          <text x={cx} y={cy-5} textAnchor="middle" fontSize="9" fontWeight="700" fill="white" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>ARCONE</text>
          <text x={cx} y={cy+7} textAnchor="middle" fontSize="7" fill="white" fillOpacity="0.6" style={{ fontFamily: "'JetBrains Mono',monospace" }}>AI Engine</text>
        </g>
      </svg>

      {/* Floating stat chips */}
      <div className="absolute top-5 right-5 rounded-xl border border-white/[0.08] px-3 py-2"
        style={{ background: "rgba(13,13,18,0.88)", backdropFilter: "blur(12px)" }}>
        <div className="text-[8px] text-white/30 mb-0.5" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Accuracy</div>
        <div className="text-sm font-bold" style={{ color: accent, fontFamily: "'Bricolage Grotesque',sans-serif" }}>98.2%</div>
      </div>
      <div className="absolute bottom-5 left-5 rounded-xl border border-white/[0.08] px-3 py-2"
        style={{ background: "rgba(13,13,18,0.88)", backdropFilter: "blur(12px)" }}>
        <div className="text-[8px] text-white/30 mb-0.5" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Avg response</div>
        <div className="text-sm font-bold text-foreground/80" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>&lt; 1.8s</div>
      </div>
    </div>
  );
}

export function VisualNPSPlatform({ accent }: { accent: string }) {
  /* NPS line: from 42 → 71 over 10 points */
  const pts = [42, 44, 46, 49, 52, 56, 60, 65, 68, 71];
  const w = 320; const h = 120;
  const xStep = w / (pts.length - 1);
  const minV = 38; const maxV = 75;
  const toY = (v: number) => h - ((v - minV) / (maxV - minV)) * (h - 8) - 4;
  const linePath = pts.map((v, i) => `${i === 0 ? "M" : "L"} ${i * xStep} ${toY(v)}`).join(" ");
  const areaPath = `${linePath} L ${(pts.length - 1) * xStep} ${h} L 0 ${h} Z`;

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 overflow-hidden select-none">
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "36px 36px" }} />

      {/* Top: score badges */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <div className="text-[9px] text-white/30 mb-1" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Baseline NPS</div>
          <div className="text-3xl font-bold text-white/40" style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>42</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-px w-10 bg-white/10" />
          <div className="rounded-full px-3 py-1 text-[10px] font-medium"
            style={{ background: `${accent}15`, color: accent, border: `1px solid ${accent}35`, fontFamily: "'JetBrains Mono',monospace" }}>
            +69% lift
          </div>
          <div className="h-px w-10 bg-white/10" />
        </div>
        <div>
          <div className="text-[9px] text-white/30 mb-1 text-right" style={{ fontFamily: "'JetBrains Mono',monospace" }}>Post-launch NPS</div>
          <div className="text-3xl font-bold text-right" style={{ color: accent, fontFamily: "'Bricolage Grotesque',sans-serif" }}>71</div>
        </div>
      </div>

      {/* NPS Chart */}
      <div className="relative z-10 flex-1 flex items-end py-3">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height: 100 }}>
          <defs>
            <linearGradient id="npsArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.25" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="npsLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
              <stop offset="100%" stopColor={accent} />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#npsArea)" />
          <path d={linePath} fill="none" stroke="url(#npsLine)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* End dot */}
          <circle cx={(pts.length - 1) * xStep} cy={toY(71)} r="4" fill={accent} />
          <circle cx={(pts.length - 1) * xStep} cy={toY(71)} r="8" fill={accent} fillOpacity="0.2" />
          {/* Start dot */}
          <circle cx={0} cy={toY(42)} r="3" fill="rgba(255,255,255,0.3)" />
        </svg>
      </div>

      {/* Bottom: sentiment breakdown */}
      <div className="relative z-10 flex items-center gap-4">
        {[["Promoters", "58%", accent], ["Passives", "25%", "rgba(255,255,255,0.4)"], ["Detractors", "17%", "#fb7185"]].map(([l, v, c]) => (
          <div key={l as string} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: c as string }} />
            <span className="text-[9px] text-white/40" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{l}</span>
            <span className="text-[9px] font-semibold" style={{ color: c as string, fontFamily: "'JetBrains Mono',monospace" }}>{v}</span>
          </div>
        ))}
      </div>

      {/* Glow */}
      <div className="absolute bottom-0 right-0 w-48 h-32 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at bottom right, ${accent}18 0%, transparent 70%)`, filter: "blur(20px)" }} />
    </div>
  );
}

export function VisualHealthcare({ accent }: { accent: string }) {
  /* ECG-style waveform path */
  const ecgSegments = "M 0 50 L 30 50 L 40 50 L 45 20 L 50 70 L 55 15 L 62 60 L 70 50 L 100 50 L 110 50 L 115 22 L 120 68 L 125 18 L 132 58 L 140 50 L 170 50 L 180 50 L 185 24 L 190 70 L 195 16 L 202 60 L 210 50 L 240 50 L 250 50 L 255 26 L 260 68 L 265 18 L 272 58 L 280 50 L 320 50";

  const vitals = [
    { label: "Heart Rate", value: "72", unit: "bpm", color: accent },
    { label: "Blood Pressure", value: "118/76", unit: "mmHg", color: "#60a5fa" },
    { label: "SpO₂", value: "98", unit: "%", color: "#34d399" },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 overflow-hidden select-none">
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "36px 36px" }} />

      {/* ECG waveform */}
      <div className="relative z-10 flex-1 flex items-center">
        <svg viewBox="0 0 320 100" className="w-full" preserveAspectRatio="xMidYMid meet" style={{ height: 90 }}>
          <defs>
            <linearGradient id="ecgGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={accent} stopOpacity="0.1" />
              <stop offset="60%" stopColor={accent} stopOpacity="0.9" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.3" />
            </linearGradient>
            <filter id="ecgGlow"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          {/* Baseline grid */}
          {[25, 50, 75].map(y => (
            <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
          ))}
          {/* ECG path */}
          <path d={ecgSegments} fill="none" stroke="url(#ecgGrad)" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round" filter="url(#ecgGlow)" />
          {/* Animated scan line */}
          <line x1="0" y1="0" x2="0" y2="100" stroke={accent} strokeWidth="1" strokeOpacity="0.5">
            <animateTransform attributeName="transform" type="translate" from="0,0" to="320,0"
              dur="2.4s" repeatCount="indefinite" />
          </line>
        </svg>
      </div>

      {/* Vital sign cards */}
      <div className="relative z-10 grid grid-cols-3 gap-2">
        {vitals.map((v) => (
          <div key={v.label} className="rounded-xl border border-white/[0.07] p-3"
            style={{ background: "rgba(255,255,255,0.02)" }}>
            <div className="text-[8px] text-white/30 mb-1" style={{ fontFamily: "'JetBrains Mono',monospace" }}>{v.label}</div>
            <div className="text-base font-bold leading-none mb-0.5" style={{ color: v.color, fontFamily: "'Bricolage Grotesque',sans-serif" }}>{v.value}</div>
            <div className="text-[8px]" style={{ color: v.color, opacity: 0.5, fontFamily: "'JetBrains Mono',monospace" }}>{v.unit}</div>
          </div>
        ))}
      </div>

      {/* A11y badge */}
      <div className="absolute top-6 right-6 flex items-center gap-2 rounded-full border border-white/[0.08] px-3 py-1.5"
        style={{ background: "rgba(13,13,18,0.88)", backdropFilter: "blur(12px)" }}>
        <Shield size={10} style={{ color: "#34d399" }} />
        <span className="text-[9px]" style={{ color: "#34d399", fontFamily: "'JetBrains Mono',monospace" }}>WCAG 2.1 AA</span>
      </div>

      {/* Glow */}
      <div className="absolute top-0 right-0 w-56 h-40 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top right, ${accent}14 0%, transparent 70%)`, filter: "blur(24px)" }} />
    </div>
  );
}

export function ProjectCard({ project, index, onNavigate, hero = false }: { project: typeof WORK_PROJECTS[0]; index: number; onNavigate?: () => void; hero?: boolean }) {
  const [hovered, setHovered] = useState(false);
  const isReversed = !hero && index % 2 !== 0;

  const visualMap: Record<string, React.ReactNode> = {
    "design-system": <VisualDesignSystem accent={project.accent} />,
    "ai-platform":   <VisualAIPlatform   accent={project.accent} />,
    "nps-platform":  <VisualNPSPlatform  accent={project.accent} />,
    "healthcare":    <VisualHealthcare    accent={project.accent} />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative rounded-[20px] border overflow-hidden cursor-pointer transition-all duration-500"
      style={{
        borderColor: hovered ? `rgba(${project.accentRgb},0.28)` : "rgba(255,255,255,0.07)",
        background: "#111114",
        boxShadow: hovered
          ? `0 0 0 1px rgba(${project.accentRgb},0.12), 0 24px 64px rgba(0,0,0,0.5)`
          : "0 1px 2px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.04) inset",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}60, transparent)`,
          opacity: hovered ? 1 : 0.3,
        }} />

      <div className={`flex flex-col lg:flex-row ${isReversed ? "lg:flex-row-reverse" : ""}`}>

        {/* ── Visual panel ── */}
        <div
          className="relative lg:w-[55%] overflow-hidden"
          style={{ minHeight: hero ? 420 : 320 }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 transition-opacity duration-500"
            style={{
              background: `linear-gradient(135deg, rgba(${project.accentRgb},0.1) 0%, rgba(9,9,11,0.6) 70%)`,
              opacity: hovered ? 1 : 0.7,
            }} />

          {/* Inner visual content — scale on hover */}
          <div className="relative h-full w-full transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.015)" : "scale(1)" }}>
            {visualMap[project.visual]}
          </div>

          {/* Index number — bottom left of visual */}
          <div className="absolute bottom-5 left-6">
            <span className="text-[10px] font-medium"
              style={{ color: `rgba(${project.accentRgb},0.45)`, fontFamily: "'JetBrains Mono',monospace" }}>
              {project.index} / {WORK_PROJECTS.length.toString().padStart(2,"0")}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-px self-stretch transition-colors duration-500"
          style={{ background: hovered ? `rgba(${project.accentRgb},0.2)` : "rgba(255,255,255,0.06)" }} />

        {/* ── Text panel ── */}
        <div className="lg:w-[45%] flex flex-col justify-between p-8 lg:p-10">

          {/* Top meta */}
          <div>
            {/* Industry + duration row */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
              <span className="text-[10px] font-medium px-2.5 py-1 rounded-full border"
                style={{
                  color: project.accent,
                  borderColor: `rgba(${project.accentRgb},0.3)`,
                  background: `rgba(${project.accentRgb},0.07)`,
                  fontFamily: "'JetBrains Mono',monospace",
                }}>
                {project.industry}
              </span>
              <span className="text-[10px] text-muted-foreground/40"
                style={{ fontFamily: "'JetBrains Mono',monospace" }}>
                {project.duration}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground leading-tight mb-2"
              style={{ fontFamily: "'Bricolage Grotesque',sans-serif" }}>
              {project.title}
            </h3>

            {/* Role */}
            <p className="text-xs text-muted-foreground/50 mb-5" style={{ fontFamily: "'JetBrains Mono',monospace" }}>
              Role: {project.role}
            </p>

            {/* Divider */}
            <div className="h-px bg-border mb-6" />

            {/* Challenge (1 sentence) */}
            <p className="text-[14px] text-muted-foreground leading-[1.8] mb-5"
              style={{ fontFamily: "'Inter',sans-serif" }}>
              {project.description}
            </p>

            {/* Outcome */}
            <div className="rounded-xl p-4 mb-8"
              style={{ background: `rgba(${project.accentRgb},0.06)`, border: `1px solid rgba(${project.accentRgb},0.15)` }}>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-md shrink-0 flex items-center justify-center mt-0.5"
                  style={{ background: `rgba(${project.accentRgb},0.15)` }}>
                  <TrendingUp size={10} style={{ color: project.accent }} />
                </div>
                <p className="text-sm font-medium text-foreground/85 leading-snug" style={{ fontFamily: "'Inter',sans-serif" }}>
                  {project.outcome}
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigate}
              className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300"
              style={{ color: hovered ? project.accent : "rgba(236,236,236,0.6)", fontFamily: "'Inter',sans-serif" }}
            >
              Explore Case Study
              <ArrowRight size={14} className="transition-transform duration-300"
                style={{ transform: hovered ? "translateX(3px)" : "translateX(0)" }} />
            </button>
            {onNavigate && (
              <button
                onClick={onNavigate}
                className="hidden text-xs text-muted-foreground/40 hover:text-muted-foreground transition-colors"
                style={{ fontFamily: "'JetBrains Mono',monospace" }}
              >
                Full Case Study →
              </button>
            )}
            <div className="h-px flex-1 transition-all duration-500"
              style={{ background: hovered ? `rgba(${project.accentRgb},0.3)` : "rgba(255,255,255,0.06)" }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedWorkSection({ onNavigate }: { onNavigate?: (id: string) => void } = {}) {
  return (
    <section id="work" className="py-28 lg:py-36 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="grid grid-cols-12 gap-6 mb-14">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel>Featured Case Studies</SectionLabel>
            <SectionHeading>
              Three enterprise{" "}
              <span style={{ background: "linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                initiatives.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 md:col-span-5 flex md:items-end md:justify-end">
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed" style={{ fontFamily: "'Inter',sans-serif" }}>
              Three enterprise initiatives that demonstrate my approach to solving complex business problems through UX strategy, design systems, and AI.
            </p>
          </div>
        </div>

        {/* Stacked cards: EDS → ARCONE → Nestlé */}
        <div className="flex flex-col gap-4">
          <ProjectCard key="01" project={WORK_PROJECTS[0]} index={0}
            onNavigate={() => onNavigate?.("eds")} />
          <ProjectCard key="02" project={WORK_PROJECTS[1]} index={1}
            onNavigate={() => onNavigate?.("arcone")} />
          <ProjectCard key="03" project={WORK_PROJECTS[2]} index={2}
            onNavigate={() => onNavigate?.("nestle")} />
        </div>
      </div>
    </section>
  );
}

export function DesignSystemsSection() {
  return (
    <section id="design-systems" className="py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-6 mb-16 items-end">
          <div className="col-span-12 lg:col-span-6">
            <SectionLabel>Design Systems</SectionLabel>
            <SectionHeading>
              Systems thinking at enterprise scale.
            </SectionHeading>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <p className="text-lg text-muted-foreground leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              Design systems are organizational infrastructure — not just component libraries. I've built and scaled 4 enterprise systems from first token to multi-team adoption.
            </p>
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DESIGN_SYSTEM_FEATURES.map((feature) => (
            <Card key={feature.title} className="p-6 group hover:border-white/14 transition-colors duration-300">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-5 border border-border"
                style={{ background: "rgba(167, 139, 250, 0.08)" }}
              >
                <feature.icon size={16} style={{ color: "#a78bfa" }} />
              </div>
              <h3
                className="font-semibold text-foreground mb-2"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                {feature.title}
              </h3>
              <p
                className="text-sm text-muted-foreground leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Token architecture callout */}
        <Card className="mt-4 p-8 md:p-12 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(124, 58, 237, 0.06) 0%, transparent 70%)",
            }}
          />
          <div className="grid grid-cols-12 gap-8 items-center relative">
            <div className="col-span-12 lg:col-span-6">
              <span
                className="text-xs mb-4 block"
                style={{ color: "#a78bfa", fontFamily: "'JetBrains Mono', monospace" }}
              >
                Token Architecture Example
              </span>
              <h3
                className="text-2xl md:text-3xl font-bold text-foreground mb-4"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Global → Semantic → Component
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                A three-tier token hierarchy that decouples brand values from component behavior — enabling teams to ship new themes in days, not sprints.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <div
                className="rounded-xl p-5 font-mono text-xs leading-relaxed border border-border"
                style={{ background: "#0d0d10", color: "#a78bfa" }}
              >
                <div className="text-muted-foreground/40 mb-2">{"// Global tokens"}</div>
                <div><span className="text-blue-400">--color-violet-500</span><span className="text-muted-foreground">: </span><span className="text-emerald-400">#8b5cf6</span><span className="text-muted-foreground">;</span></div>
                <div className="mt-3 text-muted-foreground/40">{"// Semantic tokens"}</div>
                <div><span className="text-blue-400">--color-action-primary</span><span className="text-muted-foreground">: </span><span className="text-yellow-300">var(--color-violet-500)</span><span className="text-muted-foreground">;</span></div>
                <div className="mt-3 text-muted-foreground/40">{"// Component tokens"}</div>
                <div><span className="text-blue-400">--button-bg</span><span className="text-muted-foreground">: </span><span className="text-yellow-300">var(--color-action-primary)</span><span className="text-muted-foreground">;</span></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}


// ── New Leadership section data ──

const LEADERSHIP_PILLARS = [
  { icon: Target,    title: "UX Strategy",                   color: "#60a5fa", rgb: "96,165,250",  desc: "Aligning business objectives with user-centered design — translating organisational goals into prioritised UX roadmaps, research plans, and measurable design outcomes." },
  { icon: Users,     title: "Team Leadership",               color: "#a78bfa", rgb: "167,139,250", desc: "Mentoring designers, conducting design reviews, and enabling career growth — building a culture of craft, curiosity, and continuous improvement across design teams." },
  { icon: Layers,    title: "Design Systems",                color: "#818cf8", rgb: "129,140,248", desc: "Building scalable enterprise design systems, governance models, and reusable component libraries — creating shared foundations that accelerate delivery and improve consistency." },
  { icon: GitBranch, title: "Cross-functional Collaboration", color: "#34d399", rgb: "52,211,153",  desc: "Partnering with Product Managers, Engineering teams, Business Stakeholders, and Leadership — aligning design decisions with technical constraints and commercial objectives." },
  { icon: Shield,    title: "Design Quality",                color: "#f59e0b", rgb: "245,158,11",  desc: "Conducting UX audits, heuristic evaluations, accessibility reviews, and design critiques — ensuring every shipped experience meets the highest standards of usability and quality." },
  { icon: Cpu,       title: "AI-Augmented UX",               color: "#c084fc", rgb: "192,132,252", desc: "Integrating AI across research, design, documentation, and developer handoff — using AI as an accelerator while maintaining human-centered decision-making at every stage." },
];

const LEADERSHIP_FRAMEWORK = [
  { stage: "Business Vision",               desc: "Understand commercial goals, competitive context, and stakeholder priorities",             color: "#6b6b7a" },
  { stage: "UX Strategy",                   desc: "Translate vision into design principles, OKRs, and a prioritised roadmap",                color: "#60a5fa" },
  { stage: "Research & Insights",           desc: "Ground strategy in user truth — qualitative, quantitative, and behavioural data",         color: "#818cf8" },
  { stage: "Design Systems",                desc: "Build the infrastructure that enables teams to move fast without breaking consistency",   color: "#a78bfa" },
  { stage: "Cross-functional Collaboration",desc: "Align design, product, engineering, and data around shared goals and language",           color: "#c084fc" },
  { stage: "Delivery Excellence",           desc: "Ship high-quality work on time — through governance, review, and quality standards",      color: "#34d399" },
  { stage: "Business Impact",               desc: "Measure and communicate design contribution to revenue, retention, and reach",            color: "#f59e0b" },
];

const LEADERSHIP_METRICS_DATA = [
  { value: 16,  suffix: "+", label: "Years Experience",       sub: "Graphic design roots to UX leadership" },
  { value: 7,   suffix: "+", label: "Enterprise Products",    sub: "Healthcare · Travel · SaaS · Retail · AI" },
  { value: 680, suffix: "+", label: "UX Screens Designed",    sub: "Across web, mobile, and enterprise platforms" },
  { value: 75,  suffix: "+", label: "Reusable Components",    sub: "Design system components built and documented" },
  { value: 50,  suffix: "+", label: "Stakeholder Workshops",  sub: "Facilitated across enterprise organisations" },
  { value: 5,   suffix: "",  label: "Industries Served",      sub: "Healthcare · Travel · SaaS · Retail · Consumer" },
];

const LEADERSHIP_FOCUS = [
  "Product Thinking", "Design Operations", "Accessibility Standards", "AI Workflows",
  "Continuous Improvement", "Research Excellence", "Systems Architecture", "Team Culture",
  "Executive Alignment", "UX Governance", "Cross-platform Design", "Design Metrics",
];

export function LeadershipSection({ onNavigate }: { onNavigate?: () => void } = {}) {
  const cards = [
    {
      label: "Strategy",
      desc: "Align business objectives with user needs and measurable outcomes.",
      color: "#60a5fa", rgb: "96,165,250",
    },
    {
      label: "Systems",
      desc: "Build scalable design systems, governance models, and reusable experience frameworks.",
      color: "#a78bfa", rgb: "167,139,250",
    },
    {
      label: "People",
      desc: "Mentor teams, foster collaboration, and create environments where great design consistently happens.",
      color: "#34d399", rgb: "52,211,153",
    },
  ];

  return (
    <section id="leadership" className="py-28 lg:py-36 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-14 items-end">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>Leadership</SectionLabel>
            <SectionHeading>
              How I{" "}
              <span style={{ background:"linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                Lead.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <p className="text-base text-muted-foreground" style={{ fontFamily:"'Inter',sans-serif" }}>
              Building teams, systems, and products that scale.
            </p>
          </div>
        </div>

        {/* Three cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25,0.1,0.25,1] }}
              className="rounded-[20px] border border-border p-8 relative overflow-hidden hover:border-white/14 transition-all duration-300 group"
              style={{ background: `rgba(${card.rgb},0.04)` }}
            >
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg,transparent,${card.color}45,transparent)` }} />
              <div className="w-10 h-10 rounded-xl border border-border flex items-center justify-center mb-5"
                style={{ background: `rgba(${card.rgb},0.08)` }}>
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: card.color }} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3"
                style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                {card.label}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed"
                style={{ fontFamily:"'Inter',sans-serif" }}>
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <p className="text-lg md:text-xl text-muted-foreground/70 leading-[1.5] italic"
            style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
            "Great products are built by great teams. Great teams are built through trust, shared systems, and continuous learning."
          </p>
        </motion.div>

      </div>
    </section>
  );
}


export function AIWorkflowSection({ onNavigate }: { onNavigate?: () => void } = {}) {
  const [hoveredCap, setHoveredCap] = useState<number | null>(null);
  const row1 = AIUX_WORKFLOW_STAGES.slice(0, 5);
  const row2 = [...AIUX_WORKFLOW_STAGES.slice(5, 10)].reverse(); // snake: 10→06 left-to-right

  const StageCell = ({ stage, dim }: { stage: typeof AIUX_WORKFLOW_STAGES[0]; dim?: boolean }) => (
    <div className="flex-1 rounded-xl border border-border p-3 lg:p-4 relative overflow-hidden group/cell hover:border-white/16 transition-all duration-300 min-w-0"
      style={{ background: dim ? "rgba(255,255,255,0.015)" : `rgba(${stage.rgb},0.05)`, borderColor: `rgba(${stage.rgb},0.2)` }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${stage.color}50,transparent)` }} />
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-5 h-5 rounded-md flex items-center justify-center text-[8px] font-bold shrink-0"
          style={{ background:`rgba(${stage.rgb},0.2)`, color:stage.color, fontFamily:"'JetBrains Mono',monospace" }}>
          {stage.num}
        </div>
      </div>
      <div className="text-[10px] font-bold text-foreground/80 leading-tight mb-1.5"
        style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{stage.label}</div>
      <div className="text-[8px] text-muted-foreground/40 leading-relaxed hidden lg:block"
        style={{ fontFamily:"'JetBrains Mono',monospace" }}>{stage.ai}</div>
    </div>
  );

  const Arrow = ({ color, left }: { color: string; left?: boolean }) => (
    <div className="flex items-center shrink-0 px-0.5">
      <div className="text-[10px] font-bold" style={{ color, opacity: 0.5, fontFamily:"'JetBrains Mono',monospace" }}>
        {left ? "←" : "→"}
      </div>
    </div>
  );

  return (
    <section className="py-28 lg:py-36 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-16 items-start">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>AI-Augmented UX Workflow</SectionLabel>
            <SectionHeading>
              AI as a force{" "}
              <span style={{ background:"linear-gradient(135deg,#fde68a,#f59e0b)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                multiplier.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:pt-2">
            <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily:"'Inter',sans-serif" }}>
              Integrating AI across every stage of the UX lifecycle — from first research session to final handoff — enabling teams to explore more, validate faster, document better, and ship with greater confidence without sacrificing craft or rigour.
            </p>
          </div>
        </div>

        {/* ── End-to-End Workflow Diagram ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.25,0.1,0.25,1] }}
          className="rounded-[20px] border border-border overflow-hidden mb-12 relative"
          style={{ background:"#0d0d10" }}
        >
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{ backgroundImage:"linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize:"32px 32px" }} />
          <div className="relative p-5 lg:p-7">
            <div className="text-[9px] text-muted-foreground/30 uppercase tracking-widest mb-5"
              style={{ fontFamily:"'JetBrains Mono',monospace" }}>
              AI-Augmented UX Lifecycle · Business Goals → Continuous Improvement
            </div>

            {/* Desktop snake layout */}
            <div className="hidden md:block space-y-2">
              {/* Row 1: stages 01–05 */}
              <div className="flex items-stretch gap-1">
                {row1.map((stage, i) => (
                  <div key={i} className="flex items-stretch gap-1 flex-1">
                    <StageCell stage={stage} />
                    {i < 4
                      ? <Arrow color={stage.color} />
                      : (
                        <div className="flex flex-col items-center justify-end w-6 shrink-0">
                          <div className="text-[10px] font-bold" style={{ color: stage.color, opacity: 0.5, fontFamily:"'JetBrains Mono',monospace" }}>↓</div>
                        </div>
                      )
                    }
                  </div>
                ))}
              </div>
              {/* Row 2: stages 10→06 (snake reversal) */}
              <div className="flex items-stretch gap-1">
                <div className="flex items-center w-6 shrink-0 justify-center">
                  <div className="text-[10px] font-bold" style={{ color:"#34d399", opacity: 0.5, fontFamily:"'JetBrains Mono',monospace" }}>↑</div>
                </div>
                {row2.map((stage, i) => (
                  <div key={i} className="flex items-stretch gap-1 flex-1">
                    <Arrow color={stage.color} left />
                    <StageCell stage={stage} />
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile: vertical list */}
            <div className="md:hidden relative">
              <div className="absolute left-[17px] top-4 bottom-4 w-px"
                style={{ background:"linear-gradient(to bottom,rgba(107,107,122,0.2),rgba(245,158,11,0.6))" }} />
              <div className="space-y-3">
                {AIUX_WORKFLOW_STAGES.map((stage, i) => (
                  <motion.div key={i} className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 relative z-10"
                      style={{ background:`rgba(${stage.rgb},0.12)`, border:`1px solid rgba(${stage.rgb},0.3)`, color:stage.color, fontFamily:"'JetBrains Mono',monospace" }}>
                      {stage.num}
                    </div>
                    <div className="flex-1 pt-1.5">
                      <div className="text-xs font-bold text-foreground/80 mb-0.5" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{stage.label}</div>
                      <div className="text-[9px] text-muted-foreground/45 leading-relaxed" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{stage.ai}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Six Capability Cards ── */}
        <div className="mb-12">
          <div className="mb-6">
            <SectionLabel>How AI Supports Each Phase</SectionLabel>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AIUX_CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              const isHov = hoveredCap === i;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin:"-30px" }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease:[0.25,0.1,0.25,1] }}
                  className="rounded-[20px] border overflow-hidden cursor-default transition-all duration-400 relative"
                  style={{
                    borderColor: isHov ? `rgba(${cap.rgb},0.4)` : "rgba(255,255,255,0.07)",
                    background: isHov ? `linear-gradient(145deg,rgba(${cap.rgb},0.1) 0%,rgba(17,17,20,0.5) 70%)` : "#111114",
                    boxShadow: isHov ? `0 0 0 0.5px rgba(${cap.rgb},0.2),0 12px 36px rgba(0,0,0,0.45)` : "0 1px 2px rgba(0,0,0,0.5),0 0 0 0.5px rgba(255,255,255,0.04) inset",
                    transform: isHov ? "translateY(-2px)" : "translateY(0)",
                  }}
                  onMouseEnter={() => setHoveredCap(i)}
                  onMouseLeave={() => setHoveredCap(null)}
                >
                  <div className="h-px w-full transition-opacity duration-400"
                    style={{ background:`linear-gradient(90deg,transparent,${cap.color}60,transparent)`, opacity: isHov ? 1 : 0.25 }} />
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-all duration-400"
                        style={{ background: isHov ? `rgba(${cap.rgb},0.15)` : `rgba(${cap.rgb},0.07)`, borderColor: isHov ? `rgba(${cap.rgb},0.35)` : "rgba(255,255,255,0.07)" }}>
                        <Icon size={16} style={{ color: cap.color }} />
                      </div>
                      <h3 className="text-sm font-bold text-foreground/85 leading-tight" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                        {cap.title}
                      </h3>
                    </div>
                    <p className="text-[13px] text-muted-foreground/65 leading-[1.75]" style={{ fontFamily:"'Inter',sans-serif" }}>
                      {cap.desc}
                    </p>
                    <div className="mt-5 h-px transition-all duration-500"
                      style={{ background:`linear-gradient(90deg,${cap.color}50,transparent)`, width: isHov ? "100%" : "0%", opacity: isHov ? 1 : 0 }} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Tools in My Workflow ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin:"-30px" }}
          transition={{ duration: 0.6, ease:[0.25,0.1,0.25,1] }}
          className="rounded-[20px] border border-border overflow-hidden mb-12"
          style={{ background:"rgba(255,255,255,0.01)" }}
        >
          <div className="px-7 pt-6 pb-5 border-b border-border flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <div className="text-[10px] font-medium uppercase tracking-widest mb-1"
                style={{ color:"#f59e0b", fontFamily:"'JetBrains Mono',monospace" }}>Tools in My Workflow</div>
              <p className="text-sm text-muted-foreground" style={{ fontFamily:"'Inter',sans-serif" }}>
                AI tools integrated across every phase of the design lifecycle.
              </p>
            </div>
            <span className="text-[10px] text-muted-foreground/30 shrink-0" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
              25+ tools · updated 2025
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {AIUX_TOOLS.map((group, gi) => (
              <div key={gi} className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full" style={{ background: group.color }} />
                  <span className="text-[9px] font-semibold uppercase tracking-widest"
                    style={{ color: group.color, fontFamily:"'JetBrains Mono',monospace" }}>{group.group}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.tools.map(tool => (
                    <span key={tool}
                      className="px-2.5 py-1 text-[10px] rounded-lg border border-border text-muted-foreground/60 hover:text-foreground hover:border-white/20 transition-all duration-200 cursor-default"
                      style={{ fontFamily:"'JetBrains Mono',monospace", background:"rgba(255,255,255,0.02)" }}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── AI Operating Principles ── */}
        <div className="mb-12">
          <div className="mb-6">
            <SectionLabel>AI Operating Principles</SectionLabel>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AIUX_PRINCIPLES.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin:"-20px" }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease:[0.25,0.1,0.25,1] }}
                  className="rounded-[20px] border border-border p-6 hover:border-white/14 transition-all duration-300 group cursor-default relative overflow-hidden"
                  style={{ background:`rgba(${p.rgb},0.04)` }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background:`linear-gradient(90deg,transparent,${p.color}45,transparent)` }} />
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 border transition-all duration-300"
                    style={{ background:`rgba(${p.rgb},0.1)`, borderColor:`rgba(${p.rgb},0.25)` }}>
                    <Icon size={16} style={{ color: p.color }} />
                  </div>
                  <h3 className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                    {p.title}
                  </h3>
                  <p className="text-xs text-muted-foreground/60 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
                    {p.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Featured Quote ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin:"-30px" }}
          transition={{ duration: 0.7, ease:[0.25,0.1,0.25,1] }}
          className="rounded-[20px] border border-border p-10 lg:p-14 mb-12 relative overflow-hidden"
          style={{ background:"linear-gradient(135deg,rgba(245,158,11,0.06) 0%,rgba(17,17,20,0) 55%)" }}
        >
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background:"linear-gradient(90deg,transparent,rgba(245,158,11,0.5),transparent)" }} />
          <div className="absolute top-6 left-7 text-[100px] font-bold leading-none pointer-events-none select-none"
            style={{ color:"rgba(245,158,11,0.05)", fontFamily:"'Bricolage Grotesque',sans-serif" }}>"</div>
          <div className="relative max-w-3xl">
            <div className="text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-5"
              style={{ fontFamily:"'JetBrains Mono',monospace" }}>On AI &amp; Design Thinking</div>
            <blockquote className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground/88 leading-[1.25] mb-7"
              style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
              "AI doesn't replace design thinking — it amplifies it. The teams I lead use AI to eliminate the mechanical, accelerate the exploratory, and focus human judgment precisely where it matters most: understanding people and making decisions that genuinely serve them."
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold"
                style={{ background:"linear-gradient(135deg,#a78bfa,#7c3aed)", color:"#fff", fontFamily:"'Bricolage Grotesque',sans-serif" }}>AS</div>
              <div>
                <div className="text-sm font-semibold text-foreground/80" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>Aditya Sivakumar</div>
                <div className="text-[10px] text-muted-foreground/40" style={{ fontFamily:"'JetBrains Mono',monospace" }}>UX Design Leader · Design Systems Architect</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Impact Cards ── */}
        <div className="mb-10">
          <div className="mb-6">
            <SectionLabel>Measurable Impact</SectionLabel>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {AIUX_IMPACT.map((card, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin:"-20px" }}
                transition={{ duration: 0.4, delay: i * 0.06, ease:[0.25,0.1,0.25,1] }}
                className="rounded-[20px] border border-border p-5 relative overflow-hidden hover:border-white/14 transition-all duration-300 cursor-default"
                style={{ background:`rgba(${card.rgb},0.05)` }}
              >
                <div className="absolute top-0 left-0 right-0 h-px"
                  style={{ background:`linear-gradient(90deg,transparent,${card.color}55,transparent)` }} />
                <div className="text-2xl font-bold leading-none mb-2"
                  style={{ color: card.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{card.metric}</div>
                <div className="text-[11px] font-semibold text-foreground/80 mb-1.5" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                  {card.label}
                </div>
                <div className="text-[9px] text-muted-foreground/40 leading-relaxed" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
                  {card.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        {onNavigate && (
          <div className="flex justify-center">
            <button onClick={onNavigate}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-sm text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
              style={{ fontFamily:"'Inter',sans-serif" }}>
              View Full AI Workflow Case Study <ArrowUpRight size={14} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

/* ── Recognition & Achievements data ── */

const RECOGNITION_AWARDS = [
  {
    year: "2025", title: "Customer First Award",
    org: "Bounteous", category: "Customer Focus",
    desc: "Recognised for exceptional commitment to customer-centred design — consistently placing the user at the heart of every enterprise product decision and measurably improving client satisfaction.",
    featured: true, color: "#f59e0b", rgb: "245,158,11",
    icon: "★",
  },
  {
    year: "2023", title: "Leadership Award",
    org: "Clarity Travel Technology Solutions", category: "Leadership",
    desc: "Awarded for outstanding leadership in UX practice — driving design excellence, mentoring team members, and enabling cross-functional collaboration across enterprise travel platform initiatives.",
    featured: true, color: "#a78bfa", rgb: "167,139,250",
    icon: "◆",
  },
  {
    year: "2022", title: "Helping Hands",
    org: "Clarity Travel Technology Solutions", category: "Collaboration",
    desc: "Recognised for going above and beyond to support colleagues, stakeholders, and cross-functional teams — consistently enabling others to succeed through generosity and collaboration.",
    featured: false, color: "#60a5fa", rgb: "96,165,250",
    icon: "▲",
  },
  {
    year: "2018", title: "Gem Award",
    org: "Access Healthcare", category: "Excellence",
    desc: "Honoured as an invaluable contributor who consistently delivered high-quality UX work, brought positive energy to the team, and made a meaningful impact on enterprise healthcare products.",
    featured: false, color: "#34d399", rgb: "52,211,153",
    icon: "●",
  },
  {
    year: "2017", title: "Spreading Smiles",
    org: "Access Healthcare", category: "Culture",
    desc: "Recognised for creating a positive, collaborative, and motivating environment — fostering a culture of creativity, inclusion, and continuous learning within the design team.",
    featured: false, color: "#818cf8", rgb: "129,140,248",
    icon: "◉",
  },
  {
    year: "2015", title: "Support Enthusiasts",
    org: "Access Healthcare", category: "Client Focus",
    desc: "Recognised for exceptional dedication to supporting clients and internal teams with a user-first mindset — demonstrating early commitment to user-centred values that shaped the career ahead.",
    featured: false, color: "#c084fc", rgb: "192,132,252",
    icon: "✦",
  },
];

const RECOGNITION_TIMELINE = [
  { year: "2015", label: "Support Enthusiasts",   color: "#6b6b7a" },
  { year: "2017", label: "Spreading Smiles",       color: "#818cf8" },
  { year: "2018", label: "Gem Award",              color: "#818cf8" },
  { year: "2020", label: "Continued recognition",  color: "#a78bfa" },
  { year: "2022", label: "Helping Hands",          color: "#a78bfa" },
  { year: "2023", label: "Leadership Award",       color: "#f59e0b" },
  { year: "2024", label: "Continued excellence",   color: "#f59e0b" },
  { year: "2025", label: "Customer First Award",   color: "#f59e0b", active: true },
];

/* ── Core Capabilities ── */
export function CoreCapabilitiesSection() {
  const caps = [
    { icon: Target,       color: "#60a5fa", rgb: "96,165,250",   title: "UX Strategy",              desc: "Aligning business goals, user needs, and product outcomes through research, systems thinking, and strategic design." },
    { icon: Monitor,      color: "#a78bfa", rgb: "167,139,250",  title: "Enterprise Product Design", desc: "Designing scalable enterprise experiences that simplify complexity and improve operational efficiency." },
    { icon: Layers,       color: "#818cf8", rgb: "129,140,248",  title: "Design Systems",            desc: "Building reusable component ecosystems, governance models, and design foundations that accelerate delivery." },
    { icon: Cpu,          color: "#f59e0b", rgb: "245,158,11",   title: "AI-Augmented UX",           desc: "Leveraging AI to enhance research, documentation, design workflows, and collaboration without replacing human judgment." },
    { icon: Users,        color: "#c084fc", rgb: "192,132,252",  title: "Leadership",                desc: "Mentoring teams, facilitating collaboration, and enabling high-quality design through shared systems and continuous learning." },
    { icon: Brain,        color: "#34d399", rgb: "52,211,153",   title: "Product Thinking",          desc: "Balancing user needs, business objectives, and technical feasibility to create measurable product outcomes." },
  ];
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-14 items-end">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>Core Capabilities</SectionLabel>
            <SectionHeading>
              What I{" "}
              <span style={{ background:"linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                bring.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <p className="text-base text-muted-foreground leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
              Helping organizations design, scale, and continuously improve enterprise digital experiences.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {caps.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25,0.1,0.25,1] }}
                className="group p-7 rounded-[20px] border border-border hover:border-white/12 transition-all duration-400 cursor-default relative overflow-hidden"
                style={{ background:`rgba(${cap.rgb},0.03)` }}
              >
                <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background:`linear-gradient(90deg,transparent,${cap.color}45,transparent)` }} />
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-[1.06]"
                  style={{ background:`rgba(${cap.rgb},0.08)`, border:`1px solid rgba(${cap.rgb},0.18)` }}>
                  <Icon size={16} style={{ color:cap.color }} strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-foreground/90 mb-2.5 leading-snug" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                  {cap.title}
                </h3>
                <p className="text-[13px] text-muted-foreground/60 leading-[1.7]" style={{ fontFamily:"'Inter',sans-serif" }}>
                  {cap.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AwardsSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="recognition" className="py-28 lg:py-36 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-16 items-start">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>Recognition &amp; Achievements</SectionLabel>
            <SectionHeading>
              Work recognised{" "}
              <span style={{ background: "linear-gradient(135deg,#fde68a,#f59e0b)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                by the field.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:pt-2">
            <p className="text-base text-muted-foreground/60 leading-relaxed italic border-l-2 border-border pl-4"
              style={{ fontFamily:"'Inter',sans-serif" }}>
              "Recognition reflects the success of teams, products, and customers — not individuals alone."
            </p>
          </div>
        </div>

        {/* ── Award Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {RECOGNITION_AWARDS.map((award, i) => {
            const isHovered = hovered === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25,0.1,0.25,1] }}
                className="rounded-[20px] border overflow-hidden cursor-default transition-all duration-400 relative"
                style={{
                  borderColor: isHovered ? `rgba(${award.rgb},0.4)` : award.featured ? `rgba(${award.rgb},0.2)` : "rgba(255,255,255,0.07)",
                  background: isHovered
                    ? `linear-gradient(145deg, rgba(${award.rgb},0.1) 0%, rgba(17,17,20,0.5) 65%)`
                    : award.featured
                    ? `linear-gradient(145deg, rgba(${award.rgb},0.06) 0%, rgba(17,17,20,0) 60%)`
                    : "#111114",
                  boxShadow: isHovered ? `0 0 0 0.5px rgba(${award.rgb},0.25), 0 12px 40px rgba(0,0,0,0.5)` : "0 1px 2px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.04) inset",
                  transform: isHovered ? "translateY(-3px)" : "translateY(0)",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Top accent line */}
                <div className="h-px w-full transition-opacity duration-400"
                  style={{ background: `linear-gradient(90deg,transparent,${award.color}70,transparent)`, opacity: award.featured ? 0.9 : isHovered ? 0.7 : 0.25 }} />

                <div className={award.featured ? "p-7" : "p-6"}>
                  {/* Icon + year row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {award.featured && (
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold"
                          style={{ background: `rgba(${award.rgb},0.15)`, color: award.color }}>
                          {award.icon}
                        </div>
                      )}
                      <span className="text-[10px] font-medium px-2.5 py-1 rounded-full"
                        style={{ color: award.color, background: `rgba(${award.rgb},0.1)`, border:`1px solid rgba(${award.rgb},0.25)`, fontFamily:"'JetBrains Mono',monospace" }}>
                        {award.year}
                      </span>
                    </div>
                    {award.featured && (
                      <span className="text-[9px] font-medium px-2 py-0.5 rounded-full"
                        style={{ color: award.color, background:`rgba(${award.rgb},0.1)`, border:`1px solid rgba(${award.rgb},0.2)`, fontFamily:"'JetBrains Mono',monospace" }}>
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-bold text-foreground leading-tight mb-1 ${award.featured ? "text-xl" : "text-base"}`}
                    style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                    {award.title}
                  </h3>

                  {/* Org + category */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-xs text-muted-foreground/60" style={{ fontFamily:"'Inter',sans-serif" }}>{award.org}</span>
                    <span className="text-muted-foreground/20">·</span>
                    <span className="text-[10px] text-muted-foreground/40" style={{ fontFamily:"'JetBrains Mono',monospace" }}>{award.category}</span>
                  </div>

                  {/* Hover bottom bar */}
                  <div className="mt-5 h-px transition-all duration-500"
                    style={{ background:`linear-gradient(90deg,${award.color}50,transparent)`, width: isHovered ? "100%" : "0%", opacity: isHovered ? 1 : 0 }} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Horizontal Timeline ── */}
        <div className="mb-16">
          <div className="mb-6">
            <SectionLabel>A Decade of Recognition</SectionLabel>
          </div>
          <div className="relative">
            {/* Connector line */}
            <div className="absolute hidden sm:block top-5 left-4 right-4 h-px pointer-events-none"
              style={{ background: "linear-gradient(90deg, rgba(107,107,122,0.15) 0%, rgba(167,139,250,0.5) 65%, rgba(245,158,11,0.8) 100%)" }} />

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-0 relative">
              {RECOGNITION_TIMELINE.map((t, i) => {
                const isActive = !!(t as any).active;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06, ease: [0.25,0.1,0.25,1] }}
                    className="flex flex-col items-center gap-2 group cursor-default"
                  >
                    {/* Node */}
                    <div className="relative z-10">
                      {isActive && (
                        <div className="absolute inset-0 rounded-full animate-ping"
                          style={{ background: `${t.color}20`, animationDuration:"2.4s" }} />
                      )}
                      <div className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{
                          background: isActive ? `linear-gradient(135deg,${t.color}25,${t.color}10)` : `rgba(255,255,255,${0.02 + i*0.006})`,
                          border: `1px solid ${isActive ? t.color+"55" : `rgba(255,255,255,${0.06 + i*0.018})`}`,
                          boxShadow: isActive ? `0 0 16px ${t.color}25` : "none",
                        }}>
                        <div className="w-2 h-2 rounded-full" style={{ background: isActive ? t.color : `rgba(236,236,236,${0.2 + i*0.08})` }} />
                      </div>
                    </div>
                    {/* Labels */}
                    <div className="text-center">
                      <div className="text-[9px] font-semibold mb-0.5"
                        style={{ color: isActive ? t.color : `rgba(236,236,236,${0.3 + i*0.07})`, fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                        {t.year}
                      </div>
                      <div className="text-[8px] text-muted-foreground/35 leading-tight text-center hidden sm:block"
                        style={{ fontFamily:"'JetBrains Mono',monospace" }}>
                        {t.label}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Featured Quote ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.25,0.1,0.25,1] }}
          className="rounded-[20px] border border-border p-10 lg:p-14 relative overflow-hidden"
          style={{ background:"linear-gradient(135deg,rgba(245,158,11,0.05) 0%,rgba(17,17,20,0) 55%)" }}
        >
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background:"linear-gradient(90deg,transparent,rgba(245,158,11,0.4),transparent)" }} />
          <div className="absolute top-6 left-7 text-[100px] font-bold leading-none pointer-events-none select-none"
            style={{ color:"rgba(245,158,11,0.05)", fontFamily:"'Bricolage Grotesque',sans-serif" }}>"</div>
          <div className="relative max-w-2xl">
            <div className="text-[10px] text-muted-foreground/40 uppercase tracking-widest mb-5"
              style={{ fontFamily:"'JetBrains Mono',monospace" }}>On Leadership &amp; Continuous Improvement</div>
            <blockquote className="text-xl md:text-2xl font-semibold text-foreground/85 leading-[1.35] mb-7"
              style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
              "The most meaningful recognition is not an award — it is a team that grew through your leadership, a product that solved a real problem, and an organisation that continues to do both long after you have moved on."
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold"
                style={{ background:"linear-gradient(135deg,#a78bfa,#7c3aed)", color:"#fff", fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                AS
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground/80" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>Aditya Sivakumar</div>
                <div className="text-[10px] text-muted-foreground/40" style={{ fontFamily:"'JetBrains Mono',monospace" }}>Associate Manager – UX Design · Bounteous</div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export function ApproachSection() {
  const STEPS = [
    { num: "01", label: "Understand", desc: "Listen before designing. Understand users, business goals, and constraints.",        color: "#6b6b7a" },
    { num: "02", label: "Align",      desc: "Build shared ownership across design, product, and engineering early.",               color: "#60a5fa" },
    { num: "03", label: "Design",     desc: "Create solutions grounded in research, systems thinking, and business reality.",      color: "#818cf8" },
    { num: "04", label: "Scale",      desc: "Build reusable patterns that enable consistent delivery at any team size.",           color: "#a78bfa" },
    { num: "05", label: "Measure",    desc: "Validate through testing and analytics — never assumptions.",                         color: "#c084fc" },
    { num: "06", label: "Improve",    desc: "Treat every launch as a starting point, not a finish line.",                         color: "#f59e0b" },
  ];

  return (
    <section id="approach" className="py-28 lg:py-36 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-16 items-end">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>Approach</SectionLabel>
            <SectionHeading>
              How I create{" "}
              <span style={{ background:"linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                business value.
              </span>
            </SectionHeading>
          </div>
        </div>

        {/* Six steps — horizontal connector on desktop */}
        <div className="relative">
          <div className="absolute hidden lg:block top-6 left-6 right-6 h-px pointer-events-none"
            style={{ background:"linear-gradient(90deg,rgba(107,107,122,0.2),rgba(167,139,250,0.6) 60%,rgba(245,158,11,0.8))" }} />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-0 relative">
            {STEPS.map((step, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin:"-20px" }}
                transition={{ duration: 0.45, delay: i * 0.08, ease:[0.25,0.1,0.25,1] }}
                className="flex flex-col items-center text-center lg:px-3 group cursor-default"
              >
                {/* Node */}
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 relative z-10 transition-all duration-300 group-hover:scale-110"
                  style={{ background:`rgba(${step.color=="#6b6b7a"?"107,107,122":step.color=="#60a5fa"?"96,165,250":step.color==="818cf8"?"129,140,248":step.color=="#a78bfa"?"167,139,250":step.color=="#c084fc"?"192,132,252":"245,158,11"},0.1)`, border:`1px solid ${step.color}40` }}>
                  <span className="text-sm font-bold" style={{ color:step.color, fontFamily:"'Bricolage Grotesque',sans-serif" }}>{step.num}</span>
                </div>
                <div className="text-sm font-bold text-foreground/85 mb-2" style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{step.label}</div>
                <div className="text-[11px] text-muted-foreground/55 leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>{step.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="skills" className="py-28 lg:py-36 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-16 items-start">
          <div className="col-span-12 lg:col-span-5">
            <SectionLabel>Skills &amp; Expertise</SectionLabel>
            <SectionHeading>
              A practitioner's{" "}
              <span style={{ background:"linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                toolkit.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:pt-2">
            <p className="text-[15px] text-muted-foreground leading-[1.8]" style={{ fontFamily:"'Inter',sans-serif" }}>
              Built across 16 years of practice — from graphic design foundations to enterprise product leadership and AI-augmented workflows. These capabilities span strategy, craft, research, systems, and the organisational leadership that enables all of them to scale.
            </p>
          </div>
        </div>

        {/* ── Six Capability Pillars ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {CAPABILITY_PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            const isHovered = hovered === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25,0.1,0.25,1] }}
                className="rounded-[20px] border overflow-hidden relative cursor-default transition-all duration-400"
                style={{
                  borderColor: isHovered ? `rgba(${pillar.rgb},0.4)` : "rgba(255,255,255,0.07)",
                  background: isHovered
                    ? `linear-gradient(145deg, rgba(${pillar.rgb},0.1) 0%, rgba(17,17,20,0.6) 70%)`
                    : "#111114",
                  boxShadow: isHovered
                    ? `0 0 0 0.5px rgba(${pillar.rgb},0.2), 0 12px 40px rgba(0,0,0,0.45)`
                    : "0 1px 2px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.04) inset",
                  transform: isHovered ? "translateY(-3px)" : "translateY(0)",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Top accent */}
                <div className="h-px w-full transition-opacity duration-400"
                  style={{ background:`linear-gradient(90deg,transparent,${pillar.color}65,transparent)`, opacity: isHovered ? 1 : 0.25 }} />

                {/* Watermark number */}
                <div className="absolute top-3 right-4 text-5xl font-bold pointer-events-none select-none leading-none transition-opacity duration-400"
                  style={{ color:`rgba(${pillar.rgb},${isHovered ? 0.07 : 0.04})`, fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                  {pillar.num}
                </div>

                <div className="p-6">
                  {/* Icon + title */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-all duration-400"
                      style={{
                        background: isHovered ? `rgba(${pillar.rgb},0.15)` : `rgba(${pillar.rgb},0.07)`,
                        borderColor: isHovered ? `rgba(${pillar.rgb},0.35)` : "rgba(255,255,255,0.07)",
                      }}>
                      <Icon size={16} style={{ color: pillar.color }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground leading-tight"
                        style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>{pillar.title}</h3>
                      <p className="text-[10px] text-muted-foreground/50 mt-0.5"
                        style={{ fontFamily:"'Inter',sans-serif" }}>{pillar.desc}</p>
                    </div>
                  </div>

                  {/* Skill chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.skills.map((skill, si) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.05 + si * 0.04 }}
                        className="inline-block px-2.5 py-1 text-[10px] rounded-lg border transition-all duration-300 cursor-default"
                        style={{
                          fontFamily:"'JetBrains Mono',monospace",
                          color: isHovered ? pillar.color : "rgba(236,236,236,0.45)",
                          borderColor: isHovered ? `rgba(${pillar.rgb},0.3)` : "rgba(255,255,255,0.07)",
                          background: isHovered ? `rgba(${pillar.rgb},0.07)` : "rgba(255,255,255,0.02)",
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  {/* Bottom bar on hover */}
                  <div className="mt-5 h-px transition-all duration-500"
                    style={{ background:`linear-gradient(90deg,${pillar.color}50,transparent)`, width: isHovered ? "100%" : "0%", opacity: isHovered ? 1 : 0 }} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Tools & Platforms ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.25,0.1,0.25,1] }}
          className="rounded-[20px] border border-border mb-6 overflow-hidden"
          style={{ background:"rgba(255,255,255,0.015)" }}
        >
          {/* Header */}
          <div className="px-7 pt-7 pb-5 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-[10px] font-medium uppercase tracking-widest mb-1"
                style={{ color:"#a78bfa", fontFamily:"'JetBrains Mono',monospace" }}>Tools &amp; Platforms</div>
              <p className="text-sm text-muted-foreground" style={{ fontFamily:"'Inter',sans-serif" }}>
                The toolstack across design, collaboration, engineering handoff, and AI workflows.
              </p>
            </div>
            <span className="text-[10px] text-muted-foreground/30 shrink-0"
              style={{ fontFamily:"'JetBrains Mono',monospace" }}>30+ tools · updated 2025</span>
          </div>

          {/* Four-column grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {TOOLS_GROUPS.map((group, gi) => (
              <div key={gi} className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: group.color }} />
                  <span className="text-[9px] font-semibold uppercase tracking-widest"
                    style={{ color: group.color, fontFamily:"'JetBrains Mono',monospace" }}>{group.label}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.tools.map(tool => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 text-[10px] rounded-lg border border-border text-muted-foreground/60 hover:text-foreground hover:border-white/20 transition-all duration-200 cursor-default"
                      style={{ fontFamily:"'JetBrains Mono',monospace", background:"rgba(255,255,255,0.02)" }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Industries ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.55, ease: [0.25,0.1,0.25,1] }}
          className="rounded-[20px] border border-border p-6 mb-6"
          style={{ background:"rgba(255,255,255,0.01)" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="shrink-0">
              <div className="text-[9px] font-medium uppercase tracking-widest mb-0.5"
                style={{ color:"#6b6b7a", fontFamily:"'JetBrains Mono',monospace" }}>Industries</div>
              <div className="text-[10px] text-muted-foreground/40"
                style={{ fontFamily:"'JetBrains Mono',monospace" }}>Experience across</div>
            </div>
            <div className="h-px bg-border shrink-0 hidden sm:block" style={{ width: 24 }} />
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((ind, i) => (
                <motion.span
                  key={ind.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05, ease: [0.25,0.1,0.25,1] }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-medium border cursor-default hover:scale-105 transition-transform duration-200"
                  style={{
                    color: ind.color,
                    borderColor: `rgba(${ind.color === "#fb7185" ? "251,113,133" : ind.color === "#60a5fa" ? "96,165,250" : ind.color === "#34d399" ? "52,211,153" : ind.color === "#f59e0b" ? "245,158,11" : ind.color === "#c084fc" ? "192,132,252" : ind.color === "#a78bfa" ? "167,139,250" : "129,140,248"},0.3)`,
                    background: `rgba(${ind.color === "#fb7185" ? "251,113,133" : ind.color === "#60a5fa" ? "96,165,250" : ind.color === "#34d399" ? "52,211,153" : ind.color === "#f59e0b" ? "245,158,11" : ind.color === "#c084fc" ? "192,132,252" : ind.color === "#a78bfa" ? "167,139,250" : "129,140,248"},0.07)`,
                    fontFamily:"'Inter',sans-serif",
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: ind.color }} />
                  {ind.label}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Working Philosophy ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.65, ease: [0.25,0.1,0.25,1] }}
          className="rounded-[20px] border border-border p-8 lg:p-10 relative overflow-hidden"
          style={{ background:"linear-gradient(135deg,rgba(129,140,248,0.05) 0%,rgba(17,17,20,0) 60%)" }}
        >
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background:"linear-gradient(90deg,transparent,rgba(129,140,248,0.4),transparent)" }} />
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-12 lg:col-span-2">
              <div className="text-[10px] font-medium uppercase tracking-widest mb-1"
                style={{ color:"#818cf8", fontFamily:"'JetBrains Mono',monospace" }}>Philosophy</div>
              <div className="text-[9px] text-muted-foreground/30"
                style={{ fontFamily:"'JetBrains Mono',monospace" }}>How I work</div>
            </div>
            <div className="col-span-12 lg:col-span-1 hidden lg:flex justify-center">
              <div className="h-12 w-px bg-border" />
            </div>
            <div className="col-span-12 lg:col-span-9">
              <p className="text-base lg:text-lg text-foreground/80 leading-[1.7] font-medium"
                style={{ fontFamily:"'Bricolage Grotesque',sans-serif" }}>
                "Exceptional UX is built at the intersection of user truth, business intent, and engineering reality. Every design decision I make is grounded in research, tested against real constraints, and measured by outcomes that matter — to the people using the product and the business delivering it."
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export function ContactSection() {
  const CONTACTS = [
    { icon: Mail,       label: "Email",    value: "adityasivakumar21@gmail.com",   href: "mailto:adityasivakumar21@gmail.com", color: "#a78bfa" },
    { icon: Phone,      label: "Phone",    value: "+91 9884350606",               href: "tel:+919884350606",                 color: "#34d399" },
    { icon: ArrowUpRight, label: "LinkedIn", value: "www.linkedin.com/in/adityasivakumar/", href: "https://www.linkedin.com/in/adityasivakumar/", color: "#60a5fa" },
    { icon: ArrowUpRight, label: "Resume",   value: "Download PDF",               href: resumePDF,                          download: "Aditya_Sivakumar_UX_Resume_Jul_2026.pdf", color: "#818cf8" },
  ];
  const AVAILABLE = ["UX Leadership", "Design Systems", "Enterprise UX Strategy", "Product Design Consulting", "AI-Augmented UX"];

  return (
    <section id="contact" className="py-28 lg:py-36 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="grid grid-cols-12 gap-6 lg:gap-16 mb-16 items-end">
          <div className="col-span-12 lg:col-span-6">
            <SectionLabel>Contact</SectionLabel>
            <SectionHeading>
              {"Let's Build Something"}{" "}
              <span style={{ background:"linear-gradient(135deg,#c4b5fd,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                Meaningful Together.
              </span>
            </SectionHeading>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <p className="text-base text-muted-foreground leading-relaxed" style={{ fontFamily:"'Inter',sans-serif" }}>
              Whether you're building a new enterprise platform, modernizing an existing product, or scaling a design system, I'd love to connect.
            </p>
          </div>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-10">
          {CONTACTS.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={i}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                download={(c as any).download || undefined}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07, ease:[0.25,0.1,0.25,1] }}
                className="rounded-[20px] border border-border p-5 flex flex-col gap-4 hover:border-white/20 transition-all duration-300 group cursor-pointer relative overflow-hidden"
                style={{ background: `${c.color}05` }}
              >
                <div className="absolute top-0 left-0 right-0 h-px transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background:`linear-gradient(90deg,transparent,${c.color}50,transparent)`, opacity: 0.3 }} />
                <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-border"
                  style={{ background:`${c.color}10` }}>
                  <Icon size={15} style={{ color: c.color }} />
                </div>
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-widest mb-1"
                    style={{ color: c.color, fontFamily:"'JetBrains Mono',monospace" }}>{c.label}</div>
                  <div className="text-xs text-muted-foreground/70 leading-snug" style={{ fontFamily:"'Inter',sans-serif" }}>{c.value}</div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Available for */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <span className="text-[10px] font-medium uppercase tracking-widest shrink-0 text-muted-foreground/40"
            style={{ fontFamily:"'JetBrains Mono',monospace" }}>Available for</span>
          <div className="h-px bg-border hidden sm:block" style={{ width: 20 }} />
          <div className="flex flex-wrap gap-2">
            {AVAILABLE.map((a) => (
              <span key={a} className="px-3 py-1 text-xs rounded-full border border-border text-muted-foreground/60"
                style={{ fontFamily:"'Inter',sans-serif", background:"rgba(255,255,255,0.02)" }}>
                {a}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ── Trusted Workflow Strip ── */
export function TrustedWorkflowStrip() {
  const tools = [
    { name:"Figma",                mark:"F"   },
    { name:"FigJam",               mark:"FJ"  },
    { name:"Figma Make",           mark:"FM"  },
    { name:"ChatGPT",              mark:"GPT" },
    { name:"Claude",               mark:"C"   },
    { name:"Gemini",               mark:"G"   },
    { name:"Cursor",               mark:"⌘"   },
    { name:"GitHub",               mark:"GH"  },
    { name:"Builder.io",           mark:"B"   },
    { name:"Adobe Creative Cloud", mark:"Cc"  },
  ];
  return (
    <div className="border-t border-border py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/35 mb-1.5" style={{ fontFamily:"'JetBrains Mono',monospace" }}>
            Crafted with Modern Design &amp; AI
          </p>
          <p className="text-[11px] text-muted-foreground/25" style={{ fontFamily:"'Inter',sans-serif" }}>
            Modern tools that support my design, collaboration, and AI-augmented workflow.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-7 lg:gap-10">
          {tools.map((tool, i) => (
            <motion.div key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: i * 0.04, ease:[0.25,0.1,0.25,1] }}
              whileHover={{ scale: 1.08 }}
              className="flex flex-col items-center gap-1.5 group cursor-default select-none"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-border text-[9px] font-semibold transition-all duration-300 group-hover:border-white/16 group-hover:bg-white/[0.04]"
                style={{ background:"rgba(255,255,255,0.02)", color:"rgba(236,236,236,0.3)", fontFamily:"'JetBrains Mono',monospace", letterSpacing:"-0.02em" }}>
                {tool.mark}
              </div>
              <span className="text-[9px] text-muted-foreground/25 group-hover:text-muted-foreground/55 transition-colors duration-300 whitespace-nowrap"
                style={{ fontFamily:"'JetBrains Mono',monospace" }}>
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const socials = [
    { label: "LinkedIn",  href: "https://www.linkedin.com/in/adityasivakumar/" },
    { label: "Behance",   href: "https://behance.net/adityasivakumar" },
    { label: "GitHub",    href: "https://github.com/adityasivakumar" },
    { label: "Resume",    href: resumePDF },
    { label: "Email",     href: "mailto:adityasivakumar21@gmail.com" },
  ];
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-6">
          <div>
            <div className="font-semibold text-foreground/80 mb-0.5" style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}>
              Aditya Sivakumar
            </div>
            <div className="text-xs text-muted-foreground mb-0.5" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              Associate Manager – User Experience Design · Bounteous
            </div>
            <div className="text-[10px] text-muted-foreground/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              UX Design Leader · Design Systems Architect · Chennai, India
            </div>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-border">
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/50 hover:text-foreground transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}>
                {s.label}
                <ArrowUpRight size={10} />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { label:"Career Journey", href:"#about" },
              { label:"Case Studies",   href:"#work" },
              { label:"Recognition",    href:"#recognition" },
              { label:"Resume",         href:"#" },
              { label:"Contact",        href:"#contact" },
            ].map((link) => (
              <button key={link.label}
                onClick={() => link.href.startsWith("#") ? document.querySelector(link.href)?.scrollIntoView({ behavior:"smooth" }) : window.open(link.href)}
                className="text-[10px] text-muted-foreground/35 hover:text-muted-foreground/70 transition-colors"
                style={{ fontFamily:"'JetBrains Mono',monospace" }}>
                {link.label}
              </button>
            ))}
          </div>
          <div className="text-xs text-muted-foreground/30" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            © 2025 · Aditya Sivakumar
          </div>
        </div>
      </div>
    </footer>
  );
}
