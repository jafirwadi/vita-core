import type { ReactNode } from "react";
import heroImg from "../../assets/doctor-hero.jpg";
import parkImg from "../../assets/doctor-park.jpg";
import backImg from "../../assets/care-back.jpg";
import womenImg from "../../assets/care-women.jpg";
import jointImg from "../../assets/care-joint.jpg";

export type Treatment = {
  id: string; title: string; body: string; cta: string; img: string; tone: string;
  keywords: string[]; doctor: string; helps: string[]; firstVisit: string[];
};

export const TREATMENTS: Treatment[] = [
  { id: "back-spine", title: "Back & spine", body: "Understand common causes, what to expect at your first visit, and who can help.", cta: "Explore back pain care", img: backImg, tone: "bg-sage",
    keywords: ["back", "spine", "neck", "posture", "sciatica", "lower back", "back pain"], doctor: "Dr. Maya Rahman",
    helps: ["Ongoing or recurring lower back discomfort", "Neck and upper back stiffness", "Pain that affects sleep, work or movement"],
    firstVisit: ["A conversation about your history and goals", "A gentle movement assessment", "A clear, shared plan for next steps"] },
  { id: "womens-health", title: "Women's health", body: "A clear starting point for care that meets your needs.", cta: "Explore women's health", img: womenImg, tone: "bg-blush",
    keywords: ["women", "womens", "women's health", "pelvic", "menopause", "pregnancy", "hormonal", "period"], doctor: "Dr. Elena Park",
    helps: ["Questions about hormonal or cycle changes", "Pelvic health concerns", "Support through life stages"],
    firstVisit: ["Private, unhurried consultation", "Space to ask questions at your pace", "Guidance on options and referrals"] },
  { id: "joint-mobility", title: "Joint & mobility", body: "Find information about movement, discomfort, and treatment options.", cta: "Explore joint care", img: jointImg, tone: "bg-sand",
    keywords: ["joint", "mobility", "knee", "hip", "shoulder", "arthritis", "stiffness", "movement"], doctor: "Dr. Maya Rahman",
    helps: ["Knee, hip or shoulder discomfort", "Stiffness that limits daily movement", "Returning to activity after a break"],
    firstVisit: ["Review of what movements feel difficult", "Hands-on range-of-motion check", "A plan built around your routine"] },
];

export const DOCTORS = [
  { id: "maya-rahman", name: "Dr. Maya Rahman", specialty: "Musculoskeletal care", img: heroImg, pos: "50% 14%", treats: ["back-spine", "joint-mobility"] },
  { id: "elena-park", name: "Dr. Elena Park", specialty: "Women's health", img: parkImg, pos: "50% 30%", treats: ["womens-health"] },
];

export function matches(t: Treatment, q: string) {
  const s = q.trim().toLowerCase().replace(/[’']/g, "'");
  if (!s) return true;
  return t.title.toLowerCase().includes(s) || t.keywords.some((k) => k.includes(s) || s.includes(k));
}

/* ---------- icons ---------- */
export const Arrow = ({ className = "size-4" }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true"><path d="M4 10h11m-4-4.5L15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
export const SpineIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden="true"><path d="M12 3v18M8.5 6h7M8 10h8M8.5 14h7M9 18h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
);
export const BloomIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden="true"><circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="1.7" /><path d="M12 14v7M9 18h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
);
export const JointIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden="true"><path d="M6 4l4.5 7.5M18 20l-4.5-7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" /></svg>
);
export const ICONS: Record<string, () => ReactNode> = { "back-spine": SpineIcon, "womens-health": BloomIcon, "joint-mobility": JointIcon };
export const PageIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" className="size-3.5" aria-hidden="true"><path d="M4 1.75h5.5L12.5 4.75v9.5h-8.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="M6.5 8h4M6.5 10.5h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
);

export const doctorFor = (t: Treatment) => DOCTORS.find((d) => d.name === t.doctor)!;
export const TIME_SLOTS = ["09:00", "09:45", "10:30", "11:15", "13:30", "14:15", "15:00", "16:30"];
