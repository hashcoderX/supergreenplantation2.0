import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SuperGreen's mission, plantation programs, and long-term agricultural approach.",
};

const principles = [
  {
    title: "Asset-Backed Agriculture",
    text: "We focus on real trees, real land, and measurable cultivation progress.",
  },
  {
    title: "Professional Management",
    text: "Our team handles day-to-day plantation operations with long-term planning discipline.",
  },
  {
    title: "Transparent Participation",
    text: "Participants are connected to structured, trackable agricultural workflows.",
  },
  {
    title: "Sustainable Outlook",
    text: "We build for responsible cultivation and long-term natural asset value.",
  },
];

export default function AboutPage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="relative w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <Image
            alt="Polytunnel chilly cultivation background"
            className="object-cover"
            fill
            priority
            sizes="100vw"
            src="/polytunnel/chilly cultivation.png"
          />
        </div>

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="pb-12 pt-2 lg:pb-14">
            <article className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
                About SuperGreen
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                Cultivating long-term agricultural value since 2020.
              </h1>
              <p className="mt-5 text-base leading-8 text-[#d8ebdf]">
                SuperGreen was built to connect people with professionally managed
                plantation participation in Sri Lanka, grounded in real agricultural
                assets and long-term stewardship.
              </p>
              <p className="mt-4 text-base leading-8 text-[#d8ebdf]">
                Our programs combine operational expertise, transparent workflows, and
                sustainable cultivation models across projects such as Agawood and TJC
                Mango plantations.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  className="inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436]"
                  href="/"
                >
                  Back to Home
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className="relative z-10 h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <article className="rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">Our Mission</h2>
          <p className="mt-4 text-sm leading-7 text-[#5d6b61]">
            We are building a trusted bridge between modern plantation operations and
            participant ownership experiences through clear, responsible, and
            professionally managed agricultural programs.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#5d6b61]">
            By focusing on real cultivation journeys, SuperGreen aims to create
            confidence in long-term natural assets while supporting agricultural
            innovation in Sri Lanka.
          </p>
        </article>

        <article className="rounded-2xl bg-[#e9f4db] p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)]">
          <h3 className="text-lg font-semibold text-[#1f3527]">Core Principles</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#486050]">
            {principles.map((item) => (
              <li className="flex items-start gap-2" key={item.title}>
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#4f9157]" />
                <span>
                  <strong>{item.title}:</strong> {item.text}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
        <article className="relative min-h-[300px] overflow-hidden rounded-2xl shadow-[0_24px_65px_-40px_rgba(20,60,44,0.72)] sm:min-h-[360px]">
          <Image
            alt="TJC project field view"
            className="object-cover"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            src="/tjc_roject/tjc_pr_2.png"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f3528]/65 via-[#0f3528]/20 to-transparent" />
          <p className="absolute bottom-5 left-5 rounded-full border border-[#d7f18f]/45 bg-[#123f30]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#e9f8b6] backdrop-blur-sm">
            Field Operations Spotlight
          </p>
        </article>

        <article className="rounded-2xl bg-[#1c5843] p-6 text-[#eaf4ee] shadow-[0_22px_60px_-40px_rgba(10,62,42,0.82)] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
            Project Depth
          </p>
          <h2 className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">
            Real cultivation, visible progress, and structured ownership alignment.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#cfe3d8]">
            This view represents the practical side of our project programs: managed
            field activity, monitored growth cycles, and disciplined execution from
            setup through milestone development.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#cfe3d8]">
            Our approach keeps participants connected to measurable agricultural
            progress rather than abstract claims, strengthening trust over time.
          </p>
          <Link
            className="mt-6 inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436]"
            href="/tjc-mango-project"
          >
            Explore TJC Project
          </Link>
        </article>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Programs We Build</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link className="surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" href="/agawood-project">
            <h3 className="text-lg font-semibold text-[#1f3527]">Agawood Project</h3>
            <p className="mt-2 text-sm leading-7 text-[#5d6b61]">
              Tree ownership linked to long-term agarwood cultivation and resin value journey.
            </p>
          </Link>
          <Link className="surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" href="/tjc-mango-project">
            <h3 className="text-lg font-semibold text-[#1f3527]">TJC Mango Project</h3>
            <p className="mt-2 text-sm leading-7 text-[#5d6b61]">
              Structured orchard participation with planting-to-harvest management support.
            </p>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
