import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Arrow, DOCTORS, TIME_SLOTS, TREATMENTS } from "../components/vitacore/data";
import { Reveal, SiteFooter, SiteHeader, SubmittedDialog } from "../components/vitacore/site";

export const Route = createFileRoute("/book")({
  validateSearch: (s: Record<string, unknown>): { doctor?: string | undefined; concern?: string | undefined } => ({
    doctor: typeof s["doctor"] === "string" ? s["doctor"] : undefined,
    concern: typeof s["concern"] === "string" ? s["concern"] : undefined,
  }),
  head: () => ({ meta: [
    { title: "Book an appointment — VitaCore" },
    { name: "description", content: "Choose your specialist, a day and a time to book a VitaCore consultation (demo)." },
    { property: "og:title", content: "Book an appointment — VitaCore" },
    { property: "og:description", content: "Choose your specialist, a day and a time." },
  ] }),
  component: BookPage,
});

const nextDays = () => {
  const out: Date[] = []; const d = new Date(); d.setHours(0, 0, 0, 0);
  while (out.length < 10) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); }
  return out;
};
const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", o);
const field = "rounded-xl border border-input bg-card px-4 py-3 text-[15px] outline-hidden focus:border-accent";

function BookPage() {
  const search = Route.useSearch();
  const [doctorId, setDoctorId] = useState(DOCTORS.find((d) => d.id === search.doctor)?.id ?? DOCTORS[0]!.id);
  const doctor = DOCTORS.find((d) => d.id === doctorId)!;
  const concerns = TREATMENTS.filter((t) => doctor.treats.includes(t.id));
  const [concern, setConcern] = useState(search.concern ?? "");
  const activeConcern = concerns.find((c) => c.id === concern) ?? concerns[0]!;
  const days = useMemo(nextDays, []);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState("");
  const [visit, setVisit] = useState<"In person" | "Video call">("In person");
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  // Deterministic "booked" slots so the demo looks realistic.
  const taken = (i: number) => (i + day + doctorId.length) % 4 === 0;
  const when = days[day] ? `${fmt(days[day]!, { weekday: "long", day: "numeric", month: "long" })}${slot ? ` at ${slot}` : ""}` : "";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!slot) { toast.error("Please pick a time"); return; }
    setDone(true);
    setTimeout(() => toast.success("Appointment confirmed", { description: `${doctor.name} · ${when} (demo)` }), 2200);
  };

  return (
    <div className="overflow-x-clip">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pt-6 md:px-10 xl:px-16">
        <Reveal>
          <p className="text-[11.5px] font-bold tracking-[0.14em] text-accent">BOOK AN APPOINTMENT</p>
          <h1 className="mt-2 text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] text-primary sm:text-[48px]">Choose a time that <span className="font-serif font-normal italic text-accent">works for you</span>.</h1>
        </Reveal>

        <form onSubmit={submit} className="mt-10 grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
          <div className="grid min-w-0 gap-6">
            <Reveal as="section" className="rounded-[24px] border border-border bg-card p-6 sm:p-8">
              <h2 className="font-bold text-primary"><span className="mr-2 font-serif text-xl italic text-accent">01</span>Your specialist</h2>
              <div role="radiogroup" aria-label="Specialist" className="mt-4 grid gap-3 sm:grid-cols-2">
                {DOCTORS.map((d) => (
                  <button type="button" role="radio" aria-checked={d.id === doctorId} key={d.id} onClick={() => { setDoctorId(d.id); setSlot(""); setConcern(""); }}
                    className="flex items-center gap-3 rounded-2xl border border-border p-3 text-left transition hover:border-accent aria-checked:border-primary aria-checked:bg-sage">
                    <img src={d.img} alt="" width={56} height={56} className="size-14 rounded-xl object-cover" style={{ objectPosition: d.pos }} />
                    <span className="min-w-0"><span className="block font-bold">{d.name}</span><span className="block text-[13px] text-muted-foreground">{d.specialty}</span></span>
                  </button>
                ))}
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-[13px] font-semibold">Concern
                  <select value={activeConcern.id} onChange={(e) => setConcern(e.target.value)} className={field}>
                    {concerns.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </label>
                <fieldset className="grid gap-1.5 text-[13px] font-semibold"><legend className="mb-1.5">Visit type</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {(["In person", "Video call"] as const).map((v) => (
                      <button type="button" key={v} aria-pressed={visit === v} onClick={() => setVisit(v)} className="rounded-xl border border-input px-3 py-3 text-[14px] font-semibold transition aria-pressed:border-primary aria-pressed:bg-sage aria-pressed:text-primary">{v}</button>
                    ))}
                  </div>
                </fieldset>
              </div>
            </Reveal>

            <Reveal as="section" className="rounded-[24px] border border-border bg-card p-6 sm:p-8">
              <h2 className="font-bold text-primary"><span className="mr-2 font-serif text-xl italic text-accent">02</span>Day & time</h2>
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {days.map((d, i) => (
                  <button type="button" key={i} aria-pressed={day === i} onClick={() => { setDay(i); setSlot(""); }}
                    className="grid w-[68px] shrink-0 place-items-center rounded-2xl border border-border py-3 transition hover:border-accent aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground">
                    <span className="text-[11px] font-bold uppercase tracking-wide opacity-70">{fmt(d, { weekday: "short" })}</span>
                    <span className="text-[20px] font-extrabold">{d.getDate()}</span>
                    <span className="text-[11px] opacity-70">{fmt(d, { month: "short" })}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {TIME_SLOTS.map((s, i) => (
                  <button type="button" key={s} disabled={taken(i)} aria-pressed={slot === s} onClick={() => setSlot(s)}
                    className="rounded-xl border border-border py-2.5 text-[14px] font-semibold transition hover:border-accent disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground/50 disabled:line-through aria-pressed:border-primary aria-pressed:bg-sage aria-pressed:text-primary">{s}</button>
                ))}
              </div>
            </Reveal>

            <Reveal as="section" className="rounded-[24px] border border-border bg-card p-6 sm:p-8">
              <h2 className="font-bold text-primary"><span className="mr-2 font-serif text-xl italic text-accent">03</span>Your details</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-[13px] font-semibold">Full name<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className={field} /></label>
                <label className="grid gap-1.5 text-[13px] font-semibold">Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={field} /></label>
                <label className="grid gap-1.5 text-[13px] font-semibold sm:col-span-2">Anything we should know? <span className="font-normal text-muted-foreground">(optional)</span><textarea rows={3} className={field} /></label>
              </div>
            </Reveal>
          </div>

          <Reveal as="section" delay={150} className="rounded-[24px] bg-primary p-6 text-primary-foreground sm:p-8 lg:sticky lg:top-6">
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-accent">SUMMARY</p>
            <div className="mt-4 flex items-center gap-3">
              <img src={doctor.img} alt="" width={56} height={56} className="size-14 rounded-2xl object-cover" style={{ objectPosition: doctor.pos }} />
              <div><p className="font-bold">{doctor.name}</p><p className="text-[13px] text-primary-foreground/70">{doctor.specialty}</p></div>
            </div>
            <dl className="mt-6 grid gap-3 border-t border-primary-foreground/15 pt-5 text-[14px]">
              {[["Concern", activeConcern.title], ["Visit", visit], ["When", slot ? when : "Pick a time"]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4"><dt className="text-primary-foreground/60">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
              ))}
            </dl>
            <button type="submit" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-bold text-accent-foreground hover:brightness-105">Confirm appointment <Arrow /></button>
            <p className="mt-3 text-[12px] text-primary-foreground/60">Demo booking — no data is sent.</p>
          </Reveal>
        </form>
      </main>
      <SiteFooter />
      <SubmittedDialog open={done} onClose={() => setDone(false)} name={name} detail={`${doctor.name} · ${when} · ${visit}`} />
    </div>
  );
}
