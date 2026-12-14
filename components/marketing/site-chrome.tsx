"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Project", href: "/project" },
  { label: "Invest With Us", href: "/invest-with-us" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isEnquiryOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsEnquiryOpen(false);
        setIsSubmitted(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isEnquiryOpen]);

  const closeEnquiry = () => {
    setIsEnquiryOpen(false);
    setIsSubmitted(false);
  };

  const handleEnquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <>
      <header className="flex w-full items-center justify-between py-5">
        <Link aria-label="Go to home" className="group relative" href="/">
          <div className="absolute -inset-3 rounded-3xl bg-[#d7f18f]/35 blur-lg transition group-hover:bg-[#d7f18f]/55" />
          <div className="relative h-20 w-40 overflow-hidden rounded-2xl border border-[#d7f18f]/45 bg-[#f6f2e7] p-2 shadow-[0_18px_36px_-14px_rgba(206,236,129,0.98)]">
            <Image
              alt="Super Plant logo"
              className="object-contain"
              fill
              sizes="160px"
              src="/super gree plantation.jpg"
            />
          </div>
        </Link>
        <nav className="hidden items-center gap-2 rounded-full bg-[#1d5b46] p-1 text-xs md:flex">
          {navItems.map((item) => (
            <Link
              className="rounded-full px-3 py-2 text-[#daf0e4] transition hover:bg-[#2a7158]"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
          <button
            className="rounded-full bg-[#ffb437] px-4 py-2 font-semibold text-[#214436]"
            onClick={() => setIsEnquiryOpen(true)}
            type="button"
          >
            Executive
          </button>
        </nav>
      </header>

      {isEnquiryOpen ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-[120] grid place-items-center bg-[#0d2c20]/70 p-4 backdrop-blur-sm"
          onClick={closeEnquiry}
          role="dialog"
        >
          <article
            className="w-full max-w-[560px] rounded-2xl border border-[#dbe8da] bg-[#f7f4ea] p-5 shadow-[0_30px_70px_-45px_rgba(5,25,17,0.95)] sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4f9157]">Enquiry Form</p>
                <h3 className="mt-2 text-2xl font-semibold text-[#1f3527]">Talk to Our Team</h3>
                <p className="mt-2 text-sm leading-7 text-[#5d6b61]">
                  Share your details and interest area. Our team will contact you with the right next steps.
                </p>
              </div>
              <button
                aria-label="Close enquiry form"
                className="rounded-full border border-[#d5decd] px-2.5 py-1.5 text-sm font-semibold text-[#355743] transition hover:bg-[#edf4e8]"
                onClick={closeEnquiry}
                type="button"
              >
                X
              </button>
            </div>

            {isSubmitted ? (
              <div className="mt-5 rounded-xl border border-[#c9e4c3] bg-[#eef8e9] p-4 text-sm leading-7 text-[#345342]">
                Thank you. Your enquiry has been received. Our team will contact you shortly.
              </div>
            ) : (
              <form className="mt-5 grid gap-4" onSubmit={handleEnquirySubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1 text-sm text-[#476154]">
                    Full Name
                    <input
                      className="rounded-xl border border-[#d5decd] bg-white px-3 py-2.5 text-sm text-[#1f3527] outline-none transition focus:border-[#4f9157]"
                      autoComplete="name"
                      maxLength={100}
                      name="name"
                      placeholder="Your name"
                      required
                      type="text"
                    />
                  </label>
                  <label className="grid gap-1 text-sm text-[#476154]">
                    Phone Number
                    <input
                      className="rounded-xl border border-[#d5decd] bg-white px-3 py-2.5 text-sm text-[#1f3527] outline-none transition focus:border-[#4f9157]"
                      autoComplete="tel"
                      maxLength={20}
                      name="phone"
                      pattern="[0-9+()\s-]{7,20}"
                      placeholder="0113609356"
                      required
                      type="tel"
                    />
                  </label>
                </div>

                <label className="grid gap-1 text-sm text-[#476154]">
                  Email Address
                  <input
                    className="rounded-xl border border-[#d5decd] bg-white px-3 py-2.5 text-sm text-[#1f3527] outline-none transition focus:border-[#4f9157]"
                    autoComplete="email"
                    maxLength={254}
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </label>

                <label className="grid gap-1 text-sm text-[#476154]">
                  Interest Area
                  <select
                    className="rounded-xl border border-[#d5decd] bg-white px-3 py-2.5 text-sm text-[#1f3527] outline-none transition focus:border-[#4f9157]"
                    defaultValue=""
                    name="interest"
                    required
                  >
                    <option disabled value="">
                      Select a project
                    </option>
                    <option value="agawood">Agawood Project</option>
                    <option value="tjc">TJC Mango Project</option>
                    <option value="polytunnel">Smart Polytunnel Development</option>
                    <option value="other">Other Enquiry</option>
                  </select>
                </label>

                <label className="grid gap-1 text-sm text-[#476154]">
                  Message
                  <textarea
                    className="min-h-24 rounded-xl border border-[#d5decd] bg-white px-3 py-2.5 text-sm text-[#1f3527] outline-none transition focus:border-[#4f9157]"
                    maxLength={2000}
                    name="message"
                    placeholder="Tell us your objective and investment timeline"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    className="inline-flex rounded-full bg-[#1f5f44] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#184c36]"
                    type="submit"
                  >
                    Submit Enquiry
                  </button>
                  <button
                    className="inline-flex rounded-full border border-[#cedcc9] px-5 py-2.5 text-sm font-semibold text-[#365845] transition hover:bg-[#edf4e8]"
                    onClick={closeEnquiry}
                    type="button"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </article>
        </div>
      ) : null}
    </>
  );
}

export function SiteFooter() {
  const programLinks = [
    { label: "Agawood Project", href: "/agawood-project" },
    { label: "TJC Mango Project", href: "/tjc-mango-project" },
    { label: "About SuperGreen", href: "/about" },
  ];

  const resourceLinks = [
    { label: "Home", href: "/" },
    { label: "Content Hub", href: "#" },
    { label: "Contact Farm", href: "#" },
    { label: "Modern Eco", href: "#" },
  ];

  return (
    <footer className="mt-10 w-full overflow-hidden bg-[#132f25] text-[#e8efe8]">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d7f18f]/45 to-transparent" />

      <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-4 pb-8 pt-9 sm:px-8 lg:grid-cols-[1.15fr_0.85fr_0.95fr] lg:px-12">
        <article>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d7f18f]">
            SuperGreen
          </p>
          <h3 className="mt-3 max-w-sm text-2xl font-semibold leading-snug text-[#f3f8f0]">
            Building Sri Lanka&apos;s long-term plantation stories with real assets.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#bfd3c3]">
            We design ownership-driven agricultural programs with disciplined field
            management and transparent growth milestones.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d7f18f]/35 bg-[#1c4435] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#d7f18f]">
            <span className="h-2 w-2 rounded-full bg-[#d7f18f]" />
            Operating Since 2020
          </div>
        </article>

        <article>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d7f18f]">
            Programs
          </h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#d2dfd5]">
            {programLinks.map((item) => (
              <Link className="transition hover:text-white" href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </div>

          <h4 className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-[#d7f18f]">
            Resources
          </h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#d2dfd5]">
            {resourceLinks.map((item) => (
              <Link className="transition hover:text-white" href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-[#2d5f4a] bg-[#1a4133] p-5 shadow-[0_24px_70px_-45px_rgba(10,35,26,0.9)]">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d7f18f]">
            Build With Us
          </h4>
          <p className="mt-3 text-sm leading-7 text-[#c9dbcf]">
            Partner with our plantation operations team to create measurable,
            sustainable agricultural progress.
          </p>
          <Link
            className="mt-5 inline-flex rounded-full bg-[#ffb437] px-5 py-2.5 text-sm font-semibold text-[#214436] transition hover:brightness-95"
            href="#"
          >
            Start a Conversation
          </Link>
          <p className="mt-5 text-xs uppercase tracking-[0.16em] text-[#94b3a1]">
            info@supergreenplantation.info
          </p>
        </article>
      </div>

      <div className="w-full border-t border-[#2f5f4a] bg-[#10291f]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-[#a8bcaf] sm:px-8 lg:px-12">
          <span>© SuperGreen. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link className="transition hover:text-[#d7f18f]" href="/about">
              About
            </Link>
            <Link className="transition hover:text-[#d7f18f]" href="/privacy">
              Privacy
            </Link>
            <Link className="transition hover:text-[#d7f18f]" href="/terms">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
