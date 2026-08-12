import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

export const metadata: Metadata = {
  title: "Sustainable Agriculture",
  description:
    "Smart polytunnel development by SuperGreen for climate-resilient, high-efficiency cultivation.",
};

const pillars = [
  {
    title: "Climate Buffering",
    text: "Polytunnel structures reduce weather volatility and protect crop cycles during seasonal stress.",
  },
  {
    title: "Water Discipline",
    text: "Drip-ready layouts and moisture control workflows improve irrigation efficiency per plot.",
  },
  {
    title: "Higher Yield Windows",
    text: "Controlled environments support longer production windows and more predictable output quality.",
  },
  {
    title: "Operational Visibility",
    text: "Data checkpoints and field reporting help teams make faster, evidence-based cultivation decisions.",
  },
];

const polytunnelTypes = [
  {
    title: "Single-span polytunnel",
    imageSrc: "/polytunnel/Single-span polytunnel.png",
    points: [
      "One tunnel with one roof span",
      "Simple and relatively low-cost",
      "Good for vegetables, herbs, seedlings and small farms",
    ],
  },
  {
    title: "Multi-span / Gothic polytunnel",
    imageSrc: "/polytunnel/Multi-span  Gothic polytunnel.png",
    points: [
      "Several connected spans",
      "Larger production capacity",
      "Better use of land",
      "Suitable for commercial farming",
    ],
  },
  {
    title: "High-tunnel / Walk-in tunnel",
    points: [
      "Taller structure that allows people and equipment to work inside",
      "Good ventilation and easier crop management",
    ],
  },
  {
    title: "Low tunnel",
    points: [
      "Small tunnels placed directly over crop beds",
      "Mainly used for protecting young plants from weather and pests",
      "Low-cost option",
    ],
  },
  {
    title: "Net-house / Insect-proof tunnel",
    points: [
      "Uses insect mesh instead of conventional plastic film",
      "Excellent for reducing insect pressure",
      "Useful for nurseries and sensitive crops",
    ],
  },
  {
    title: "Climate-controlled polytunnel",
    points: [
      "More advanced system with ventilation, irrigation, sensors, cooling/fogging and sometimes automated control",
      "Suitable for high-value commercial crops",
    ],
  },
];

export default function SustainableAgriculturePage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="grid gap-8 pb-12 pt-3 lg:grid-cols-[1fr_1fr] lg:items-center lg:pb-14">
            <article>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
                Sustainable Agriculture
              </p>
              <h1 className="mt-3 max-w-xl text-3xl font-semibold leading-tight sm:text-5xl">
                Smart Polytunnel Development for resilient cultivation.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#d8ebdf]">
                SuperGreen develops structured polytunnel programs to improve crop
                consistency, protect growing cycles, and support year-round
                agricultural productivity under changing climate conditions.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  className="inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436]"
                  href="/"
                >
                  Back to Home
                </Link>
                <Link
                  className="inline-flex rounded-full border border-[#d7f18f]/45 px-5 py-2.5 text-sm font-semibold text-[#e6f4eb] transition hover:bg-[#205c46]"
                  href="/about"
                >
                  About SuperGreen
                </Link>
              </div>
            </article>

            <article className="relative h-[320px] overflow-hidden rounded-2xl border border-white/15 sm:h-[380px]">
              <Image
                alt="Smart polytunnel development greenhouse"
                className="object-cover"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                src="/greenhouse.webp"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f3528]/60 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 rounded-full border border-[#d7f18f]/40 bg-[#123f30]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#e9f8b6]">
                Smart Polytunnel Zone
              </p>
            </article>
          </div>
        </div>

        <div className="h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-2 lg:px-10">
        <article className="rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">Why Smart Polytunnel Development</h2>
          <p className="mt-4 text-sm leading-7 text-[#5d6b61]">
            Polytunnel systems create a controllable growing environment that helps
            reduce environmental stress and stabilize farm operations across variable
            seasons.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#5d6b61]">
            Our development model combines site planning, infrastructure execution,
            crop strategy alignment, and continuous monitoring support.
          </p>
        </article>

        <article className="rounded-2xl bg-[#e9f4db] p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)] sm:p-8">
          <h3 className="text-lg font-semibold text-[#1f3527]">Core Capabilities</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#486050]">
            {pillars.map((item) => (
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

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Implementation Flow</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <article className="rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6ea26e]">Phase 01</p>
            <h3 className="mt-2 text-lg font-semibold text-[#1f3527]">Site and Crop Assessment</h3>
            <p className="mt-2 text-sm leading-7 text-[#5d6b61]">Evaluate land conditions, crop goals, and climate exposure for optimal setup.</p>
          </article>
          <article className="rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6ea26e]">Phase 02</p>
            <h3 className="mt-2 text-lg font-semibold text-[#1f3527]">Polytunnel Construction</h3>
            <p className="mt-2 text-sm leading-7 text-[#5d6b61]">Deploy structural frames, cover systems, irrigation pathways, and ventilation plans.</p>
          </article>
          <article className="rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6ea26e]">Phase 03</p>
            <h3 className="mt-2 text-lg font-semibold text-[#1f3527]">Managed Cultivation</h3>
            <p className="mt-2 text-sm leading-7 text-[#5d6b61]">Run crop cycles with monitoring, optimization, and milestone-based field operations.</p>
          </article>
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-[#f9fcfa] p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Main Types of Polytunnels</h2>
        <p className="mt-3 text-sm leading-7 text-[#5d6b61]">
          Different tunnel formats support different farm sizes, crop profiles, and
          operational budgets. Below are the main types used in practical
          sustainable agriculture development.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {polytunnelTypes.map((type, index) => (
            <article
              className="rounded-xl border border-[#e5eee7] bg-white p-5 shadow-[0_14px_35px_-30px_rgba(18,54,39,0.7)]"
              key={type.title}
            >
              {type.imageSrc ? (
                <div className="relative mb-4 h-[180px] overflow-hidden rounded-lg border border-[#e5eee7]">
                  <Image
                    alt={type.title}
                    className="object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    src={type.imageSrc}
                  />
                </div>
              ) : null}
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6ea26e]">
                Type {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-[#1f3527]">{type.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#4f5f55]">
                {type.points.map((point) => (
                  <li className="flex items-start gap-2" key={point}>
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-[#4f9157]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
