import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms and conditions for using SuperGreen services, project information, and investor communication channels.",
};

const termSections = [
  {
    title: "Use of Information",
    text: "Content on this platform is provided for general information and project awareness. It should be reviewed together with official agreements and direct consultation.",
  },
  {
    title: "Participation and Eligibility",
    text: "Project participation and investment-related activities are subject to onboarding checks, eligibility review, and signed documentation.",
  },
  {
    title: "Returns and Program Terms",
    text: "Any return structures, including monthly interest models, are governed by active package agreements and applicable terms at the time of participation.",
  },
  {
    title: "Operational Variability",
    text: "Agriculture is influenced by climate, biological cycles, and market conditions. Program timelines and outcomes may vary based on operational realities.",
  },
  {
    title: "Intellectual Property",
    text: "SuperGreen branding, visuals, and platform materials are protected and may not be reused without written permission.",
  },
  {
    title: "Policy Updates",
    text: "We may update these terms as services evolve. Continued use of the platform indicates acceptance of the latest version.",
  },
];

export default function TermsPage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="pb-12 pt-2 lg:pb-14">
            <article className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">Terms</p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                Terms and conditions for using SuperGreen services.
              </h1>
              <p className="mt-5 text-base leading-8 text-[#d8ebdf]">
                These terms outline the general framework for platform use, project communication,
                and participation pathways across SuperGreen programs.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  className="inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436]"
                  href="/contact"
                >
                  Contact Support
                </Link>
                <Link
                  className="inline-flex rounded-full border border-[#d7f18f]/45 px-5 py-2.5 text-sm font-semibold text-[#e6f4eb] transition hover:bg-[#205c46]"
                  href="/privacy"
                >
                  View Privacy
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className="h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] px-4 sm:px-8 lg:px-10">
        <div className="grid gap-4 md:grid-cols-2">
          {termSections.map((section) => (
            <article
              className="surface-card rounded-2xl border border-[#e5eee7] bg-white p-5 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-6"
              key={section.title}
            >
              <h2 className="text-xl font-semibold text-[#1f3527]">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#5d6b61]">{section.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-6 rounded-2xl bg-[#edf6e7] p-4 text-xs leading-6 text-[#5c6f62] sm:p-5">
          Note: This page provides a general summary of terms. Final rights, obligations,
          and return conditions are defined in signed agreements and official documents.
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
