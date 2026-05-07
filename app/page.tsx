import Link from "next/link";
import { JsonLd } from "./components/json-ld";
import { FaqAccordion } from "./components/faq-accordion";
import { ServiceCard } from "./components/service-card";

const PHONE_DISPLAY = "(559) 441-1883";
const PHONE_TEL = "+15594411883";
const ADDRESS = "1015 N Blackstone Ave, Fresno, CA 93701";
const HOURS = "Mon–Fri · 9:00–18:00";

const SERVICES = [
  {
    no: "01",
    name: "Diagnostics",
    detail:
      "If something feels off, we read the codes, drive it, and tell you what we found. We will not recommend work your car does not need — that is the rule customers keep coming back for.",
    tags: ["Foreign", "Domestic", "Drivability"],
  },
  {
    no: "02",
    name: "Brake service",
    detail:
      "Pad and rotor replacement, full caliper rebuilds, lines, ABS sensors. We quote what the job actually costs and finish it the same day when the parts are on the shelf.",
    tags: ["Pads", "Rotors", "Calipers"],
  },
  {
    no: "03",
    name: "Motor swaps & rebuilds",
    detail:
      "When the factory replacement makes sense, we do the engine swap. When the rebuild is the better call, we say so. Same for transmissions — the right answer, not the easier one.",
    tags: ["Engine", "Transmission"],
  },
  {
    no: "04",
    name: "Routine maintenance",
    detail:
      "Oil changes, tire rotation and balance, fluid services, belts and hoses, batteries, alignment checks. The work that keeps a car out of the shop for the big things.",
    tags: ["Oil", "Tires", "Fluids"],
  },
];

const PROCESS = [
  {
    no: "01",
    title: "Phone or walk-in",
    body:
      "Tell us what is happening. Noise, smell, light on the dash, the way it feels at speed. We listen first.",
  },
  {
    no: "02",
    title: "Honest diagnosis",
    body:
      "We test, we drive it, and we tell you what we found. If we are not sure, we say so. We will never invent a problem.",
  },
  {
    no: "03",
    title: "Plain-English quote",
    body:
      "Parts and labor in writing before we touch a wrench. If the bill is going to move, we call you first.",
  },
  {
    no: "04",
    title: "Same-day where we can",
    body:
      "Brakes, fluids, most diagnostics — same day. Bigger jobs, we tell you the real timeline up front.",
  },
  {
    no: "05",
    title: "We stand behind it",
    body:
      "If something is not right after we hand back the keys, you bring it back. We do not argue about good work.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Rudy will not ask you to do something for your car if it is not needed. Fast service, very fair prices, treats customers and their vehicles like family.",
    context: "Repeat customer · multi-year",
  },
  {
    quote:
      "Family has used Danian's for years across multiple cars. Always honest, never tries to upsell. We trust them with everything.",
    context: "Multi-vehicle household",
  },
  {
    quote:
      "Quoted half what another Fresno shop wanted for the same brake job. Done same-day. No surprises on the bill.",
    context: "Brake service",
  },
  {
    quote:
      "Skilled work on both foreign and domestic. The kind of mechanic you tell your mom and your neighbor about.",
    context: "Foreign + domestic",
  },
];

