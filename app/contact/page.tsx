import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

type IconName = "mail" | "phone" | "pin" | "support" | "flow" | "spark";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SuperGreen for project guidance, investor onboarding, and partnership conversations.",
};

const contactChannels = [
  {
    title: "Investor Support",
    detail: "Speak with our team about onboarding, project selection, and portfolio structuring.",
    value: "info@supergreenplantation.info",
    icon: "mail" as IconName,
  },
  {
    title: "Project Partnerships",
    detail: "Discuss collaboration opportunities across Agawood, TJC Mango, and Smart Polytunnel programs.",
    value: "0113609356 / 0782694477",
    icon: "phone" as IconName,
  },
  {
    title: "Office Address",
    detail: "Visit our office for direct consultations and project discussions.",
    value: "125/2 New Kandy Road, Kaduwela",
    icon: "pin" as IconName,
  },
];

const nextSteps = [
  "Share your objective: investment, partnership, or project information",
  "Our team reviews your request and aligns the right specialist",
  "Receive a tailored response with relevant next actions",
];

function SectionIcon({ icon }: { icon: IconName }) {
  if (icon === "mail") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <rect height="14" rx="2" stroke="currentColor" strokeWidth="1.8" width="19" x="2.5" y="5" />
        <path d="m3.5 7 8.5 6 8.5-6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      </svg>
    );
  }

  if (icon === "phone") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M6.6 3.5h3l1.2 4-1.8 1.7a13.6 13.6 0 0 0 5.8 5.8l1.7-1.8 4 1.2v3c0 .7-.6 1.3-1.3 1.3-8.5 0-15.4-6.9-15.4-15.4 0-.7.6-1.3 1.3-1.3Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      </svg>
    );
  }

  if (icon === "pin") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M12 21s6-5.8 6-11a6 6 0 0 0-12 0c0 5.2 6 11 6 11Z" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }

  if (icon === "support") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M4 12a8 8 0 1 1 16 0" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
        <rect height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" width="3" x="3" y="11" />
        <rect height="5" rx="1.5" stroke="currentColor" strokeWidth="1.8" width="3" x="18" y="11" />
        <path d="M12 17v2a2 2 0 0 1-2 2H8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      </svg>
    );
  }

  if (icon === "flow") {
    return (
      <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
        <path d="M4 6h8a3 3 0 0 1 0 6H9" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
        <path d="m8 10 3 2-3 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        <path d="M20 18h-8a3 3 0 0 1 0-6h3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
        <path d="m16 10-3 2 3 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
      <path d="m12 3 2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9L12 3Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="relative w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <Image
            alt="Agarwood leaf background texture"
            className="object-cover"
            fill
            priority
            sizes="100vw"
            src="/agawood/agarwood leafs.png"
          />
        </div>

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="pb-12 pt-2 lg:pb-14">
            <article className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
                Contact SuperGreen
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                Let&apos;s build your agriculture journey together.
              </h1>
              <p className="mt-5 text-base leading-8 text-[#d8ebdf]">
                Whether you are exploring investment options, partnership models, or
                project-level details, our team is ready to support your next step.
              </p>
              <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-[#d7f18f]/40 bg-[#1b5841]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#e9f8b6]">
                <span className="text-[#d7f18f]">
                  <SectionIcon icon="support" />
                </span>
                Response-focused support channel
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  className="inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436]"
                  href="/invest-with-us"
                >
                  Investor Desk
                </Link>
                <Link
                  className="inline-flex rounded-full border border-[#d7f18f]/45 px-5 py-2.5 text-sm font-semibold text-[#e6f4eb] transition hover:bg-[#205c46]"
                  href="/project"
                >
                  View Projects
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className="relative z-10 h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <article className="rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-[#1f3527]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e3f1da] text-[#2b6a44]">
              <SectionIcon icon="support" />
            </span>
            Reach the Right Team
          </h2>
          <div className="mt-5 grid gap-4">
            {contactChannels.map((item) => (
              <article className="surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.title}>
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e3f1da] text-[#2b6a44]">
                  <SectionIcon icon={item.icon} />
                </div>
                <h3 className="text-lg font-semibold text-[#1f3527]">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.detail}</p>
                <p className="mt-2 text-sm font-semibold text-[#1f5f44]">{item.value}</p>
              </article>
            ))}
          </div>
        </article>

        <article className="rounded-2xl bg-[#e9f4db] p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)] sm:p-8">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-[#1f3527]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#dff0d7] text-[#2b6a44]">
              <SectionIcon icon="flow" />
            </span>
            What Happens Next
          </h2>
          <ol className="mt-5 space-y-3 text-sm text-[#486050]">
            {nextSteps.map((step) => (
              <li className="flex items-start gap-3" key={step}>
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4f9157] text-xs font-semibold text-white">
                  <SectionIcon icon="spark" />
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-xl border border-[#c7e0c4] bg-white/70 p-4 text-sm leading-7 text-[#516459]">
            For faster assistance, include your interest area (Agawood, TJC, or
            Polytunnel), preferred investment range, and your expected timeline.
          </p>
        </article>
      </section>

      <SiteFooter />
    </main>
  );
}
