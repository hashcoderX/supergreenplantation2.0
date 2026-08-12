import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

export const metadata: Metadata = {
  title: "Agawood Project",
  description:
    "Own agarwood trees through SuperGreen's professionally managed long-term plantation program in Sri Lanka.",
};

const managementAreas = [
  "Seedling establishment",
  "Plantation management",
  "Irrigation and nutrition",
  "Regular field maintenance",
  "Tree health monitoring",
  "Long-term tree management",
  "Resin-development management",
  "Tree and plantation records",
  "Progress reporting",
];

const journeySteps = [
  {
    step: "01",
    title: "Choose Your Trees",
    text: "Select the number of agarwood trees you wish to purchase through the SuperGreen program.",
  },
  {
    step: "02",
    title: "Plantation and Establishment",
    text: "Your trees are planted and established within our managed plantation.",
  },
  {
    step: "03",
    title: "Professional Care",
    text: "Our plantation team manages the trees throughout their growing period.",
  },
  {
    step: "04",
    title: "Growth Monitoring",
    text: "Tree development and plantation conditions are monitored over time.",
  },
  {
    step: "05",
    title: "Resin Development",
    text: "Agarwood's characteristic value comes from resinous wood formation. Research in Sri Lanka has investigated artificial induction of agarwood resin in Gyrinops walla.",
  },
  {
    step: "06",
    title: "Harvest and Processing",
    text: "At the appropriate stage, harvesting and processing can be undertaken according to applicable plantation, environmental, and trade requirements.",
  },
];

const investmentSteps = [
  {
    step: "01",
    title: "Select Your Package",
    text: "Choose an agarwood participation package based on your preferred budget and tree quantity.",
  },
  {
    step: "02",
    title: "Complete Registration",
    text: "Submit participant details and complete the onboarding process with the SuperGreen team.",
  },
  {
    step: "03",
    title: "Activate Your Investment",
    text: "Confirm your investment and receive your project allocation under the signed program terms.",
  },
  {
    step: "04",
    title: "Receive Monthly Returns",
    text: "SuperGreen issues 2% monthly interest according to the active package agreement and payout schedule.",
  },
];

const earningHighlights = [
  "Monthly interest rate: 2%",
  "Interest is issued every month under the active agreement",
  "Your ownership remains connected to real plantation assets",
  "Long-term value potential continues through tree growth and resin development",
];

const valueUses = [
  {
    title: "Luxury Perfumes",
    text: "A premium ingredient in high-end fragrance products.",
  },
  {
    title: "Oud Oil",
    text: "Resinous agarwood can be processed to produce highly valued aromatic oil.",
  },
  {
    title: "Incense",
    text: "Agarwood chips and related forms are traditionally used for premium incense.",
  },
  {
    title: "Cultural and Traditional Uses",
    text: "Agarwood has a long history of use in religious, ceremonial, and traditional practices across Asia.",
  },
];

const whySupergreen = [
  {
    title: "Professionally Managed",
    text: "Your trees are managed by an experienced plantation team.",
  },
  {
    title: "Transparent",
    text: "Know where your trees are planted and how they are being managed.",
  },
  {
    title: "Real Trees",
    text: "Your participation is connected to actual plantation assets rather than simply a financial product.",
  },
  {
    title: "Long-Term Approach",
    text: "Agarwood cultivation requires patience, so our focus is sustainable long-term plantation management.",
  },
  {
    title: "Sustainable Cultivation",
    text: "Plantation cultivation can reduce pressure on naturally occurring agarwood-producing trees and support a more traceable supply chain.",
  },
];

const galleryShots = [
  {
    src: "/agawood.webp",
    alt: "Agarwood sapling zone",
    title: "Sapling Establishment",
  },
  {
    src: "/greenhouse.webp",
    alt: "Managed plantation lanes",
    title: "Managed Growth Environment",
  },
  {
    src: "/mango_farm.webp",
    alt: "Mature plantation conditions",
    title: "Field Maturity Snapshot",
  },
];

