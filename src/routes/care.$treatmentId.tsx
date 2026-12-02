import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Arrow, ICONS, TREATMENTS, doctorFor } from "../components/vitacore/data";
import { Reveal, SiteFooter, SiteHeader } from "../components/vitacore/site";

export const Route = createFileRoute("/care/$treatmentId")({
  loader: ({ params }) => {
    const t = TREATMENTS.find((x) => x.id === params.treatmentId);
    if (!t) throw notFound();
    return { id: t.id, title: t.title, body: t.body };
  },
  head: ({ loaderData }) => ({ meta: loaderData ? [
    { title: `${loaderData.title} care — VitaCore` },
    { name: "description", content: loaderData.body },
    { property: "og:title", content: `${loaderData.title} care — VitaCore` },
    { property: "og:description", content: loaderData.body },
  ] : [{ title: "Care page — VitaCore" }, { name: "robots", content: "noindex" }] }),
  errorComponent: () => <Missing />,
  notFoundComponent: () => <Missing />,
  component: CarePage,
});

function Missing() {
  return (
    <div className="grid min-h-screen place-items-center px-5 text-center">
      <div><h1 className="text-3xl font-extrabold text-primary">Care page not found</h1>
        <Link to="/" hash="treatments" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">See all treatments <Arrow /></Link></div>
    </div>
  );
}

const FAQ = [
  ["Do I need a referral?", "Not for a first consultation in this concept — you can book directly."],
  ["How long is the first visit?", "Plan for around 45 minutes so there’s time for questions."],
  ["What should I bring?", "Any previous notes or scans, and a list of questions you’d like to ask."],
];

function CarePage() {
  const { id } = Route.useLoaderData();
  const t = TREATMENTS.find((x) => x.id === id)!;
  const d = doctorFor(t); const I = ICONS[t.id]!;
  const others = TREATMENTS.filter((x) => x.id !== t.id);

  return (
    <div className="overflow-x-clip">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pt-4 md:px-10 xl:px-16">
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link> <span aria-hidden="true">/</span> <Link to="/" hash="treatments" className="hover:text-primary">Treatments</Link> <span aria-hidden="true">/</span> <span className="font-semibold text-primary">{t.title}</span>
        </nav>
        <Reveal className="mt-5 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-sage px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.12em] text-primary"><I />DEDICATED CARE PAGE · /{t.id}</p>
            <h1 className="mt-5 text-[40px] font-extrabold leading-[1.03] tracking-[-0.035em] text-primary sm:text-[56px]">{t.title} <span className="font-serif font-normal italic text-accent">care</span></h1>
            <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-muted-foreground">{t.body}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/book" search={{ doctor: d.id, concern: t.id }} className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary/90">Book for {t.title.toLowerCase()} <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" /></Link>
              <a href="#first-visit" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-primary hover:bg-sage">What to expect</a>
            </div>
          </div>
          <div className={`relative h-[320px] overflow-hidden rounded-[28px] sm:h-[420px] ${t.tone}`}>
            <img src={t.img} alt="" width={944} height={704} fetchPriority="high" className="size-full object-cover" />
          </div>
        </Reveal>

        <div className="mt-20 grid gap-5 lg:grid-cols-[1fr_1fr_340px]">
          <Reveal className="rounded-[24px] border border-border bg-card p-7">
            <p className="text-[12px] font-bold tracking-[0.12em] text-accent">WHO IT HELPS</p>
            <ul className="mt-4 grid gap-3 text-[15px]">{t.helps.map((h) => <li key={h} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />{h}</li>)}</ul>
          </Reveal>
          <Reveal id="first-visit" delay={100} className="scroll-mt-6 rounded-[24px] bg-sage p-7">
            <p className="text-[12px] font-bold tracking-[0.12em] text-primary/70">YOUR FIRST VISIT</p>
            <ol className="mt-4 grid gap-3 text-[15px]">{t.firstVisit.map((f, n) => <li key={f} className="flex gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-card text-[12px] font-bold text-primary">{n + 1}</span>{f}</li>)}</ol>
          </Reveal>
          <Reveal delay={200} className="flex flex-col rounded-[24px] bg-primary p-7 text-primary-foreground">
            <p className="text-[12px] font-bold tracking-[0.12em] text-accent">YOUR SPECIALIST</p>
            <div className="mt-4 flex items-center gap-3">
              <img src={d.img} alt={`Portrait of ${d.name}`} width={56} height={56} className="size-14 rounded-2xl object-cover" style={{ objectPosition: d.pos }} />
              <div><p className="font-bold">{d.name}</p><p className="text-[13px] text-primary-foreground/70">{d.specialty}</p></div>
            </div>
            <Link to="/book" search={{ doctor: d.id, concern: t.id }} className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-foreground hover:brightness-105 lg:mt-auto">Book with {d.name.split(" ").slice(0, 2).join(" ")} <Arrow /></Link>
          </Reveal>
        </div>

        <Reveal className="mt-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-[32px] font-extrabold leading-tight tracking-[-0.03em] text-primary">Common <span className="font-serif font-normal italic text-accent">questions</span></h2>
          <div className="grid gap-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-[20px] border border-border bg-card p-5 open:bg-muted">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-foreground">{q}<span className="text-accent transition group-open:rotate-45" aria-hidden="true">+</span></summary>
                <p className="mt-2 text-[14.5px] text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-20">
          <h2 className="text-[22px] font-bold tracking-tight text-primary">Other care pages</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.id} to="/care/$treatmentId" params={{ treatmentId: o.id }} className="group flex items-center gap-4 rounded-[22px] border border-border bg-card p-3 pr-6 transition hover:-translate-y-0.5 hover:shadow-soft">
                <img src={o.img} alt="" loading="lazy" width={120} height={90} className={`h-20 w-28 rounded-2xl object-cover ${o.tone}`} />
                <span className="flex-1 font-bold text-foreground">{o.title}</span>
                <Arrow className="size-5 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </Reveal>
      </main>
      <SiteFooter />
    </div>
  );
}
