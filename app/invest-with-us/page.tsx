import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_Tamil, Playwrite_DE_SAS_Guides } from "next/font/google";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

type IconName = "leaf" | "gear" | "eye" | "stack" | "shield" | "target" | "compass";

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playwriteGuides = Playwrite_DE_SAS_Guides({
  weight: "400",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Invest With Us",
  description:
    "Invest with SuperGreen through asset-backed agricultural programs including Agawood, TJC Mango, and Smart Polytunnel Development.",
};

const reasons = [
  {
    title: "Asset-Backed Model",
    text: "Participation is tied to real agricultural assets and managed field operations.",
    icon: "leaf" as IconName,
  },
  {
    title: "Professional Execution",
    text: "Our operations team manages cultivation, maintenance, and program discipline end-to-end.",
    icon: "gear" as IconName,
  },
  {
    title: "Transparent Growth Path",
    text: "Investors follow clear project milestones from setup and planting to development stages.",
    icon: "eye" as IconName,
  },
  {
    title: "Long-Term Outlook",
    text: "Programs are designed for sustainable agricultural growth instead of short-term speculation.",
    icon: "stack" as IconName,
  },
];

const steps = [
  "Choose a project or portfolio allocation",
  "Complete investor onboarding and agreement",
  "Activate your investment with the SuperGreen team",
  "Track progress through project-based reporting",
];

const opportunityPillars = [
  {
    title: "Demand-Led Product Base",
    text: "Agarwood, mango, and controlled-environment crop systems align with consistent regional demand and practical market relevance.",
    icon: "target" as IconName,
  },
  {
    title: "Operational Control",
    text: "Execution happens through planned cultivation cycles, field supervision, and measurable agronomic checkpoints.",
    icon: "gear" as IconName,
  },
  {
    title: "Asset Visibility",
    text: "Investors are connected to real projects, not abstract instruments, strengthening trust and portfolio clarity.",
    icon: "eye" as IconName,
  },
  {
    title: "Portfolio Diversification",
    text: "Multi-project exposure across tree crops and protected cultivation can improve resilience versus single-line allocations.",
    icon: "stack" as IconName,
  },
];

const governancePoints = [
  "Structured onboarding with documented package terms",
  "Defined project-level reporting workflow",
  "Field progress tied to milestone-based management",
  "Investor communication through scheduled updates",
];

const investorProfile = [
  "Individuals seeking long-term, asset-backed exposure",
  "Families building intergenerational natural-asset portfolios",
  "Investors who prefer real-economy participation over speculative cycles",
  "Partners looking for structured agriculture opportunities in Sri Lanka",
];

function SectionIcon({ icon }: { icon: IconName }) {
  if (icon === "leaf") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M5 15c0-5 4.5-9 12-10 0 7.5-5 12-10 12H5v-2Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 17c1.5-2 3.5-3.5 6.5-5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      </svg>
    );
  }

  if (icon === "gear") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M12 8.7a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="m19 12 1.6-1-1.2-2.1-1.9.3a6.9 6.9 0 0 0-1.4-1.4l.3-1.9-2.1-1.2-1 1.6h-1.6l-1-1.6-2.1 1.2.3 1.9c-.5.4-1 .9-1.4 1.4l-1.9-.3L3.4 11 5 12v1.6l-1.6 1 1.2 2.1 1.9-.3c.4.5.9 1 1.4 1.4l-.3 1.9 2.1 1.2 1-1.6h1.6l1 1.6 2.1-1.2-.3-1.9c.5-.4 1-.9 1.4-1.4l1.9.3 1.2-2.1-1.6-1V12Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
      </svg>
    );
  }

  if (icon === "eye") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M2.5 12S6.2 6.5 12 6.5 21.5 12 21.5 12 17.8 17.5 12 17.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }

  if (icon === "stack") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="m12 4.5 8 4.2-8 4.3-8-4.3 8-4.2Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="m4 12.7 8 4.3 8-4.3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
        <path d="m4 16.7 8 4.3 8-4.3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      </svg>
    );
  }

  if (icon === "shield") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M12 3.5 5.5 6v5.2c0 4.1 2.5 7.9 6.5 9.3 4-1.4 6.5-5.2 6.5-9.3V6L12 3.5Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="m9.2 12.2 1.8 1.8 3.8-3.8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      </svg>
    );
  }

  if (icon === "target") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
      <path d="m20 8-8 8-3-3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      <path d="M21 12a9 9 0 1 1-9-9" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

