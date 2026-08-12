const trendCards = [
  {
    title: "Green + Cream",
    note: "Clean produce storefront direction",
    height: "h-40",
    tone: "from-lime-100 to-emerald-50",
  },
  {
    title: "Olive Editorial",
    note: "Premium agriculture storytelling",
    height: "h-52",
    tone: "from-emerald-100 to-lime-50",
  },
  {
    title: "Mint Data UI",
    note: "Dashboard and growth tracking",
    height: "h-36",
    tone: "from-teal-100 to-emerald-50",
  },
  {
    title: "Forest Market",
    note: "Dark accents for CTA contrast",
    height: "h-48",
    tone: "from-green-100 to-emerald-100",
  },
  {
    title: "Organic Feed",
    note: "Masonry card rhythm and density",
    height: "h-44",
    tone: "from-lime-100 to-green-50",
  },
  {
    title: "Spring Palette",
    note: "Friendly category browsing",
    height: "h-56",
    tone: "from-emerald-100 to-teal-50",
  },
];

export function InspirationBoard() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 lg:py-14">
      <div className="rise-in rounded-3xl border border-emerald-900/10 bg-white/90 p-6 shadow-[0_20px_70px_-35px_rgba(16,185,129,0.45)] backdrop-blur sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Visual Direction
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
              Green discovery board for Supergreen.
            </h1>
          </div>
          <div className="min-w-56 rounded-full border border-emerald-900/10 bg-emerald-50 px-5 py-3 text-sm text-emerald-900">
            Inspired by your reference layout: search-first, image-led, masonry rhythm.
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          <article className="rise-in relative overflow-hidden rounded-3xl border border-emerald-900/10 bg-gradient-to-br from-emerald-100 via-lime-50 to-white p-5">
            <div className="mb-4 flex items-center gap-3 rounded-full bg-white/85 p-2 pr-4 shadow-sm">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                SG
              </div>
              <div className="flex-1 rounded-full bg-emerald-50 px-4 py-2 text-sm text-emerald-900/80">
                Search sustainable layout ideas...
              </div>
              <span className="rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white">
                Lens
              </span>
            </div>

            <div className="relative h-[27rem] rounded-2xl bg-[linear-gradient(145deg,#14532d_0%,#166534_35%,#22c55e_100%)] p-4 shadow-inner shadow-emerald-950/20">
              <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_25%_20%,#fff_0,transparent_35%),radial-gradient(circle_at_85%_70%,#bef264_0,transparent_30%)]" />
              <div className="float-slow relative h-full rounded-xl border border-white/25 bg-emerald-900/20">
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-emerald-900">
                  Discover designs
                </div>
                <div className="absolute bottom-4 right-4 rounded-lg border border-white/25 bg-white/20 px-3 py-2 text-xs text-white">
                  Crop focus preview
                </div>
                <div className="absolute left-1/2 top-1/2 h-48 w-64 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-white/75 shadow-[0_0_0_9999px_rgba(0,0,0,0.22)]" />
              </div>
            </div>
          </article>

          <article className="rise-in delay-1 rounded-3xl border border-emerald-900/10 bg-white p-5">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
              Component-ready sections
            </h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              This composition mirrors the reference behavior with a focused visual panel,
              dense idea cards, and quick category scanning.
            </p>
            <div className="mt-5 columns-2 gap-4">
              {trendCards.map((card, index) => (
                <div
                  className="mb-4 break-inside-avoid"
                  key={card.title}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div
                    className={`rise-in ${card.height} rounded-2xl border border-emerald-900/10 bg-gradient-to-br ${card.tone} p-4 shadow-sm`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-900/70">
                      Trend card
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-emerald-950">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm text-emerald-900/80">{card.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}