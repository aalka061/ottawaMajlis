import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader, type NavLink } from "@/components/SiteChrome";
import { CONTACT_EMAIL } from "@/lib/site";
import { upcomingGathering } from "@/lib/monthly";

// The monthly card names the next date only while it is still ahead.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Ottawa Majless" },
  description:
    "Learning, remembrance and community, for the sake of God. Courses with qualified teachers, monthly gatherings for the Islamic occasions, and programmes for our young people in Ottawa.",
};

/** Opens an email to the majless with the subject already written. */
function mailto(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

const PILLARS = [
  {
    title: "Teaching that is traceable",
    body: "Our courses are taught from named classical texts by teachers with recognised authorisation. You will always know what book you are studying and who is teaching it.",
  },
  {
    title: "Gathering for the occasions",
    body: "We mark the Islamic months and occasions together, in the way our tradition has always done, with remembrance, food and the company of good people.",
  },
  {
    title: "Room for the young",
    body: "Our youth programmes are built for the questions they are actually being asked, not the ones we wish they were asked.",
  },
];

type Tone = "open" | "ongoing" | "done";

type Programme = {
  title: string;
  title_ar?: string;
  kind?: string;
  status: string;
  tone: Tone;
  body: string;
  /** A line under the body, e.g. when the next one is. */
  next?: string;
  link: { href: string; label: string };
};

/**
 * What is running, written out by hand. The status labels ("Registration open",
 * "Ongoing", "Completed") say more than the register's draft/open/closed,
 * and the monthly gathering is not a program in the register at all.
 * Edit this list as things open and close.
 */
const PROGRAMMES: Programme[] = [
  {
    title: "Get Ready for Ramadan",
    kind: "Course",
    status: "Registration open",
    tone: "open",
    body: "Purification, prayer and fasting, put right before the month begins. Nine sessions with Shaykh Zakaria AbdilAziz, including one open discussion in person in Ottawa. Tuesdays and Thursdays, 7:30–8:45 pm ET, 12 January to 4 February, online on Zoom. $75 for the full course; places are limited.",
    link: { href: "/ramadan", label: "Details and registration" },
  },
  {
    title: "Monthly Gathering",
    title_ar: "مجلس شهري لإحياء المناسبات الإسلامية",
    status: "Ongoing",
    tone: "ongoing",
    body: "A monthly gathering to mark the Islamic occasions, with remembrance, a talk and food together. Men only.",
    link: { href: "/monthly", label: "Details" },
  },
  {
    title: "Foundations of Islamic Creed",
    kind: "Course",
    status: "Completed",
    tone: "done",
    body: "Umm al-Barāhīn with Shaykh Zakaria AbdilAziz. Eighteen sessions, September to November 2026.",
    link: { href: "/programs/mapping-the-divine", label: "About this course" },
  },
];

const TONE_CLASS: Record<Tone, string> = {
  open: "text-madder",
  ongoing: "text-brass",
  done: "text-slate",
};

const LINKS: NavLink[] = [
  { href: "#who", label: "Who we are" },
  { href: "#programmes", label: "Programmes" },
  { href: "/weekly", label: "Weekly majlis" },
  { href: "/questions", label: "Questions" },
];

/** The front of the site: Ottawa Majless itself, and what it runs. */
export default function Home() {
  const gathering = upcomingGathering();
  const programmes = PROGRAMMES.map((p) =>
    p.title === "Monthly Gathering" && gathering
      ? {
          ...p,
          next: `Next: ${gathering.dateLabel}, ${gathering.startLabel} — ${gathering.reading}`,
        }
      : p,
  );

  return (
    <>
      <SiteHeader links={LINKS} />
      <main className="mx-auto max-w-5xl px-6">
        <section className="py-16 sm:py-24">
          <p lang="ar" className="text-2xl text-brass">
            مجلس أوتاوا
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05]">
            Ottawa Majless
          </h1>
          <p className="mt-6 max-w-2xl font-display text-[clamp(1.375rem,2.6vw,1.875rem)] leading-snug">
            Learning, remembrance and community, for the sake of God.
          </p>
          <p className="mt-6 max-w-prose text-lg text-slate">
            Ottawa Majless brings the Muslim community of Ottawa together
            around sacred knowledge and the gatherings that keep a community
            alive. Courses with qualified teachers, monthly gatherings for the
            Islamic occasions, and programmes for our young people.
          </p>
          <p className="mt-9 flex flex-wrap gap-3">
            <a href="#programmes" className="btn">
              See our programmes
            </a>
            <a href={mailto("Joining the community")} className="btn btn-quiet">
              Join the community
            </a>
          </p>
        </section>

        <section id="who" className="scroll-mt-24 border-t border-line py-14">
          <p className="rubric">Who we are</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight">
            A place to learn, and a place to belong
          </h2>
          <p className="mt-4 max-w-prose text-lg text-slate">
            We are a community effort, not an institution. Everything we run is
            organised by volunteers from within the community itself.
          </p>
          <p className="mt-10 field-label">What we do rests on three things</p>
          <ol className="mt-6 grid gap-10 sm:grid-cols-3">
            {PILLARS.map((pillar, i) => (
              <li key={pillar.title}>
                <span className="font-mono text-sm text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-2xl leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-slate">{pillar.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="programmes"
          className="scroll-mt-24 border-t border-line py-14"
        >
          <p className="rubric">Programmes</p>
          <h2 className="mt-4 font-display text-4xl leading-tight">
            What is running
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {programmes.map((p) => {
              const external = p.link.href.startsWith("mailto:");
              const linkClass =
                "mt-auto pt-6 font-mono text-[0.6875rem] tracking-[0.14em] text-madder uppercase hover:text-ink";
              return (
                <li
                  key={p.title}
                  className="flex flex-col border border-line bg-paper p-6"
                >
                  <p className="font-mono text-[0.6875rem] tracking-[0.14em] uppercase">
                    {p.kind ? (
                      <span className="text-slate">{p.kind} · </span>
                    ) : null}
                    <span className={TONE_CLASS[p.tone]}>{p.status}</span>
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-snug">
                    {p.title}
                  </h3>
                  {p.title_ar ? (
                    <p lang="ar" className="mt-1 text-brass">
                      {p.title_ar}
                    </p>
                  ) : null}
                  <p className="mt-3 text-slate">{p.body}</p>
                  {p.next ? (
                    <p className="mt-3 text-ink">{p.next}</p>
                  ) : null}
                  {external ? (
                    <a href={p.link.href} className={linkClass}>
                      → {p.link.label}
                    </a>
                  ) : (
                    <Link href={p.link.href} className={linkClass}>
                      → {p.link.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
