import { useState, useEffect } from "react";
import { ThemeProvider, NavProvider } from "./shared";
import {
  GlobalNav, HeroSection, AboutSection, DesignPhilosophySection, MetricsSection,
  FeaturedWorkSection, LeadershipSection, CoreCapabilitiesSection, ApproachSection,
  AwardsSection, ContactSection, TrustedWorkflowStrip, Footer, StickyCTA,
} from "./sections";
import {
  CaseStudyARCONE, CaseStudyNestle, CaseStudyClarity, CaseStudyLeadership, CaseStudyAIUX,
  CareerJourneyPage,
} from "./case-studies";

type ViewType = "home"|"arcone"|"nestle"|"clarity"|"leadership"|"aiux"|"career";

function Portfolio() {
  const [view, setView] = useState<ViewType>("home");
  const navigate = (v: ViewType) => setView(v);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  return (
    <NavProvider currentView={view} navigate={navigate}>
      {view === "arcone"     && <CaseStudyARCONE    onBack={() => navigate("home")} />}
      {view === "nestle"     && <CaseStudyNestle    onBack={() => navigate("home")} />}
      {view === "clarity"    && <CaseStudyClarity   onBack={() => navigate("home")} />}
      {view === "leadership" && <CaseStudyLeadership onBack={() => navigate("home")} />}
      {view === "aiux"       && <CaseStudyAIUX      onBack={() => navigate("home")} />}
      {view === "career"     && <CareerJourneyPage  onBack={() => navigate("home")} onNavigate={navigate} />}

      {view === "home" && (
        <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
          <GlobalNav />
          <StickyCTA />
          <main>
            <HeroSection />
            <AboutSection onNavigatePage={navigate} />
            <DesignPhilosophySection />
            <MetricsSection />
            <FeaturedWorkSection onNavigate={navigate} />
            <ApproachSection />
            <CoreCapabilitiesSection />
            <LeadershipSection onNavigate={() => navigate("leadership")} />
            <AwardsSection />
            <ContactSection />
          </main>
          <TrustedWorkflowStrip />
          <Footer />
        </div>
      )}
    </NavProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  );
}
