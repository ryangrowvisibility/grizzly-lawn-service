const PHONE_RAW = "(559) 517-5651";
const PHONE_HREF = "tel:+15595175651";

const services = [
  {
    roman: "I",
    title: "Lawn Care & Mowing",
    body:
      "Weekly or biweekly mowing, edging, clean lines from driveway to sidewalk. The kind of yard the neighbors notice without knowing why.",
  },
  {
    roman: "II",
    title: "Yard Cleanup",
    body:
      "Full yard cleanup. Leaves, debris, forgotten corners, junk that's been sitting long enough. Hauled off when it's done.",
  },
  {
    roman: "III",
    title: "Weed Removal",
    body:
      "Pulled, cut, or treated. Fence lines, flower beds, the strip between lawn and drive. A yard stays crisp when the edges do.",
  },
  {
    roman: "IV",
    title: "One-Time Jobs",
    body:
      "Just moved in. Just moving out. In-between tenants. Heading out of town. Grizzly takes one-off jobs too.",
  },
];

const testimonials = [
  {
    quote:
      "The yard came out nice even with junk scattered around — they cleaned the weeds too. Work was prompt and satisfying.",
    name: "Gabriel M.",
    year: "Big cleanup · 5★",
  },
  {
    quote:
      "Dustin did my first big cleanup and did a great job at a super fair price.",
    name: "John-Reed M.",
    year: "Cleanup · 5★",
  },
];

const why = [
  { label: "Rating", value: "4.6", sub: "9 Google reviews" },
  { label: "Calls", value: "24/7", sub: "schedule any hour" },
  { label: "Owner", value: "Dustin", sub: "same guy, every visit" },
  { label: "Area", value: "Fresno +", sub: "Central Valley" },
];

const hours = [
  ["Mon", "Open 24 hrs"],
  ["Tue", "Open 24 hrs"],
  ["Wed", "Open 24 hrs"],
  ["Thu", "Open 24 hrs"],
  ["Fri", "Open 24 hrs"],
  ["Sat", "Open 24 hrs"],
  ["Sun", "Open 24 hrs"],
];

function LeafSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 20c0-9 7-16 16-16-1 9-7 16-16 16z" />
      <path d="M4 20L14 10" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-canvas text-ink selection:bg-grass/25 selection:text-ink">
      <header className="border-b border-rule">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-display text-2xl font-medium tracking-tight text-ink md:text-3xl">
              Grizzly
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-moss">
              · Lawn Service
            </span>
          </a>
          <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
            <a href="#services" className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 hover:text-moss">Services</a>
            <a href="#story" className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 hover:text-moss">Dustin</a>
            <a href="#voices" className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 hover:text-moss">Voices</a>
            <a href="#call" className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 hover:text-moss">Call</a>
          </nav>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-canvas"
          >
            {PHONE_RAW}
          </a>
        </div>
      </header>

      <section id="top" className="relative">
        <div className="mx-auto grid max-w-6xl grid-cols-12 gap-10 px-6 py-20 md:px-10 md:py-28 lg:py-36">
          <div className="col-span-12 lg:col-span-10 lg:col-start-1">
            <p className="rise font-mono text-[11px] uppercase tracking-[0.28em] text-moss">
              Fresno, California · Est. along the Valley
            </p>
            <h1 className="rise rise-1 mt-6 font-display text-[3.5rem] font-medium leading-[0.95] tracking-[-0.015em] text-ink md:text-[6.5rem] lg:text-[8rem]">
              A yard kept simple.
              <br />
              <span className="italic font-normal text-moss">A price kept fair.</span>
            </h1>
            <p className="rise rise-2 mt-10 max-w-2xl font-sans text-lg leading-relaxed text-ink/80 md:text-xl">
              Grizzly Lawn Service is Dustin. One truck, one mower, one phone. Weekly mowing, big one-off cleanups, the
              edges done cleanly — and a quote the same day you call.
            </p>
            <div className="rise rise-2 mt-10 flex flex-wrap items-center gap-4">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-3 bg-ink px-7 py-4 font-mono text-xs uppercase tracking-[0.2em] text-canvas transition-transform active:scale-[0.97]"
              >
                Call {PHONE_RAW}
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-3 border border-ink/30 px-7 py-4 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:border-ink"
              >
                What Dustin does
              </a>
            </div>
          </div>
        </div>
        <div className="stripe-lawn h-6 w-full" aria-hidden />
      </section>

      <section className="border-b border-rule bg-linen/60">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-rule border-b border-t border-rule bg-canvas md:grid-cols-4">
          {why.map((s) => (
            <div key={s.label} className="px-6 py-8 md:px-8 md:py-10">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss">{s.label}</dt>
              <dd className="mt-3 font-display text-4xl font-medium leading-none text-ink md:text-5xl">
                {s.value}
              </dd>
              <p className="mt-3 font-sans text-xs uppercase tracking-[0.12em] text-ink/55">{s.sub}</p>
            </div>
          ))}
        </dl>
      </section>

      <section id="services" className="border-b border-rule">
        <div className="mx-auto grid max-w-6xl grid-cols-12 gap-10 px-6 py-24 md:px-10 md:py-32">
          <div className="col-span-12 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-moss">Services</p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[0.95] tracking-tight text-ink md:text-6xl">
              Four
              <br />
              <span className="italic text-moss">honest ways</span>
              <br />
              to call it done.
            </h2>
          </div>

          <ol className="col-span-12 lg:col-span-8">
            {services.map((s) => (
              <li key={s.roman} className="group grid grid-cols-12 items-start gap-6 border-t border-rule py-10 first:border-t-0 last:border-b last:border-rule">
                <span className="col-span-2 font-display text-5xl font-medium leading-none text-clay md:text-6xl">
                  {s.roman}
                </span>
                <div className="col-span-10">
                  <h3 className="font-display text-2xl font-medium leading-tight text-ink md:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-ink/80">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="story" className="border-b border-rule bg-ink text-canvas">
        <div className="mx-auto grid max-w-6xl grid-cols-12 gap-10 px-6 py-28 md:px-10 md:py-36">
          <div className="col-span-12 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-sun">A note about Dustin</p>
            <h2 className="mt-5 font-display text-5xl font-medium italic leading-[0.95] tracking-tight text-canvas md:text-[5.5rem]">
              The guy
              <br />
              with the grizzly
              <br />
              on the truck.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <p className="font-display text-2xl italic leading-snug text-canvas md:text-[30px] md:leading-[1.25]">
              Dustin took over the mowing on the day he quit working for someone else. He answers the phone, quotes the
              yard, does the work, and rings back when it's done. That's the shop.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-10 border-t border-canvas/20 pt-10">
              <div>
                <p className="font-display text-5xl font-medium text-sun">4.6★</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/70">9 reviews</p>
              </div>
              <div>
                <p className="font-display text-5xl font-medium text-sun">1</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/70">Phone rings him</p>
              </div>
              <div>
                <p className="font-display text-5xl font-medium text-sun">24/7</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/70">Schedule by text or call</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="voices" className="border-b border-rule">
        <div className="mx-auto grid max-w-6xl grid-cols-12 gap-12 px-6 py-24 md:px-10 md:py-32">
          <div className="col-span-12 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-moss">Voices</p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[0.95] tracking-tight md:text-6xl">
              What the
              <br />
              <span className="italic text-moss">neighbors said.</span>
            </h2>
            <p className="mt-5 max-w-sm font-sans text-[15px] leading-relaxed text-ink/70">
              Two of the nine. Both 5-star. Both from customers who remembered Dustin's name a year later.
            </p>
          </div>

          <ul className="col-span-12 lg:col-span-8">
            {testimonials.map((t, i) => (
              <li key={i} className="border-t border-rule py-10 first:border-t-0">
                <p className="font-display text-3xl italic leading-snug text-ink md:text-[2.25rem] md:leading-[1.2]">
                  <span className="text-clay">“</span>
                  {t.quote}
                  <span className="text-clay">”</span>
                </p>
                <div className="mt-6 flex items-baseline justify-between">
                  <span className="font-sans text-sm font-semibold text-ink">— {t.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss/80">{t.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="call" className="border-b border-rule bg-linen/60">
        <div className="mx-auto grid max-w-6xl grid-cols-12 gap-12 px-6 py-24 md:px-10 md:py-32">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-moss">Call</p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[0.9] tracking-tight md:text-7xl">
              Two rings,
              <br />
              <span className="italic text-moss">then Dustin.</span>
            </h2>
            <a
              href={PHONE_HREF}
              className="mt-10 inline-flex items-center gap-4 border-b border-ink pb-3 font-display text-5xl text-ink transition-colors hover:text-moss md:text-7xl"
            >
              <LeafSvg className="h-10 w-10 text-grass md:h-12 md:w-12" />
              {PHONE_RAW}
            </a>
            <p className="mt-8 max-w-xl font-sans text-[17px] leading-relaxed text-ink/75">
              No job too small. No quote without seeing it. Text works too — most estimates come back the same day you
              send a photo of the yard.
            </p>
          </div>

          <aside className="col-span-12 lg:col-span-5">
            <div className="border border-ink/15 bg-canvas p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-moss">Hours</p>
              <ul className="mt-4 divide-y divide-rule border-t border-b border-rule">
                {hours.map(([d, h]) => (
                  <li key={d} className="flex items-baseline justify-between py-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/80">{d}</span>
                    <span className="font-display text-lg italic text-ink">{h}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-moss">Serves</p>
              <p className="mt-2 font-display text-2xl italic leading-tight text-ink">
                Fresno · Clovis · Sanger · the Central Valley
              </p>
              <div className="grass-band mt-6 h-14 w-full" aria-hidden />
            </div>
          </aside>
        </div>
      </section>

      <footer className="bg-ink text-canvas">
        <div className="mx-auto grid max-w-6xl grid-cols-12 gap-8 px-6 py-14 md:px-10">
          <div className="col-span-12 md:col-span-6">
            <p className="font-display text-3xl italic text-canvas">Grizzly Lawn Service</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-sun">
              Fresno · owner-operated · fair pricing
            </p>
            <p className="mt-6 max-w-sm font-sans text-[15px] leading-relaxed text-canvas/75">
              Mowing, cleanup, weed removal, the small things a yard needs done weekly. Dustin runs the mower and
              answers the phone.
            </p>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sun/80">Call · Text</p>
            <a href={PHONE_HREF} className="mt-2 block text-lg font-semibold hover:text-sun">{PHONE_RAW}</a>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sun/80">Service area</p>
            <p className="mt-2 text-[15px] text-canvas/85">Fresno · Central Valley · CA</p>
          </div>
        </div>
        <div className="border-t border-canvas/10">
          <p className="mx-auto max-w-6xl px-6 py-5 font-mono text-[10px] uppercase tracking-[0.22em] text-canvas/55 md:px-10">
            © Grizzly Lawn Service · Fresno · The yard gets mowed. The price stays fair.
          </p>
        </div>
      </footer>
    </main>
  );
}