export default function InvestWithUsPage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="pb-12 pt-2 lg:pb-14">
            <article className="rise-in mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
                Invest With SuperGreen
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                Invest in real agriculture with a structured growth model.
              </h1>
              <p className="mt-5 text-base leading-8 text-[#d8ebdf]">
                SuperGreen offers professionally managed participation across Agawood,
                TJC Mango, and Smart Polytunnel Development, built on measurable field
                performance and long-term natural asset value.
              </p>
              <div
                className="delay-1 float-slow mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[#1b5841]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#e9f8b6]"
                style={{ fontFamily: `${cormorantGaramond.style.fontFamily}, ${playwriteGuides.style.fontFamily}, ${notoSansTamil.style.fontFamily}` }}
              >
                <span className="text-[#d7f18f]">
                  <SectionIcon icon="target" />
                </span>
                Investor-first structured portfolio pathway
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  className="inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436]"
                  href="/project"
                >
                  Explore Projects
                </Link>
                <Link
                  className="inline-flex rounded-full border border-[#d7f18f]/45 px-5 py-2.5 text-sm font-semibold text-[#e6f4eb] transition hover:bg-[#205c46]"
                  href="/agawood-project"
                >
                  Agawood Opportunity
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className="h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-2 lg:px-10">
        <article className="rise-in rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">Why Invest With Us</h2>
          <div className="mt-5 grid gap-4">
            {reasons.map((item) => (
              <article className="surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.title}>
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e3f1da] text-[#2b6a44]">
                  <SectionIcon icon={item.icon} />
                </div>
                <h3 className="text-lg font-semibold text-[#1f3527]">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.text}</p>
              </article>
            ))}
          </div>
        </article>

        <article className="rise-in delay-1 rounded-2xl bg-[#e9f4db] p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">How to Start</h2>
          <ol className="mt-5 space-y-3 text-sm text-[#486050]">
            {steps.map((step, index) => (
              <li className="flex items-start gap-3" key={step}>
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4f9157] text-xs font-semibold text-white transition-transform duration-300 hover:scale-110">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-xl border border-[#c7e0c4] bg-white/70 p-4 text-sm leading-7 text-[#516459]">
            For Agawood investors, the current program includes a 2% monthly interest
            structure under active agreement terms.
          </p>
        </article>
      </section>

      <section className="rise-in mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Opportunity Thesis</h2>
        <p className="mt-3 text-sm leading-7 text-[#5d6b61]">
          SuperGreen&apos;s investment proposition is built on a simple principle:
          long-term value is stronger when capital is tied to disciplined operations,
          tangible assets, and market-relevant agricultural outputs.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {opportunityPillars.map((item) => (
            <article className="surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.title}>
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e3f1da] text-[#2b6a44]">
                <SectionIcon icon={item.icon} />
              </div>
              <h3 className="text-lg font-semibold text-[#1f3527]">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
        <article className="rise-in rounded-2xl bg-[#e9f4db] p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">How Returns Are Structured</h2>
          <p className="mt-3 text-sm leading-7 text-[#4f5f55]">
            Agawood participants currently receive a <strong>2% monthly interest</strong>
            model under active investment terms. This creates a clearer income rhythm
            while maintaining exposure to long-term plantation value creation.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#4f5f55]">
            Alongside monthly issuance, participants also benefit from the underlying
            project pathway: tree growth, resin development milestones, and managed
            agricultural continuity.
          </p>
          <div className="mt-5 rounded-xl border border-[#c7e0c4] bg-white/75 p-4 text-sm leading-7 text-[#516459]">
            Example reference: LKR 500,000 allocation at 2% monthly interest = LKR
            10,000 monthly issuance, subject to agreement conditions.
          </div>
        </article>

        <article className="rise-in delay-1 rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">Governance and Risk Discipline</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#5d6b61]">
            {governancePoints.map((point) => (
              <li className="flex items-start gap-2" key={point}>
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e3f1da] text-[#2b6a44]">
                  <SectionIcon icon="shield" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-6 text-[#6b7a70]">
            Agriculture involves biological, climate, and market variability.
            Investors should evaluate program terms and risk suitability before
            participation.
          </p>
        </article>
      </section>

      <section className="rise-in mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Who This Opportunity Is For</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {investorProfile.map((item) => (
            <article className="surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item}>
              <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e3f1da] text-[#2b6a44]">
                <SectionIcon icon="compass" />
              </div>
              <p className="text-sm leading-7 text-[#5d6b61]">{item}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            className="inline-flex rounded-full bg-[#1f5f44] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#184c36]"
            href="/project"
          >
            Compare All Projects
          </Link>
          <Link
            className="inline-flex rounded-full border border-[#2f6a4e] px-5 py-2.5 text-sm font-semibold text-[#1f5f44] transition hover:bg-[#eef7ef]"
            href="/agawood-project"
          >
            Deep Dive: Agawood
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
