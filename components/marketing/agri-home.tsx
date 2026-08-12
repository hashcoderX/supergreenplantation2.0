import Image from "next/image";
import Link from "next/link";
import { HeroImageSlider } from "@/components/marketing/hero-image-slider";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

const contactPoints = [
  "Smart Farm Setup",
  "Fieldside Dashboard",
  "Support Ticketing",
  "Local Team Coordination",
];

export function AgriHome() {
  return (
    <main className="w-full overflow-x-hidden pb-10">
      <section className="w-full overflow-hidden bg-[#164c3a] text-[#f8f6ef] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.75)]">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="grid min-h-[74vh] gap-8 pb-12 pt-2 lg:grid-cols-[0.95fr_1.1fr] lg:items-center">
            <div className="rise-in">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d7f18f]/35 bg-[#1f5b45] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d7f18f]">
                <span className="h-2 w-2 rounded-full bg-[#d7f18f]" />
                Operating Since 2020
              </div>
              <h1 className="max-w-md text-4xl font-semibold leading-tight sm:text-6xl">
                Grow agriculture for your platform.
              </h1>
              <p className="mt-5 max-w-md text-base leading-8 text-[#d2e7dc] sm:text-xl sm:leading-9">
                Streamline cultivation operations, automate routine actions, and
                deliver a reliable digital experience for modern food ecosystems.
              </p>
              <p className="mt-3 max-w-md text-sm leading-7 text-[#b8d7ca]">
                We have been building and managing plantation-focused workflows since
                2020 with a long-term, asset-backed approach.
              </p>
              <a
                className="mt-7 inline-flex rounded-full bg-[#ffb437] px-6 py-3 text-sm font-semibold text-[#1d4b38] transition hover:brightness-95"
                href="#"
              >
                Create A Farm
              </a>
            </div>

            <div className="rise-in delay-1 flex flex-col gap-6 lg:pl-4">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
                  Asset-backed confidence
                </p>
                <h2 className="mt-3 text-2xl font-semibold leading-snug text-[#eef6e7] sm:text-3xl">
                  All our returns are backed by tangible assets: land, plantations,
                  and actual produce.
                </h2>
              </div>
              <HeroImageSlider />
            </div>
          </div>
        </div>

        <div className="h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto w-full max-w-[1160px] bg-[#f4efe5] px-2 pb-8 pt-12 sm:px-4">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-[#233829]">
          Sections of Connections
        </h2>

        <div className="mt-10 grid gap-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="grid gap-4">
              <article className="relative h-[340px] overflow-hidden rounded-[24px]">
                <Image
                  alt="Agawood plantation greenhouse"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  src="/agawood/agawood.png"
                />
              </article>
              <article className="relative h-[220px] overflow-hidden rounded-[24px]">
                <Image
                  alt="Agarwood leaves close-up"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  src="/agawood/agarwood leafs.png"
                />
              </article>
            </div>

            <article className="rounded-[24px] bg-white p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)] sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6ea26e]">
                Agawood Plantation
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-[#1f3527]">
                Grow a Tree. Grow a Legacy.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#6a756d]">
                An opportunity for Sri Lankans to own agarwood trees and be part of
                a sustainable plantation journey.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#6a756d]">
                Agarwood is one of the world&apos;s most valued aromatic woods, known
                for its distinctive fragrance and use in premium perfumes, incense,
                and luxury fragrance products.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#6a756d]">
                At <strong>SuperGreen</strong>, we provide a structured participation
                model where your ownership is connected to real plantation assets.
              </p>
              <Link
                className="mt-5 inline-flex rounded-full bg-[#1f5f44] px-5 py-2.5 text-sm font-semibold !text-white transition hover:bg-[#184c36] hover:!text-white visited:!text-white"
                href="/agawood-project"
              >
                Read More
              </Link>
            </article>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-stretch">
            <article className="rounded-[24px] bg-white p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)] sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6ea26e]">
                TJC Mango Plantation
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-[#1f3527]">
                Own a Tree. Grow with Sri Lanka&apos;s Agricultural Future.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#6a756d]">
                Discover the opportunity to participate in professionally managed TJC
                mango cultivation, one of Sri Lanka&apos;s distinctive large-fruited
                mango varieties.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#6a756d]">
                This program gives you structured participation in a real
                agricultural operation while our team manages the technical and field
                processes.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#5f6e64]">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#4f9157]" />
                  <span>Own a tree and build long-term agricultural participation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#4f9157]" />
                  <span>Professionally managed cultivation workflow from day one.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#4f9157]" />
                  <span>
                    From planting to harvest, we manage the journey while you watch
                    your tree grow.
                  </span>
                </li>
              </ul>
              <Link
                className="mt-5 inline-flex rounded-full bg-[#1f5f44] px-5 py-2.5 text-sm font-semibold !text-white transition hover:bg-[#184c36] hover:!text-white visited:!text-white"
                href="/tjc-mango-project"
              >
                Read More
              </Link>
            </article>

            <article className="relative h-[320px] overflow-hidden rounded-[24px] lg:h-auto lg:min-h-[320px]">
              <Image
                alt="TJC mango plantation"
                className="object-cover"
                fill
                sizes="(max-width: 1024px) 100vw, 36vw"
                src="/mango_farm.webp"
              />
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1160px] bg-[#f4efe5] px-2 pb-8 pt-8 sm:px-4">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-[#233829]">
          Responsive Contact
        </h2>
        <p className="mt-3 text-center text-sm text-[#768075]">Flow and framework</p>

        <div className="mt-8 grid gap-5 lg:grid-cols-[0.9fr_1fr_1fr]">
          <article className="relative h-[260px] overflow-hidden rounded-[22px]">
            <Image
              alt="Farmer planting seedlings"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 28vw"
              src="/agawood.webp"
            />
          </article>
          <article className="rounded-[22px] bg-white p-6 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)]">
            <h3 className="text-xl font-semibold text-[#203628]">Farmer Leads</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5f6b62]">
              {contactPoints.map((point) => (
                <li className="flex items-start gap-3" key={point}>
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#5ca968]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="relative h-[260px] overflow-hidden rounded-[22px]">
            <Image
              alt="Tomato crop cluster"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 28vw"
              src="/mango_farm.webp"
            />
          </article>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1160px] gap-6 rounded-b-[30px] bg-[#f4efe5] px-3 pb-12 pt-10 lg:grid-cols-[0.95fr_1.1fr] lg:px-6">
        <article className="rounded-[24px] bg-white p-7 shadow-[0_18px_45px_-35px_rgba(20,60,44,0.65)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7ea16d]">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1f3225]">
            Trusted by farm-based teams and marketplace operators.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#616f65]">
            &quot;The new product experience gave our farmers clearer paths to list,
            monitor, and ship produce while reducing support overhead.&quot;
          </p>
          <Link
            className="mt-7 inline-flex rounded-full bg-[#ffb437] px-5 py-2 text-sm font-semibold text-[#254633]"
            href="/sustainable-agriculture"
          >
            Discover
          </Link>
        </article>

        <article className="relative overflow-hidden rounded-[24px]">
          <div className="relative h-[320px] sm:h-[360px]">
            <Image
              alt="Agriculture specialist portrait"
              className="object-cover"
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              src="/greenhouse.webp"
            />
          </div>
          <button
            aria-label="Next testimonial"
            className="absolute bottom-4 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full bg-[#4f9157] text-xl text-white shadow-lg"
            type="button"
          >
            ↔
          </button>
        </article>
      </section>

      <SiteFooter />
    </main>
  );
}