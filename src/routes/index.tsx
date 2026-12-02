import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import heroImg from "../assets/doctor-hero.jpg";
import { Arrow, DOCTORS, ICONS, PageIcon, SearchIcon, TREATMENTS, matches } from "../components/vitacore/data";
import { Reveal, SiteFooter, SiteHeader, SubmittedDialog } from "../components/vitacore/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VitaCore — Find care for what's holding you back" },
      { name: "description", content: "Dedicated pages for back pain, women's health and joint care — each explaining who it helps, what to expect, and which specialist can help." },
      { property: "og:title", content: "VitaCore — Care that starts with your search" },
      { property: "og:description", content: "Explore clear, dedicated pages for the conditions and treatments you're looking for." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const [concern, setConcern] = useState(TREATMENTS[0]!.title);
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);
  const visible = useMemo(() => TREATMENTS.filter((t) => matches(t, query)), [query]);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate({ to: "/find-specialist", search: { q: query.trim() } });
  };
  const onBook = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => toast.success("Appointment confirmed", { description: `${concern} consultation · we'll be in touch with your time (demo).` }), 2200);
  };

  return (
    <div id="top" className="overflow-x-clip">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>

      <SiteHeader />

      <main id="main">
        {/* HERO */}
        <section aria-labelledby="hero-title" className="mx-auto grid max-w-[1440px] gap-10 px-5 pt-6 md:px-10 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:pt-4 xl:px-16">
          <div className="flex flex-col justify-center lg:pb-4">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-sage px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.12em] text-primary">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />CARE THAT STARTS WITH YOUR SEARCH
            </p>
            <h1 id="hero-title" className="mt-6 text-[42px] font-extrabold leading-[1.02] tracking-[-0.035em] text-primary sm:text-[54px] xl:text-[62px]">
              Find care for <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-accent">what’s holding</span> you back.
            </h1>
            <p className="mt-5 max-w-[470px] text-[17px] leading-relaxed text-muted-foreground">
              Explore clear, dedicated pages for the conditions and treatments you’re looking for — then connect with the right specialist.
            </p>

            <form role="search" onSubmit={onSearch} className="mt-8 max-w-[540px]">
              <label htmlFor="concern" className="sr-only">What would you like help with?</label>
              <div className="flex items-center gap-2 rounded-[22px] border border-input bg-card p-2 pl-5 shadow-soft transition focus-within:border-accent">
                <span className="text-primary"><SearchIcon /></span>
                <input id="concern" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What would you like help with?" autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent py-3 text-[15.5px] text-foreground outline-hidden placeholder:text-muted-foreground/80" aria-describedby="search-status" />
                <button type="submit" className="group inline-flex shrink-0 items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:px-5">
                  <span className="hidden sm:inline">Find a specialist</span><span className="sm:hidden">Search</span> <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
              <p id="search-status" className="sr-only" aria-live="polite">
                {query.trim() ? `${visible.length} matching treatment ${visible.length === 1 ? "page" : "pages"}` : ""}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[13px] font-medium text-muted-foreground">Popular:</span>
                {[["Back pain", "back"], ["Women’s health", "women"], ["Joint & mobility", "joint"]].map(([l, q]) => (
                  <button key={l} type="button" onClick={() => navigate({ to: "/find-specialist", search: { q: q! } })} 
                    className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] font-semibold text-primary transition hover:border-accent hover:bg-sage aria-pressed:border-accent aria-pressed:bg-sage">
                    {l}
                  </button>
                ))}
              </div>
            </form>
            <a href="#treatments" className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">Explore all treatments <Arrow /></a>
          </div>

          {/* hero image */}
          <div className="relative">
            <div className="relative h-[440px] overflow-hidden rounded-[28px] bg-sage sm:h-[540px] lg:h-[556px]">
              <img src={heroImg} alt="Dr. Maya Rahman standing in a bright consultation room" width={1024} height={1280} fetchPriority="high" className="size-full object-cover object-[50%_22%]" />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/15 via-transparent to-transparent" aria-hidden="true" />
            </div>
            {/* doctor card */}
            <a href="#doctors" className="absolute left-3 top-6 flex items-center gap-3 rounded-2xl border border-border/70 bg-card/95 p-2.5 pr-5 shadow-float backdrop-blur-sm transition hover:-translate-y-0.5 sm:-left-8 sm:top-10">
              <img src={heroImg} alt="" width={44} height={44} className="size-11 rounded-xl object-cover object-[50%_14%]" />
              <span>
                <span className="block text-[14px] font-bold text-foreground">Dr. Maya Rahman</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-muted-foreground"><span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />Musculoskeletal care</span>
              </span>
            </a>
            {/* care pathways */}
            <div className="absolute bottom-4 right-3 w-[240px] rounded-[20px] border border-border/70 bg-card/95 p-4 shadow-float backdrop-blur-sm sm:-right-4 sm:bottom-8 xl:-right-6">
              <p className="text-[11px] font-bold tracking-[0.12em] text-muted-foreground">CARE PATHWAYS</p>
              <ul className="mt-2.5 grid gap-1.5">
                {TREATMENTS.slice(0, 2).map((t) => {
                  const I = ICONS[t.id]!;
                  return (
                    <li key={t.id}>
                      <Link to="/care/$treatmentId" params={{ treatmentId: t.id }} className="group flex items-center gap-3 rounded-xl bg-muted px-2.5 py-2 transition hover:bg-sage">
                        <span className={`grid size-8 place-items-center rounded-lg ${t.tone} text-primary`}><I /></span>
                        <span className="flex-1 text-[13.5px] font-semibold text-foreground">{t.title}</span>
                        <Arrow className="size-4 text-primary transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* DISCOVERY STRIP */}
        <Reveal as="section" id="discover" className="mx-auto mt-16 max-w-[1440px] scroll-mt-6 px-5 md:px-10 lg:mt-10 xl:px-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11.5px] font-bold tracking-[0.14em] text-accent">START WITH WHAT YOU’RE FEELING</p>
              <h2 id="discover-title" className="mt-2 text-[28px] font-extrabold tracking-[-0.03em] text-primary sm:text-[32px]">The right information, for your concern.</h2>
            </div>
            {query.trim() && (
              <button onClick={() => setQuery("")} className="w-fit text-sm font-semibold text-primary underline underline-offset-4">
                Showing results for “{query}” · Clear
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_0.95fr]">
            {visible.map((t) => {
              const I = ICONS[t.id]!;
              return (
                <article key={t.id} className="group relative flex overflow-hidden rounded-[22px] border border-border bg-card transition hover:-translate-y-0.5 hover:shadow-soft">
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between">
                      <span className={`grid size-9 place-items-center rounded-xl ${t.tone} text-primary`}><I /></span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"><PageIcon />Dedicated care page</span>
                    </div>
                    <h3 className="mt-4 text-[19px] font-bold tracking-tight text-foreground">{t.title}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{t.body}</p>
                    <div className={`mt-4 h-[84px] overflow-hidden rounded-2xl ${t.tone}`}>
                      <img src={t.img} alt="" loading="lazy" width={944} height={704} className="size-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                    </div>
                    <Link to="/care/$treatmentId" params={{ treatmentId: t.id }} className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary after:absolute after:inset-0 after:content-['']">
                      {t.cta} <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
            {visible.length === 0 && (
              <div className="rounded-[22px] border border-dashed border-input bg-card p-6 md:col-span-2 xl:col-span-3">
                <p className="font-bold text-foreground">No dedicated page yet for “{query}”.</p>
                <p className="mt-1 text-sm text-muted-foreground">Try “back”, “knee” or “women’s health” — or <a href="#book" className="font-semibold text-primary underline">book a general consultation</a>.</p>
              </div>
            )}

            {/* doctor directory cue */}
            <aside aria-labelledby="meet-title" className="flex flex-col rounded-[22px] bg-primary p-5 text-primary-foreground md:col-span-2 xl:col-span-1">
              <h3 id="meet-title" className="text-[19px] font-bold leading-snug tracking-tight">Meet the people <span className="font-serif text-[1.15em] font-normal italic text-accent">behind</span> your care</h3>
              <ul className="mt-3 grid flex-1 content-start gap-2 sm:grid-cols-2 xl:grid-cols-1">
                {DOCTORS.map((d) => (
                  <li key={d.name} className="flex items-center gap-3 rounded-2xl bg-primary-foreground/8 p-2.5">
                    <img src={d.img} alt={`Portrait of ${d.name}`} loading="lazy" width={48} height={48} className="size-12 shrink-0 rounded-xl object-cover" style={{ objectPosition: d.pos }} />
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-bold">{d.name}</p>
                      <p className="truncate text-[12.5px] text-primary-foreground/70">{d.specialty}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[12px] leading-snug text-primary-foreground/60">Every treatment page links to the specialist who can help.</p>
              <a href="#doctors" className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-accent hover:underline">View all doctors <Arrow /></a>
            </aside>
          </div>
        </Reveal>

        {/* TREATMENT PAGES */}
        <Reveal as="section" id="treatments" className="mx-auto mt-28 max-w-[1440px] scroll-mt-6 px-5 md:px-10 xl:px-16">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-[11.5px] font-bold tracking-[0.14em] text-accent">TREATMENT DIRECTORY</p>
              <h2 id="treat-title" className="mt-2 text-[34px] font-extrabold leading-tight tracking-[-0.03em] text-primary sm:text-[42px]">One concern. <span className="font-serif font-normal italic text-accent">One clear page.</span></h2>
            </div>
            <p className="max-w-[560px] text-[16px] leading-relaxed text-muted-foreground lg:justify-self-end">Every page answers the same questions — who it helps, what happens at your first visit, and who you’ll see — so you can arrive from a search and know exactly where you are.</p>
          </div>

          <div className="mt-10 grid gap-5">
            {TREATMENTS.map((t, i) => {
              const doc = DOCTORS.find((d) => d.name === t.doctor)!;
              return (
                <article id={`page-${t.id}`} key={t.id} aria-labelledby={`h-${t.id}`} className="grid scroll-mt-6 overflow-hidden rounded-[24px] border border-border bg-card lg:grid-cols-[300px_1fr_1fr_280px]">
                  <div className={`relative min-h-[180px] ${t.tone}`}>
                    <img src={t.img} alt="" loading="lazy" width={944} height={704} className="absolute inset-0 size-full object-cover" />
                    <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1 text-[11px] font-bold tracking-wide text-primary">/{t.id}</span>
                  </div>
                  <div className="p-6">
                    <p className="text-[12px] font-bold text-muted-foreground">0{i + 1} · Dedicated care page</p>
                    <h3 id={`h-${t.id}`} className="mt-1 text-[22px] font-bold tracking-tight text-primary">{t.title}</h3>
                    <p className="mt-4 text-[12px] font-bold tracking-[0.12em] text-muted-foreground">WHO IT HELPS</p>
                    <ul className="mt-2 grid gap-1.5 text-[14px] text-foreground">{t.helps.map((h) => <li key={h} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{h}</li>)}</ul>
                  </div>
                  <div className="border-t border-border p-6 lg:border-l lg:border-t-0">
                    <p className="text-[12px] font-bold tracking-[0.12em] text-muted-foreground">YOUR FIRST VISIT</p>
                    <ol className="mt-3 grid gap-2.5 text-[14px]">{t.firstVisit.map((f, n) => <li key={f} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-sage text-[11px] font-bold text-primary">{n + 1}</span>{f}</li>)}</ol>
                  </div>
                  <div className="flex flex-col gap-3 border-t border-border bg-muted p-6 lg:border-l lg:border-t-0">
                    <p className="text-[12px] font-bold tracking-[0.12em] text-muted-foreground">YOUR SPECIALIST</p>
                    <div className="flex items-center gap-3">
                      <img src={doc.img} alt="" loading="lazy" width={44} height={44} className="size-11 rounded-xl object-cover" style={{ objectPosition: doc.pos }} />
                      <div><p className="text-[14px] font-bold">{doc.name}</p><p className="text-[12.5px] text-muted-foreground">{doc.specialty}</p></div>
                    </div>
                    <Link to="/care/$treatmentId" params={{ treatmentId: t.id }} className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13.5px] font-semibold text-primary-foreground hover:bg-primary/90">Book for {t.title.toLowerCase()} <Arrow /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

        {/* HOW IT WORKS */}
        <Reveal as="section" id="how-it-works" className="mx-auto mt-28 max-w-[1440px] scroll-mt-6 px-5 md:px-10 xl:px-16">
          <div className="rounded-[28px] bg-sage p-6 sm:p-10 lg:p-14">
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-primary/70">HOW IT WORKS</p>
            <h2 id="how-title" className="mt-2 max-w-[640px] text-[32px] font-extrabold leading-tight tracking-[-0.03em] text-primary sm:text-[40px]">From a search to the right room.</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[["Search your concern", "Start with what you’re feeling, in your own words."], ["Read its dedicated page", "Who it helps, what to expect, and options explained plainly."], ["Meet your specialist", "Each page links to the clinician who focuses on it."], ["Book a consultation", "Choose a time that works — no pressure, no countdowns."]].map(([h, p], i) => (
                <li key={h} className="rounded-[20px] bg-card p-6">
                  <span className="font-serif text-[34px] italic leading-none text-accent">0{i + 1}</span>
                  <h3 className="mt-4 text-[17px] font-bold text-foreground">{h}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* DOCTORS */}
        <Reveal as="section" id="doctors" className="mx-auto mt-28 max-w-[1440px] scroll-mt-6 px-5 md:px-10 xl:px-16">
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-accent">OUR DOCTORS</p>
          <h2 id="doc-title" className="mt-2 text-[32px] font-extrabold tracking-[-0.03em] text-primary sm:text-[40px]">Meet the people behind your care</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {DOCTORS.map((d) => (
              <article key={d.name} className="grid overflow-hidden rounded-[24px] border border-border bg-card sm:grid-cols-[220px_1fr]">
                <img src={d.img} alt={`Portrait of ${d.name}`} loading="lazy" width={440} height={440} className="h-64 w-full object-cover sm:h-full" style={{ objectPosition: d.pos }} />
                <div className="flex flex-col p-6">
                  <h3 className="text-[20px] font-bold text-foreground">{d.name}</h3>
                  <p className="text-[14px] text-muted-foreground">{d.specialty}</p>
                  <p className="mt-5 text-[12px] font-bold tracking-[0.12em] text-muted-foreground">CARE PAGES</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {d.treats.map((id) => { const t = TREATMENTS.find((x) => x.id === id)!; return <li key={id}><Link to="/care/$treatmentId" params={{ treatmentId: id }} className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3 py-1.5 text-[13px] font-semibold text-primary hover:bg-sage-deep">{t.title} <Arrow className="size-3.5" /></Link></li>; })}
                  </ul>
                  <Link to="/book" search={{ doctor: d.id }} className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-primary hover:underline sm:mt-auto">Book with {d.name.split(" ").slice(0, 2).join(" ")} <Arrow /></Link>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[12.5px] text-muted-foreground">Illustrative profiles for a design concept.</p>
        </Reveal>

        {/* ABOUT + BOOK */}
        <Reveal as="section" className="mx-auto mt-28 grid max-w-[1440px] gap-5 px-5 md:px-10 lg:grid-cols-2 xl:px-16">
          <div id="about" className="scroll-mt-6 rounded-[24px] border border-border bg-card p-8 sm:p-10">
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-accent">ABOUT</p>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.03em] text-primary">Built around how people actually look for care.</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">Most people don’t search for a clinic by name — they search for what hurts, or what worries them. VitaCore is a design concept for a clinic website that meets patients at that moment, with honest, evidence-aware information and a clear path to a person who can help.</p>
            <div id="portal" className="mt-8 scroll-mt-6 rounded-2xl bg-muted p-5">
              <h3 className="font-bold text-foreground">Patient portal</h3>
              <p className="mt-1 text-[14px] text-muted-foreground">Existing patients would sign in here to view appointments and messages. Not active in this concept.</p>
            </div>
          </div>
          <div id="book" className="scroll-mt-6 rounded-[24px] bg-primary p-8 text-primary-foreground sm:p-10">
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-accent">BOOK A CONSULTATION</p>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.03em]">Tell us what you’d like help with.</h2>
            <form className="mt-6 grid gap-4" onSubmit={onBook}>
              <label className="grid gap-1.5 text-[13px] font-semibold">Your concern
                <select value={concern} onChange={(e) => setConcern(e.target.value)} className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-[15px] text-primary-foreground">
                  {TREATMENTS.map((t) => <option key={t.id} className="text-foreground">{t.title}</option>)}
                  <option className="text-foreground">Not sure yet</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-[13px] font-semibold">Name
                <input required value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3 text-[15px] placeholder:text-primary-foreground/50" placeholder="Your full name" />
              </label>
              <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-bold text-accent-foreground hover:brightness-105">Request a consultation <Arrow /></button>
              <p className="text-[12px] text-primary-foreground/60">Concept form — no data is sent.</p>
            </form>
            <SubmittedDialog open={done} onClose={() => setDone(false)} name={name} detail={`${concern} · consultation request`} />
          </div>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
