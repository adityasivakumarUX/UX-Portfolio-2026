import { useState, useEffect } from "react";
import {
  NavBar, HeroSection, AboutSection, DesignPhilosophySection, MetricsSection,
  FeaturedWorkSection, LeadershipSection, CoreCapabilitiesSection, ApproachSection,
  AwardsSection, ContactSection, TrustedWorkflowStrip, Footer, StickyCTA,
} from "./sections";
import {
  CaseStudyEDS, CaseStudyARCONE, CaseStudyNestle, CaseStudyLeadership, CaseStudyAIUX,
  CareerJourneyPage,
} from "./case-studies";

export default function App() {
  const [view, setView] = useState<"home"|"eds"|"arcone"|"nestle"|"leadership"|"aiux"|"career">("home");
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  if (view === "eds")        return <CaseStudyEDS       onBack={() => setView("home")} />;
  if (view === "arcone")     return <CaseStudyARCONE    onBack={() => setView("home")} />;
  if (view === "nestle")     return <CaseStudyNestle    onBack={() => setView("home")} />;
  if (view === "leadership") return <CaseStudyLeadership onBack={() => setView("home")} />;
  if (view === "aiux")       return <CaseStudyAIUX      onBack={() => setView("home")} />;
  if (view === "career")     return <CareerJourneyPage  onBack={() => setView("home")} onNavigate={(id) => setView(id as any)} />;

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      <NavBar onNavigatePage={(v) => setView(v as any)} />
      <StickyCTA />
      <main>
        <HeroSection />
        <AboutSection onNavigatePage={(v) => setView(v as any)} />
        <DesignPhilosophySection />
        <MetricsSection />
        <FeaturedWorkSection onNavigate={(id) => setView(id as any)} />
        <ApproachSection />
        <CoreCapabilitiesSection />
        <LeadershipSection onNavigate={() => setView("leadership")} />
        <AwardsSection />
        <ContactSection />
      </main>
      <TrustedWorkflowStrip />
      <Footer />
    </div>
  );
}
