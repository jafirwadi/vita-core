import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Arrow, DOCTORS, ICONS, SearchIcon, TREATMENTS, doctorFor, matches } from "../components/vitacore/data";
import { Reveal, SiteFooter, SiteHeader } from "../components/vitacore/site";

export const Route = createFileRoute("/find-specialist")({
  validateSearch: (s: Record<string, unknown>): { q?: string | undefined } => ({ q: typeof s["q"] === "string" ? s["q"] : undefined }),
  head: () => ({ meta: [
    { title: "Find a specialist — VitaCore" },
    { name: "description", content: "Search your concern and find the VitaCore care page and specialist who can help." },
    { property: "og:title", content: "Find a specialist — VitaCore" },
    { property: "og:description", content: "Search your concern and find the right care page and specialist." },
  ] }),
  component: FindSpecialist,
});

function FindSpecialist() {
  const q = Route.useSearch().q ?? "";
  const navigate = Route.useNavigate();
  const [text, setText] = useState(q);
  const results = TREATMENTS.filter((t) => matches(t, q));
  const submit = (e: FormEvent) => { e.preventDefault(); navigate({ to: ".", search: { q: text.trim() } }); };

  return (
    <div className="overflow-x-clip">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pt-8 md:px-10 xl:px-16">
        <Reveal className="rounded-[28px] bg-sage p-6 sm:p-10 lg:p-14">
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-primary/70">FIND A SPECIALIST</p>
          <h1 className="mt-2 max-w-[720px] text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] text-primary sm:text-[48px]">
            {q ? <>Care for <span className="font-serif font-normal italic text-accent">“{q}”</span></> : <>What would you like <span className="font-serif font-normal italic text-accent">help</span> with?</>}
          </h1>
          <form role="search" onSubmit={submit} className="mt-8 max-w-[640px]">
            <label htmlFor="fs-q" className="sr-only">What would you like help with?</label>
            <div className="flex items-center gap-2 rounded-[22px] border border-input bg-card p-2 pl-5 shadow-soft focus-within:border-accent">
              <span className="text-primary"><SearchIcon /></span>
              <input id="fs-q" type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Try “knee”, “back” or “menopause”" className="min-w-0 flex-1 bg-transparent py-3 text-[15.5px] outline-hidden placeholder:text-muted-foreground/80" />
              <button className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Search <Arrow /></button>
            </div>
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[13px] font-medium text-muted-foreground">Popular:</span>
            {[["Back pain", "back"], ["Women’s health", "women"], ["Joint & mobility", "joint"]].map(([l, v]) => (
              <Link key={v} to="." search={{ q: v! }} onClick={() => setText(v!)} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] font-semibold text-primary hover:border-accent">{l}</Link>
            ))}
          </div>
        </Reveal>

        <section aria-labelledby="res-title" className="mt-14">
          <h2 id="res-title" aria-live="polite" className="text-[22px] font-bold tracking-tight text-primary">
            {results.length} {results.length === 1 ? "match" : "matches"}{q ? ` for “${q}”` : " — all care pages"}
          </h2>
          <div className="mt-6 grid gap-5">
            {results.map((t, i) => {
              const I = ICONS[t.id]!; const d = doctorFor(t);
              return (
                <Reveal as="article" key={t.id} delay={i * 90} className="grid overflow-hidden rounded-[24px] border border-border bg-card md:grid-cols-[260px_1fr_300px]">
                  <div className={`relative min-h-[170px] ${t.tone}`}><img src={t.img} alt="" width={944} height={704} className="absolute inset-0 size-full object-cover" /></div>
                  <div className="p-6">
                    <span className={`grid size-9 place-items-center rounded-xl ${t.tone} text-primary`}><I /></span>
                    <h3 className="mt-3 text-[21px] font-bold tracking-tight text-primary">{t.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{t.body}</p>
                    <Link to="/care/$treatmentId" params={{ treatmentId: t.id }} className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-primary hover:underline">{t.cta} <Arrow /></Link>
                  </div>
                  <div className="flex flex-col gap-4 border-t border-border bg-muted p-6 md:border-l md:border-t-0">
                    <p className="text-[12px] font-bold tracking-[0.12em] text-muted-foreground">RECOMMENDED SPECIALIST</p>
                    <div className="flex items-center gap-3">
                      <img src={d.img} alt="" width={48} height={48} className="size-12 rounded-xl object-cover" style={{ objectPosition: d.pos }} />
                      <div><p className="font-bold">{d.name}</p><p className="text-[13px] text-muted-foreground">{d.specialty}</p></div>
                    </div>
                    <Link to="/book" search={{ doctor: d.id, concern: t.id }} className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13.5px] font-semibold text-primary-foreground hover:bg-primary/90">Book with {d.name.split(" ").slice(0, 2).join(" ")} <Arrow /></Link>
                  </div>
                </Reveal>
              );
            })}
            {results.length === 0 && (
              <Reveal className="rounded-[24px] border border-dashed border-input bg-card p-8">
                <p className="text-lg font-bold">No dedicated page yet for “{q}”.</p>
                <p className="mt-1 text-muted-foreground">You can still book a general consultation and we’ll point you to the right person.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {DOCTORS.map((d) => <Link key={d.id} to="/book" search={{ doctor: d.id }} className="inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-sm font-semibold text-primary hover:bg-sage-deep">Book with {d.name} <Arrow /></Link>)}
                </div>
              </Reveal>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
