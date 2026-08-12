import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-chrome";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore all SuperGreen projects: Agawood, TJC Mango, and Smart Polytunnel Development.",
};

const projects = [
  {
    title: "Agawood Project",
    summary:
      "Agarwood tree ownership connected to long-term plantation growth, resin development, and real agricultural assets.",
    href: "/agawood-project",
    imageSrc: "/agawood/agawood.png",
    label: "Flagship Plantation",
  },
  {
    title: "TJC Mango Project",
    summary:
      "Structured participation in professionally managed TJC mango cultivation from planting through harvest operations.",
    href: "/tjc-mango-project",
    imageSrc: "/tjc_roject/tjcmango_cover.png",
    label: "Commercial Orchard",
  },
  {
    title: "Smart Polytunnel Development",
    summary:
      "Climate-resilient, controlled-environment cultivation using practical polytunnel systems and modern field workflows.",
    href: "/sustainable-agriculture",
    imageSrc: "/polytunnel/Single-span polytunnel.png",
    label: "Sustainable Agriculture",
  },
];

export default function ProjectPage() {
  return (
    <main className="w-full overflow-x-hidden pb-12">
      <section className="w-full overflow-hidden bg-[#164c3a] text-[#f7f8f2] shadow-[0_24px_90px_-40px_rgba(10,62,42,0.78)]">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <SiteHeader />

          <div className="pb-12 pt-2 lg:pb-14">
            <article className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
                SuperGreen Projects
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
                One platform, three growth-focused agricultural programs.
              </h1>
              <p className="mt-5 text-base leading-8 text-[#d8ebdf]">
                Explore our current project portfolio built around real cultivation,
                measurable operations, and long-term natural asset value.
              </p>
            </article>
          </div>
        </div>

        <div className="h-14 w-full rounded-t-[56%] bg-[#f4efe5]" />
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1160px] px-4 sm:px-8 lg:px-10">
        <div className="grid gap-6">
          {projects.map((project) => (
            <article
              className="grid gap-5 rounded-2xl bg-white p-5 shadow-[0_18px_50px_-35px_rgba(18,54,39,0.62)] sm:p-6 lg:grid-cols-[0.95fr_1.05fr]"
              key={project.title}
            >
              <div className="relative h-[220px] overflow-hidden rounded-xl sm:h-[260px]">
                <Image
                  alt={project.title}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  src={project.imageSrc}
                />
              </div>

              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6ea26e]">
                  {project.label}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-[#1f3527]">{project.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[#5d6b61]">{project.summary}</p>
                <Link
                  className="mt-5 inline-flex w-fit rounded-full bg-[#1f5f44] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#184c36]"
                  href={project.href}
                >
                  View Project
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