const FAQ = [
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome and we keep room in the schedule for them. For longer jobs (motor swaps, transmissions, anything that needs the bay overnight) call ahead so we can have parts on the shelf when you arrive.",
  },
  {
    q: "Foreign or domestic — does it matter to you?",
    a: "We work on both, every day. Toyota, Honda, Ford, Chevy, BMW, Mercedes, the older Volvos and Subarus that everyone else turned away. Twenty-one years on Blackstone has put almost every nameplate through this shop.",
  },
  {
    q: "Will you tell me what is wrong before you charge me?",
    a: "Always. We do a real diagnosis, write the parts and labor down, and you approve the work before we start. If we open something up and find more, we stop and call before we keep going.",
  },
  {
    q: "How are your prices compared to the dealership?",
    a: "Most jobs are meaningfully less than the dealer rate, and we use OE-quality parts. Brake jobs in particular tend to come in around half what some shops in Fresno are quoting.",
  },
  {
    q: "Do you guarantee your work?",
    a: "Yes. If a repair we did is not holding, you bring it back and we make it right. We have customers from 2005 still on the books because we do not argue about good work.",
  },
  {
    q: "What areas do you serve?",
    a: "Fresno, Clovis, Tower District, Old Fig Garden, and most of the surrounding county. The shop is on Blackstone — easy to reach from anywhere in town.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AutoRepair",
          name: "Danian's Auto Repair",
          telephone: PHONE_DISPLAY,
          address: {
            "@type": "PostalAddress",
            streetAddress: "1015 N Blackstone Ave",
            addressLocality: "Fresno",
            addressRegion: "CA",
            postalCode: "93701",
            addressCountry: "US",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "208",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "09:00",
              closes: "18:00",
            },
          ],
          priceRange: "$$",
          areaServed: ["Fresno", "Clovis", "Tower District", "Old Fig Garden"],
        }}
      />

      <Header />

      <main className="flex-1">
        <section
          id="top"
          className="relative border-b border-rule"
          aria-label="Introduction"
        >
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 pt-16 pb-20 lg:pt-28 lg:pb-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              <div className="lg:col-span-8 dan-fade">
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-mute mb-8">
                  <span className="inline-flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-workshop" />
                    Open Mon–Fri · 1015 N Blackstone Ave · Fresno
                  </span>
                </p>
                <h1 className="font-display font-extrabold tracking-[-0.035em] text-[clamp(3rem,9.5vw,9.5rem)] leading-[0.88]">
                  Honest{" "}
                  <span className="dan-rotate-bay text-workshop-deep">
                    <span>brakes.</span>
                    <span>diagnostics.</span>
                    <span>motor work.</span>
                    <span>brakes.</span>
                  </span>
                  <br />
                  <span className="text-ink">A mechanic that tells you the truth.</span>
                </h1>
                <p className="max-w-[58ch] mt-10 text-lg lg:text-xl leading-relaxed text-ink-soft">
                  Danian&rsquo;s Auto Repair has been on the Blackstone corridor since 2005.
                  Foreign and domestic, family-run, and known across Fresno for one thing —
                  Rudy will not ask you to do something for your car if it is not needed.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="group inline-flex items-center gap-3 bg-ink text-bg px-6 py-4 font-mono text-sm tracking-wider uppercase transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-workshop-deep hover:text-bg"
                  >
                    Call {PHONE_DISPLAY}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="square"
                      />
                    </svg>
                  </a>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-3 border border-ink px-6 py-4 font-mono text-sm tracking-wider uppercase transition-colors hover:bg-ink hover:text-bg"
                  >
                    Get directions
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-rule">
                <dl className="grid grid-cols-2 lg:grid-cols-1 gap-y-8 gap-x-6">
                  <Stat label="Star rating" value="4.9" sub="across 208 reviews" />
                  <Stat label="On Blackstone since" value="2005" sub="21 years and counting" />
                  <Stat label="Vehicles we touch" value="Foreign + Domestic" sub="Toyota → BMW → Ford" />
                  <Stat label="Bay hours" value="Mon–Fri" sub="9:00 – 18:00" />
                </dl>
                <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-mute">
                  Coffee is fresh. Waiting room is honest.
                </p>
              </aside>
            </div>
          </div>

          <div className="absolute top-0 right-0 hidden lg:block p-6 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-mute">
            Bay 01 — Fresno, CA
          </div>
        </section>

        <section
          aria-label="Customer rating"
          className="border-b border-rule bg-bg"
        >
          <div className="overflow-hidden">
            <div className="dan-marquee whitespace-nowrap py-6 flex gap-12 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
              {Array.from({ length: 2 }).flatMap((_, j) =>
                [
                  "★ ★ ★ ★ ★",
                  "4.9 across 208 verified Google reviews",
                  "Family-owned since 2005",
                  "Foreign · Domestic · Diesel · EV-aware",
                  "Same-day service most jobs",
                  "★ ★ ★ ★ ★",
                  "Fresno · Clovis · Tower District · Old Fig",
                  "Honest pricing in writing",
                ].map((s, i) => (
                  <span key={`${j}-${i}`} className="flex items-center gap-3">
                    <span>{s}</span>
                    <span aria-hidden className="text-workshop">◆</span>
                  </span>
                ))
              )}
            </div>
          </div>
        </section>

        <section
          id="services"
          aria-label="Services"
          className="border-b border-rule"
        >
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-workshop-deep">
                  / 01 · The work
                </p>
                <h2 className="mt-4 font-display font-bold tracking-[-0.025em] text-5xl lg:text-6xl leading-[0.95]">
                  Foreign and domestic, end-to-end.
                </h2>
              </div>
              <div className="lg:col-span-7 lg:col-start-6 self-end">
                <p className="text-lg leading-relaxed text-ink-soft max-w-[60ch]">
                  Twenty-one years on Blackstone is enough time to put almost every
                  nameplate through this shop. We diagnose what is actually wrong, quote in
                  writing, and finish the job same-day where the parts allow. The list
                  below is a portion of what comes through the bays each week.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-rule border border-rule">
              {SERVICES.map((s) => (
                <ServiceCard key={s.no} {...s} />
              ))}
            </div>
          </div>
        </section>

        <section
          aria-label="Customer voice"
          className="bg-ink text-bg border-y border-ink"
        >
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-28 lg:py-40">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-workshop">
              / Heard at the counter
            </p>
            <blockquote className="mt-10">
              <p className="font-display tracking-[-0.02em] text-[clamp(2.4rem,5.5vw,5.5rem)] leading-[1.02] font-light">
                <span className="text-workshop">&ldquo;</span>Rudy will not ask you
                to do something for your car if it is not needed. Fast service,
                very fair prices, treats customers and their vehicles like
                family.<span className="text-workshop">&rdquo;</span>
              </p>
            </blockquote>
            <footer className="mt-12 flex flex-wrap items-baseline gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.25em] text-bg/60">
              <span>— a Danian&rsquo;s customer, on Google</span>
              <span aria-hidden>◆</span>
              <span>One of 208 verified reviews</span>
            </footer>
          </div>
        </section>

        <section
          id="process"
          aria-label="How we work"
          className="border-b border-rule bg-bg-alt"
        >
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-36">
            <div className="mb-16">
              <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-workshop-deep">
                / 02 · How a visit works
              </p>
              <h2 className="mt-4 font-display font-bold tracking-[-0.025em] text-5xl lg:text-6xl leading-[0.95] max-w-[18ch]">
                Five steps. No surprises on the bill.
              </h2>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 lg:divide-x lg:divide-rule">
              {PROCESS.map((p) => (
                <li
                  key={p.no}
                  className="lg:px-8 first:lg:pl-0 last:lg:pr-0 relative pt-6 lg:pt-0"
                >
                  <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-ink-mute">
                    Step {p.no}
                  </span>
                  <h3 className="mt-3 font-display font-bold text-2xl lg:text-3xl tracking-[-0.02em] leading-[1.05]">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                    {p.body}
                  </p>
                  <span
                    aria-hidden
                    className="absolute -top-1 left-0 w-4 h-px bg-workshop"
                  />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-label="Customer stories"
          id="reviews"
          className="border-b border-rule"
        >
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-36">
            <div className="flex flex-wrap items-end justify-between gap-8 mb-14">
              <div>
                <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-workshop-deep">
                  / 03 · From the customers
                </p>
                <h2 className="mt-4 font-display font-bold tracking-[-0.025em] text-5xl lg:text-6xl leading-[0.95] max-w-[20ch]">
                  Twenty-one years of repeat customers, in their words.
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-mute">
                4.9 / 5 · 208 verified
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <figure
                  key={i}
                  className="border border-rule bg-bg p-8 lg:p-10 flex flex-col justify-between gap-10 transition-colors duration-200 hover:bg-bg-alt"
                >
                  <blockquote className="font-display text-2xl lg:text-[1.7rem] leading-[1.25] tracking-[-0.012em] text-ink">
                    <span className="text-workshop">&ldquo;</span>
                    {t.quote}
                    <span className="text-workshop">&rdquo;</span>
                  </blockquote>
                  <figcaption className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-ink-mute">
                    <span>{t.context}</span>
                    <span aria-hidden className="text-workshop">★★★★★</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-label="What we stand for"
          className="bg-bg-alt border-b border-rule"
        >
          <div className="mx-auto max-w-[1100px] px-6 lg:px-12 py-24 lg:py-36">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-workshop-deep">
              / 04 · The shop&rsquo;s rules
            </p>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
              <h2 className="lg:col-span-5 font-display font-bold tracking-[-0.025em] text-4xl lg:text-5xl leading-[0.98]">
                We do the right work, write down the price, and stand behind it.
              </h2>
              <div className="lg:col-span-7 space-y-6 text-[17px] leading-relaxed text-ink-soft">
                <p>
                  The reason customers come back, year after year, is not
                  complicated. We diagnose what is actually wrong with the car.
                  We tell you what it costs in writing before we start. If we
                  open something up and find more, we stop and call before we
                  keep going.
                </p>
                <p>
                  We will not invent work that does not need to happen. We will
                  not pad a brake job with parts that are not worn. If a fluid
                  flush can wait another twenty thousand miles, we will say so
                  out loud. The shop has been on Blackstone since 2005 because
                  we treat your car the way we want our own treated.
                </p>
                <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-ink pt-4 border-t border-rule">
                  — Rudy &amp; the Danian&rsquo;s crew
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="faq"
          aria-label="Frequently asked"
          className="border-b border-rule"
        >
          <div className="mx-auto max-w-[1100px] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-workshop-deep">
                  / 05 · Before you call
                </p>
                <h2 className="mt-4 font-display font-bold tracking-[-0.025em] text-5xl lg:text-6xl leading-[0.95]">
                  Questions, answered.
                </h2>
                <p className="mt-6 text-ink-soft text-[15px] leading-relaxed">
                  If your question is not here, the phone is the fastest way to
                  get a real answer. We pick up at{" "}
                  <a
                    className="underline decoration-workshop decoration-2 underline-offset-4 hover:text-ink"
                    href={`tel:${PHONE_TEL}`}
                  >
                    {PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </div>
              <div className="lg:col-span-7">
                <FaqAccordion items={FAQ} />
              </div>
            </div>
          </div>
        </section>

        <section id="contact" aria-label="Visit Danian's" className="bg-bg">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-workshop-deep">
                  / 06 · Visit the shop
                </p>
                <h2 className="mt-4 font-display font-bold tracking-[-0.025em] text-[clamp(3rem,8vw,7.5rem)] leading-[0.9]">
                  Stop by Bay 01.
                </h2>
                <p className="mt-8 text-lg text-ink-soft max-w-[50ch]">
                  We are on Blackstone, between Olive and McKinley. Pull in,
                  describe the noise or the light, and we&rsquo;ll go from
                  there. Walk-ins welcome. The phone is faster for big jobs.
                </p>

                <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
                  <ContactBlock label="Phone" value={PHONE_DISPLAY} href={`tel:${PHONE_TEL}`} primary />
                  <ContactBlock label="Hours" value={HOURS} sub="Pacific Time · Closed weekends" />
                  <ContactBlock label="Address" value={ADDRESS} />
                  <ContactBlock
                    label="Service area"
                    value="Fresno · Clovis"
                    sub="Tower District · Old Fig Garden"
                  />
                </dl>

                <div className="mt-12 flex flex-wrap gap-3">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="inline-flex items-center gap-3 bg-ink text-bg px-6 py-4 font-mono text-sm tracking-wider uppercase transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-workshop-deep"
                  >
                    Call now — {PHONE_DISPLAY}
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Danian%27s+Auto+Repair+Fresno"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 border border-ink px-6 py-4 font-mono text-sm tracking-wider uppercase transition-colors hover:bg-ink hover:text-bg"
                  >
                    Get directions
                  </a>
                  <a
                    href="https://www.facebook.com/p/Danians-Auto-Repair-100066623539967/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 border border-rule px-6 py-4 font-mono text-sm tracking-wider uppercase text-ink-soft transition-colors hover:border-ink hover:text-ink"
                  >
                    Facebook
                  </a>
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="aspect-[4/5] w-full border border-ink bg-ink text-bg p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-workshop">
                      Bay 01 — N Blackstone
                    </p>
                    <p className="mt-6 font-display font-bold tracking-[-0.02em] text-3xl lg:text-4xl leading-[1.05]">
                      1015 N&nbsp;Blackstone Ave
                      <br />
                      Fresno, CA 93701
                    </p>
                  </div>
                  <div>
                    <div className="flex items-end justify-between gap-6 border-t border-bg/20 pt-8">
                      <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-bg/50">
                        Star rating
                      </span>
                      <span className="font-display font-bold tracking-tighter text-6xl lg:text-7xl text-workshop">
                        4.9
                      </span>
                    </div>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bg/50">
                      across 208 verified Google reviews · since 2005
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-bg/85 border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 h-16 flex items-center justify-between">
        <Link href="#top" className="font-display font-extrabold tracking-[-0.02em] text-lg flex items-center gap-2">
          <span className="size-2 rounded-full bg-workshop" />
          Danian&rsquo;s
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-ink-mute font-normal hidden sm:inline">
            / Auto Repair · Fresno
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft">
          <a href="#services" className="hover:text-ink">Services</a>
          <a href="#process" className="hover:text-ink">Process</a>
          <a href="#reviews" className="hover:text-ink">Reviews</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
          <a href="#contact" className="hover:text-ink">Visit</a>
        </nav>
        <a
          href={`tel:${PHONE_TEL}`}
          className="font-mono text-[11px] uppercase tracking-[0.18em] bg-ink text-bg px-4 py-2.5 hover:bg-workshop-deep transition-colors"
        >
          (559) 441-1883
        </a>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-bg">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display font-extrabold text-3xl tracking-[-0.02em]">
              Danian&rsquo;s Auto Repair
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-bg/60">
              Fresno&rsquo;s honest family mechanic · since 2005
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bg/40">Visit</p>
            <p className="mt-3 leading-relaxed">
              1015 N Blackstone Ave
              <br />
              Fresno, CA 93701
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bg/40">Hours</p>
            <p className="mt-3 leading-relaxed">
              Mon–Fri
              <br />
              9:00 – 18:00
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bg/40">Phone</p>
            <a href={`tel:${PHONE_TEL}`} className="mt-3 block font-display text-xl tracking-tight hover:text-workshop">
              (559) 441-1883
            </a>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-bg/15 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-bg/40">
          <span>© {new Date().getFullYear()} Danian&rsquo;s Auto Repair</span>
          <span>Family-owned · 4.9★ · 208 reviews · Fresno, CA</span>
        </div>
      </div>
    </footer>
  );
}

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-mute">
        {label}
      </dt>
      <dd className="mt-2 font-display font-bold tracking-[-0.025em] text-3xl lg:text-4xl text-ink">
        {value}
      </dd>
      <p className="mt-1 text-[12px] text-ink-mute">{sub}</p>
    </div>
  );
}

function ContactBlock({
  label,
  value,
  sub,
  href,
  primary,
}: {
  label: string;
  value: string;
  sub?: string;
  href?: string;
  primary?: boolean;
}) {
  const content = (
    <>
      <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-mute">
        {label}
      </dt>
      <dd
        className={`mt-2 font-display tracking-[-0.02em] ${
          primary
            ? "font-extrabold text-3xl lg:text-4xl"
            : "font-bold text-xl lg:text-2xl"
        }`}
      >
        {value}
      </dd>
      {sub && <p className="mt-1 text-sm text-ink-mute">{sub}</p>}
    </>
  );
  return href ? (
    <a href={href} className="block group hover:text-workshop-deep transition-colors">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}