export default function AgawoodProjectPage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="grid gap-8 pb-12 pt-2 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:pb-14">
            <article className="rise-in">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
                Own Your Agarwood Trees
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                Your Tree. Your Journey. Your Future.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#d8ebdf]">
                Instead of simply putting your money into a conventional asset, you
                can become part of a real agricultural project.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#d8ebdf]">
                With SuperGreen, eligible customers can purchase agarwood trees and
                have them cultivated and managed within our plantation environment.
              </p>
              <p className="mt-4 max-w-2xl text-base font-semibold leading-8 text-[#eff8ec]">
                We take care of the plantation. You own your trees.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  className="inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436] transition hover:brightness-95"
                  href="/"
                >
                    Back to Home
                </Link>
                <a
                  className="inline-flex rounded-full border border-[#d7f18f]/40 px-5 py-2.5 text-sm font-semibold text-[#f7f8f2] transition hover:bg-white/10"
                  href="#journey"
                >
                    View Journey
                </a>
              </div>
            </article>

            <article className="rise-in delay-1 relative h-[300px] overflow-hidden rounded-2xl border border-white/15 sm:h-[360px]">
              <Image
                alt="Agawood plantation"
                className="media-pulse object-cover"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                src="/agawood.webp"
              />
            </article>
          </div>
        </div>

        <div className="h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
        <article className="rise-in surface-card rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">Why Agarwood?</h2>
          <p className="mt-4 text-sm leading-7 text-[#5d6b61]">
            Agarwood is not simply a tree.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#5d6b61]">
            It is a long-term agricultural resource with potential value created
            through careful cultivation, responsible plantation management, and the
            formation of aromatic resin within the wood.
          </p>
        </article>

        <article className="rise-in delay-1 surface-card relative overflow-hidden rounded-2xl bg-[#e9f4db] p-6">
          <h3 className="text-lg font-semibold text-[#1f3527]">Program Management Scope</h3>
          <ul className="mt-4 space-y-3 text-sm text-[#486050]">
            {managementAreas.map((area) => (
              <li className="flex items-start gap-2" key={area}>
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#4f9157]" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
          <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#c8e887]/60 blur-xl" />
        </article>
      </section>

      <section
        className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8"
        id="journey"
      >
        <h2 className="text-2xl font-semibold text-[#1f3527]">From Seedling to Valuable Agarwood</h2>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#62806c]">
          A Long-Term Agricultural Journey
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {journeySteps.map((item) => (
            <article className="rise-in surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.step}>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#6b8a76]">{item.step}</p>
              <h3 className="mt-1 text-lg font-semibold text-[#1f3527]">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.text}</p>
              {item.step === "05" ? (
                <a
                  className="mt-3 inline-flex text-sm font-semibold text-[#1f5f44] underline underline-offset-4"
                  href="https://www.nrc.gov.lk/index.php/variation-of-naturally-and-artificially-induced-agarwood-resin-content-and-quality-of-gyrinops-walla-for-commercial-extraction-and-its-nursery-establishment/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  View NRC reference
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-8 grid w-full max-w-[1160px] gap-6 px-4 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
        <article className="rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
          <h2 className="text-2xl font-semibold text-[#1f3527]">How to Invest in the Agawood Project</h2>
          <p className="mt-3 text-sm leading-7 text-[#5d6b61]">
            Our model is designed to be simple for participants while maintaining
            professional plantation governance behind the scenes.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {investmentSteps.map((item) => (
              <article className="rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.step}>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#6b8a76]">Step {item.step}</p>
                <h3 className="mt-1 text-lg font-semibold text-[#1f3527]">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.text}</p>
              </article>
            ))}
          </div>
        </article>

        <article className="rounded-2xl bg-[#e9f4db] p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)] sm:p-8">
          <h3 className="text-xl font-semibold text-[#1f3527]">How You Earn</h3>
          <p className="mt-3 text-sm leading-7 text-[#4e6255]">
            SuperGreen issues <strong>2% interest for every month</strong> under the
            current Agawood investment program.
          </p>
          <ul className="mt-4 space-y-3 text-sm text-[#486050]">
            {earningHighlights.map((point) => (
              <li className="flex items-start gap-2" key={point}>
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#4f9157]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl border border-[#c7e0c4] bg-white/70 p-4 text-sm leading-7 text-[#516459]">
            Example: If your subscribed amount is LKR 100,000, the monthly interest
            payout at 2% is LKR 2,000, based on your package terms.
          </div>
          <p className="mt-4 text-xs leading-6 text-[#607568]">
            Note: Payout timing and conditions apply according to signed agreements,
            compliance checks, and active project terms.
          </p>
        </article>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Visual and Video Highlights</h2>
        <p className="mt-3 text-sm leading-7 text-[#5d6b61]">
          Explore field snapshots and short clips that reflect plantation care,
          environment, and long-term cultivation focus.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {galleryShots.map((shot, index) => (
            <article
              className={`rise-in surface-card overflow-hidden rounded-xl border border-[#e5eee7] bg-[#f9fcfa] ${
                index === 1 ? "delay-1" : index === 2 ? "delay-2" : ""
              }`}
              key={shot.title}
            >
              <div className="relative h-48">
                <Image
                  alt={shot.alt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  src={shot.src}
                />
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-[#1f3527]">{shot.title}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Why Is Agarwood Valuable?</h2>
        <p className="mt-3 text-sm leading-7 text-[#5d6b61]">
          Agarwood is famous for its deep, complex, and long-lasting fragrance.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {valueUses.map((item) => (
            <article className="rise-in surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.title}>
              <h3 className="text-lg font-semibold text-[#1f3527]">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.text}</p>
            </article>
          ))}
        </div>
        <a
          className="mt-4 inline-flex text-sm font-semibold text-[#1f5f44] underline underline-offset-4"
          href="https://www.nrc.gov.lk/index.php/variation-of-naturally-and-artificially-induced-agarwood-resin-content-and-quality-of-gyrinops-walla-for-commercial-extraction-and-its-nursery-establishment/"
          rel="noopener noreferrer"
          target="_blank"
        >
          View NRC background
        </a>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">An Opportunity for Sri Lankans</h2>
        <h3 className="mt-3 text-xl font-semibold text-[#1f3527]">
          Turn Agricultural Land Into a Long-Term Natural Asset
        </h3>
        <p className="mt-3 text-sm leading-7 text-[#5d6b61]">
          Sri Lanka has a strong agricultural heritage and suitable environments for
          many valuable tree crops.
        </p>
        <p className="mt-3 text-sm leading-7 text-[#5d6b61]">
          SuperGreen aims to connect Sri Lankan participants with responsibly managed
          agarwood cultivation, creating a model where agriculture, environmental
          responsibility, and long-term value creation come together.
        </p>
        <h3 className="mt-5 text-lg font-semibold text-[#1f3527]">
          Start With One Tree. Build Your Plantation Journey.
        </h3>
        <p className="mt-2 text-sm leading-7 text-[#5d6b61]">
          Whether you are interested in owning a few trees or becoming involved on a
          larger scale, SuperGreen provides a structured way to participate in
          agarwood cultivation.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative h-44 overflow-hidden rounded-xl">
            <Image
              alt="Agarwood farm landscape"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              src="/greenhouse.webp"
            />
          </div>
          <div className="relative h-44 overflow-hidden rounded-xl">
            <Image
              alt="Agarwood growth and care"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              src="/agawood.webp"
            />
          </div>
          <div className="relative h-44 overflow-hidden rounded-xl sm:col-span-2 lg:col-span-1">
            <Image
              alt="Plantation produce"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 30vw"
              src="/mango_farm.webp"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] rounded-2xl bg-white p-6 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-8">
        <h2 className="text-2xl font-semibold text-[#1f3527]">Why Choose SuperGreen?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whySupergreen.map((item) => (
            <article className="rise-in surface-card rounded-xl border border-[#e5eee7] bg-[#f9fcfa] p-4" key={item.title}>
              <h3 className="text-lg font-semibold text-[#1f3527]">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#5d6b61]">{item.text}</p>
            </article>
          ))}
        </div>
        <a
          className="mt-4 inline-flex text-sm font-semibold text-[#1f5f44] underline underline-offset-4"
          href="https://www.dhl.com/discover/en-lk/logistics-advice/import-export-advice/agarwood-plant-export-from-sri-lanka"
          rel="noopener noreferrer"
          target="_blank"
        >
          View sustainable supply-chain reference
        </a>
      </section>

      <SiteFooter />
    </main>
  );
}
