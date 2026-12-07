import {
  digitalSkillsProgram,
  incubationProgram,
  msmeProgram,
  salesChartBars,
  salesChartLabel,
  spacesProgram,
  trainingProgress,
} from "@/lib/content";
import { BookingSlots } from "@/components/BookingSlots";
import { ClosingCta } from "@/components/ClosingCta";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ImpactBand } from "@/components/ImpactBand";
import { InsideHub } from "@/components/InsideHub";
import { LatestTimeline } from "@/components/LatestTimeline";
import { Nav } from "@/components/Nav";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { ProgramSection } from "@/components/ProgramSection";
import { ProgressRows } from "@/components/ProgressRows";
import { QuoteCards } from "@/components/QuoteCards";
import { SalesChart } from "@/components/SalesChart";
import { Statement } from "@/components/Statement";
import { WaveRibbon } from "@/components/WaveRibbon";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav />

      <main id="main">
        {/* ---------------- Hero + Stage (dark) ---------------- */}
        <div className="stage dark">
          {/* Falling waves run from top of hero to bottom of the logo strip */}
          <WaveRibbon />
          <Hero />
          <PartnerMarquee />
        </div>

        {/* ---------------- Statement + audience cards (light) ---------------- */}
        <Statement />

        {/* ---------------- Four program sections (light) ---------------- */}
        <div className="programs">
          {/* Digital skills training */}
          <ProgramSection
id={digitalSkillsProgram.id}            photo={digitalSkillsProgram.photo}
            title={digitalSkillsProgram.title}
            titleLines={digitalSkillsProgram.titleLines}
            description={digitalSkillsProgram.description}
            link={digitalSkillsProgram.link}
            features={digitalSkillsProgram.features}
            first
          >
            <ProgressRows rows={trainingProgress} />
          </ProgramSection>

          {/* Startup incubation */}
          <ProgramSection
id={incubationProgram.id}            photo={incubationProgram.photo}
            title={incubationProgram.title}
            titleLines={incubationProgram.titleLines}
            description={incubationProgram.description}
            link={incubationProgram.link}
            features={incubationProgram.features}
            initialActiveId={incubationProgram.features[0]?.id ?? null}
          />

          {/* MSME digitalisation */}
          <ProgramSection
id={msmeProgram.id}            photo={msmeProgram.photo}
            title={msmeProgram.title}
            titleLines={msmeProgram.titleLines}
            description={msmeProgram.description}
            link={msmeProgram.link}
            features={msmeProgram.features}
          >
            <SalesChart bars={salesChartBars} label={salesChartLabel} />
          </ProgramSection>

          {/* Office spaces */}
          <ProgramSection
id={spacesProgram.id}            photo={spacesProgram.photo}
            title={spacesProgram.title}
            titleLines={spacesProgram.titleLines}
            description={spacesProgram.description}
            link={spacesProgram.link}
            features={spacesProgram.features}
            panelFade={false}
            last
          >
            <BookingSlots />
          </ProgramSection>
        </div>

        {/* ---------------- Impact band (dark) ---------------- */}
        <ImpactBand />

        {/* ---------------- Latest from the hub (light) ---------------- */}
        <LatestTimeline />

        {/* ---------------- Inside the hub (light) ---------------- */}
        <InsideHub />

        {/* ---------------- Quotes (light) ---------------- */}
        <QuoteCards />

        {/* ---------------- Closing CTA (dark) ---------------- */}
        <ClosingCta />

        {/* ---------------- Contact (light) ---------------- */}
        <ContactForm />
      </main>

      {/* ---------------- Footer (dark) ---------------- */}
      <Footer />
    </>
  );
}
