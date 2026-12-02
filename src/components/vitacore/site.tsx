import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow, TREATMENTS } from "./data";

export function Logo() {
  return (
    <Link to="/" hash="top" className="flex items-center gap-2.5" aria-label="VitaCore home">
      <svg viewBox="0 0 32 32" className="size-9" aria-hidden="true">
        <rect width="32" height="32" rx="10" className="fill-primary" />
        <path d="M16 7c5 2.5 7 6.5 6 11.5-3.5.3-6-1-6-1s-2.5 1.3-6 1C9 13.5 11 9.5 16 7Z" className="fill-accent" />
        <path d="M16 17v8M12.5 21.5h7" className="stroke-primary-foreground" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="text-[17px] font-extrabold tracking-tight text-primary">VitaCore</span>
    </Link>
  );
}

export const NAV = [["Treatments", "treatments"], ["Our Doctors", "doctors"], ["How It Works", "how-it-works"], ["About", "about"]] as const;

export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  return (
    <header className="relative z-20 mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-10 xl:px-16">
      <Logo />
      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex items-center gap-9 text-[14.5px] font-medium text-foreground/80">
          {NAV.map(([l, h]) => <li key={h}><Link to="/" hash={h} className="transition-colors hover:text-primary">{l}</Link></li>)}
        </ul>
      </nav>
      <div className="hidden items-center gap-6 lg:flex">
        <Link to="/" hash="portal" className="text-[14.5px] font-semibold text-primary underline-offset-4 hover:underline">Patient portal</Link>
        <Link to="/book" className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90">
          Book a consultation <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <button className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold lg:hidden" aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu((m) => !m)}>
        {menu ? "Close" : "Menu"}
      </button>
      {menu && (
        <nav id="mobile-nav" aria-label="Mobile" className="absolute inset-x-4 top-[76px] rounded-3xl border border-border bg-card p-5 shadow-float lg:hidden">
          <ul className="grid gap-1 text-base font-medium">
            {NAV.map(([l, h]) => <li key={h}><Link onClick={() => setMenu(false)} to="/" hash={h} className="block rounded-xl px-3 py-2.5 hover:bg-muted">{l}</Link></li>)}
            <li><Link onClick={() => setMenu(false)} to="/" hash="portal" className="block rounded-xl px-3 py-2.5 hover:bg-muted">Patient portal</Link></li>
          </ul>
          <Link onClick={() => setMenu(false)} to="/book" className="mt-3 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Book a consultation <Arrow /></Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const link = "text-foreground/80 transition-colors hover:text-primary";
  return (
    <footer aria-labelledby="footer-title" className="mx-auto mt-20 max-w-[1440px] px-5 pb-8 md:px-10 xl:px-16">
      <h2 id="footer-title" className="sr-only">Site footer</h2>
      <Reveal className="relative overflow-hidden rounded-[28px] bg-sage p-8 sm:p-10 lg:p-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-[320px] rounded-full bg-sage-deep/70" />
        <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[320px] text-[14.5px] leading-relaxed text-muted-foreground">Clear, dedicated pages for the concerns people search for, and a direct path to the right specialist.</p>
            <Link to="/book" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
              Book a consultation <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <nav aria-label="Treatments">
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-primary/70">TREATMENTS</p>
            <ul className="mt-4 grid gap-2.5 text-[14.5px]">
              {TREATMENTS.map((t) => <li key={t.id}><Link to="/care/$treatmentId" params={{ treatmentId: t.id }} className={link}>{t.title}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Explore">
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-primary/70">EXPLORE</p>
            <ul className="mt-4 grid gap-2.5 text-[14.5px]">
              {NAV.map(([l, h]) => <li key={h}><Link to="/" hash={h} className={link}>{l}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Patients">
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-primary/70">PATIENTS</p>
            <ul className="mt-4 grid gap-2.5 text-[14.5px]">
              <li><Link to="/find-specialist" className={link}>Find a specialist</Link></li>
              <li><Link to="/book" className={link}>Book an appointment</Link></li>
              <li><Link to="/" hash="top" className={link}>Back to top ↑</Link></li>
            </ul>
          </nav>
        </div>
        <div className="relative mt-12 flex flex-col gap-3 border-t border-primary/10 pt-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VitaCore. A healthcare website design concept.</p>
          <p>Not a real clinic; not medical advice.</p>
        </div>
      </Reveal>
    </footer>
  );
}

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div", id }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" | "article"; id?: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} id={id} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,translate] duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}>
      {children}
    </Tag>
  );
}

/** Demo confirmation popup shown after a form is submitted. */
export function SubmittedDialog({ open, onClose, name, detail }: { open: boolean; onClose: () => void; name: string; detail: string }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    btn.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-primary/40 p-4 backdrop-blur-sm animate-in fade-in" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="done-title" onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-[28px] bg-card p-8 text-center shadow-float animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-sage text-primary">
          <svg viewBox="0 0 24 24" fill="none" className="size-8" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <h2 id="done-title" className="mt-5 text-[24px] font-extrabold tracking-[-0.03em] text-primary">Request received{name ? `, ${name.split(" ")[0]}` : ""}!</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">Your form has been submitted. You’ll get a notification in a moment confirming your booked appointment.</p>
        <p className="mt-4 rounded-2xl bg-muted px-4 py-3 text-[13.5px] font-semibold text-foreground">{detail}</p>
        <button ref={btn} onClick={onClose} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary/90">Done</button>
        <p className="mt-3 text-[12px] text-muted-foreground">Demo only — nothing was sent.</p>
      </div>
    </div>
  );
}
