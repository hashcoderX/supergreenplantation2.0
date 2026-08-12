import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

export const metadata: Metadata = {
  title: "TJC Mango Project",
  description:
    "Explore SuperGreen's professionally managed TJC Mango plantation opportunity in Sri Lanka.",
};

const managementScope = [
  "Tree establishment and orchard planning",
  "Soil nutrition and irrigation management",
  "Seasonal pruning and canopy care",
  "Pest and disease monitoring",
  "Fruit development and yield tracking",
  "Harvest planning and post-harvest handling",
];

const journeySteps = [
  {
    step: "01",
    title: "Choose Your Trees",
    text: "Select your preferred tree count based on your participation plan.",
  },
  {
    step: "02",
    title: "Planting and Establishment",
    text: "Trees are planted in managed orchard zones with proper spacing and setup.",
  },
  {
    step: "03",
    title: "Professional Orchard Care",
    text: "Our team manages irrigation, nutrition, and field maintenance through each stage.",
  },
  {
    step: "04",
    title: "Growth and Fruit Monitoring",
    text: "Tree health and fruit progression are monitored to sustain quality outcomes.",
  },
  {
    step: "05",
    title: "Harvest Readiness",
    text: "Fruit maturity and harvest windows are tracked based on orchard conditions.",
  },
  {
    step: "06",
    title: "Harvest and Value Realization",
    text: "At the right stage, harvest and handling are conducted through managed workflows.",
  },
];

export default function TjcMangoProjectPage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="grid gap-8 pb-12 pt-2 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:pb-14">
            <article>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
                TJC Mango Plantation
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                Own a Tree. Grow with Sri Lanka&apos;s Agricultural Future.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#d8ebdf]">
                Participate in professionally managed TJC mango cultivation, one of
                Sri Lanka&apos;s distinctive large-fruited mango varieties.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#d8ebdf]">
                From planting to harvest, our plantation team manages the technical
                journey while you follow real orchard progress over time.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  className="inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436]"
                  href="/"
                >
                  Back to Home
                </Link>
                <a
                  className="inline-flex rounded-full border border-[#d7f18f]/40 px-5 py-2.5 text-sm font-semibold text-[#f7f8f2]"
                  href="#journey"
                >
                  View Journey
                </a>
              </div>
            </article>

            <article className="relative h-[300px] overflow-hidden rounded-2xl border border-white/15 sm:h-[360px]">
              <Image
                alt="TJC mango orchard"
                className="object-cover"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                src="/tjc_roject/tjcmango_cover.png"
              />
            </article>
          </div>
        </div>

        <div className="h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <article className="rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">Program Overview</h2>
          <p className="mt-4 text-sm leading-7 text-[#5d6b61]">
            The TJC Mango project is built for long-term agricultural participation
            through managed orchard operations and transparent field workflows.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#5d6b61]">
            This model connects participants to real trees, real cultivation, and
            practical production stages instead of purely abstract financial returns.
          </p>
        </article>

        <article className="rounded-2xl bg-[#e9f4db] p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)]">
          <h3 className="text-lg font-semibold text-[#1f3527]">Management Scope</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#486050]">
            {managementScope.map((item) => (
              <li className="flex items-start gap-2" key={item}>
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#4f9157]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section
        className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8"
        id="journey"
      >
        <h2 className="text-2xl font-semibold text-[#1f3527]">From Planting to Harvest</h2>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#62806c]">
          A Structured Orchard Journey
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {journeySteps.map((item) => (
            <article className="rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.step}>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#6b8a76]">{item.step}</p>
              <h3 className="mt-1 text-lg font-semibold text-[#1f3527]">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Field Highlights</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative h-44 overflow-hidden rounded-xl">
            <Image
              alt="Mango orchard view"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              src="/tjc_roject/tjcmango_cover.png"
            />
          </div>
          <div className="relative h-44 overflow-hidden rounded-xl">
            <Image
              alt="Cultivation environment"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              src="/greenhouse.webp"
            />
          </div>
          <div className="relative h-44 overflow-hidden rounded-xl sm:col-span-2 lg:col-span-1">
            <Image
              alt="Plantation readiness"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              src="/agawood.webp"
            />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
