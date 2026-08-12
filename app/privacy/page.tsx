import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy practices and data handling principles for SuperGreen users and investors.",
};

const principles = [
  {
    title: "Purpose-Limited Collection",
    text: "We collect only the information needed to support enquiries, onboarding, project communication, and service delivery.",
  },
  {
    title: "Protected Storage",
    text: "Data is managed with access controls and operational safeguards appropriate to our platform and workflows.",
  },
  {
    title: "Responsible Communication",
    text: "Contact details are used to respond to your requests, provide relevant updates, and support project participation.",
  },
  {
    title: "Controlled Sharing",
    text: "Information is not sold. Data is shared only when necessary for operations, compliance, or service enablement.",
  },
];

const dataExamples = [
  "Name, email, and phone number submitted through contact or enquiry forms",
  "Project interest details and onboarding preferences",
  "Communication records related to support and investment guidance",
  "Basic technical signals needed for platform reliability and security",
];

export default function PrivacyPage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="pb-12 pt-2 lg:pb-14">
            <article className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">Privacy</p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                Your data is handled with care, purpose, and accountability.
              </h1>
              <p className="mt-5 text-base leading-8 text-[#d8ebdf]">
                SuperGreen is committed to transparent, responsible data handling across enquiries,
                communication, and project participation workflows.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  className="inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436]"
                  href="/contact"
                >
                  Contact Us
                </Link>
                <Link
                  className="inline-flex rounded-full border border-[#d7f18f]/45 px-5 py-2.5 text-sm font-semibold text-[#e6f4eb] transition hover:bg-[#205c46]"
                  href="/"
                >
                  Back to Home
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className="h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-2 lg:px-10">
        <article className="rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">What We Collect</h2>
          <ul className="mt-5 space-y-3 text-sm text-[#5d6b61]">
            {dataExamples.map((item) => (
              <li className="flex items-start gap-2" key={item}>
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#4f9157]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl bg-[#e9f4db] p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">How We Use It</h2>
          <p className="mt-4 text-sm leading-7 text-[#4f5f55]">
            We use submitted information to answer enquiries, support project onboarding,
            deliver operational updates, and maintain service quality.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#4f5f55]">
            Data processing is aligned with service needs, user communication, and
            internal governance requirements.
          </p>
        </article>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Privacy Principles</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {principles.map((item) => (
            <article className="surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.title}>
              <h3 className="text-lg font-semibold text-[#1f3527]">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs leading-6 text-[#6b7a70]">
          If you have questions about your personal information or need support,
          please contact us via the Contact page.
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
