import type { Metadata } from "next";
import { getWeekly, listWeeklyBooks } from "@/lib/data";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import type { WeeklyBook } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The weekly majlis",
  description:
    "Al-Jalsa al-Haddadiyya, the weekly majlis of Ottawa Majless: dhikr, then two books read together. See which books and the page we have reached.",
};

/**
 * How the evening runs. Dhikr opens it, then the books in their order. The
 * times are the gathering's own and change rarely enough to live here; the
 * books themselves come from the register.
 */
const EVENING = {
  dhikr: { time: "7:30", length: "30 minutes" },
  books: [
    { time: "8:00", length: "45 minutes" },
    { time: "8:45", length: "until 9:30" },
  ],
};

const ORDINAL = ["First book", "Second book", "Third book"];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function paragraphs(text: string) {
  return text.split(/\n\s*\n/).filter((p) => p.trim());
}

function PdfLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="btn btn-quiet">
      {label} <span aria-hidden>↗</span>
    </a>
  );
}

function Evening({ reading }: { reading: WeeklyBook[] }) {
  const steps = [
    {
      time: EVENING.dhikr.time,
      title: "Dhikr",
      title_ar: "الذكر",
      length: EVENING.dhikr.length,
    },
    ...reading.slice(0, EVENING.books.length).map((book, i) => ({
      time: EVENING.books[i].time,
      title: book.title,
      title_ar: book.title_ar,
      length: EVENING.books[i].length,
    })),
  ];

  return (
    <ol className="grid gap-px border border-line bg-line sm:grid-cols-3">
      {steps.map((step, i) => (
        <li key={i} className="flex flex-col bg-paper px-5 py-5">
          <p className="flex items-baseline justify-between gap-3">
            <span className="font-display text-3xl leading-none text-madder">
              {step.time}
            </span>
            <span className="font-mono text-[0.625rem] tracking-[0.14em] text-slate uppercase">
              {step.length}
            </span>
          </p>
          <p className="mt-4 font-display text-xl leading-snug">{step.title}</p>
          {step.title_ar ? (
            <p className="mt-1 text-brass">
              <span lang="ar">{step.title_ar}</span>
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

function CurrentBook({ book, index }: { book: WeeklyBook; index: number }) {
  const slot = EVENING.books[index];
  return (
    <li className="border border-line bg-paper">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-3 sm:px-8">
        <span className="rubric">{ORDINAL[index] ?? "Also reading"}</span>
        {slot ? (
          <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-slate uppercase">
            From {slot.time} · {slot.length}
          </span>
        ) : null}
      </div>

      <div className="grid gap-8 px-5 py-7 sm:px-8 sm:py-9 md:grid-cols-[1fr_11rem]">
        <div>
          <h3 className="font-display text-3xl leading-tight sm:text-4xl">
            {book.title}
          </h3>
          {book.title_ar ? (
            <p className="mt-2 text-2xl leading-snug text-brass sm:text-3xl">
              <span lang="ar">{book.title_ar}</span>
            </p>
          ) : null}
          {book.author ? <p className="mt-4 text-ink">{book.author}</p> : null}
          {book.started_on ? (
            <p className="mt-1 text-sm text-slate">
              Started {formatDate(`${book.started_on}T12:00:00Z`)}
            </p>
          ) : null}

          {book.summary ? (
            <div className="mt-6 grid max-w-prose gap-3 border-l-2 border-brass/60 pl-4 text-[0.975rem] text-slate">
              {paragraphs(book.summary).map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          ) : null}

          {book.arabic_pdf_url || book.english_pdf_url ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {book.arabic_pdf_url ? (
                <PdfLink href={book.arabic_pdf_url} label="Read in Arabic" />
              ) : null}
              {book.english_pdf_url ? (
                <PdfLink href={book.english_pdf_url} label="Read in English" />
              ) : null}
            </div>
          ) : null}
        </div>

        {book.current_page ? (
          <div className="flex flex-row items-center justify-between gap-4 self-start border border-madder/30 bg-stone px-5 py-4 md:flex-col md:items-center md:px-4 md:py-6 md:text-center">
            <div>
              <p className="field-label">We are at</p>
              <p className="mt-1 font-mono text-[0.6875rem] tracking-[0.14em] text-slate uppercase md:hidden">
                Updated {formatDate(book.updated_at)}
              </p>
            </div>
            <p className="font-display leading-none text-madder">
              <span className="mr-1 align-top text-base text-slate">p.</span>
              <span className="text-6xl">{book.current_page}</span>
            </p>
            <p className="hidden text-xs text-slate md:block">
              Updated {formatDate(book.updated_at)}
            </p>
          </div>
        ) : null}
      </div>
    </li>
  );
}

export default async function WeeklyPage() {
  const [weekly, books] = await Promise.all([getWeekly(), listWeeklyBooks()]);
  const reading = books.filter((b) => b.status === "reading");
  const finished = books.filter((b) => b.status === "finished");
  const mapQuery = encodeURIComponent(weekly.location);

  return (
    <>
      <SiteHeader
        links={[
          { href: "#evening", label: "The evening" },
          { href: "#reading", label: "Reading" },
          ...(weekly.location ? [{ href: "#where", label: "Where" }] : []),
        ]}
      />
      <main className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Opening */}
        <section className="py-14 sm:py-20">
          <p className="rubric">Every week · Ottawa</p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <h1 className="font-display text-[clamp(2.5rem,7vw,4.25rem)] leading-[1.05]">
              The weekly majlis
            </h1>
            <p className="text-[clamp(2.25rem,6vw,3.5rem)] leading-none text-brass md:text-right">
              <span lang="ar">الجلسة الحدادية</span>
            </p>
          </div>
          <div className="mt-8 h-px bg-gradient-to-r from-brass via-line to-transparent" />
          <div className="mt-8 grid max-w-prose gap-4 text-lg text-slate">
            {paragraphs(weekly.about).map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
          {weekly.meets || weekly.location ? (
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {weekly.meets ? (
                <div>
                  <dt className="field-label">When</dt>
                  <dd className="mt-1 text-ink">{weekly.meets}</dd>
                </div>
              ) : null}
              {weekly.location ? (
                <div>
                  <dt className="field-label">Where</dt>
                  <dd className="mt-1">
                    <a
                      href="#where"
                      className="text-ink underline decoration-brass underline-offset-4 hover:text-madder"
                    >
                      {weekly.location}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : null}
        </section>

        {/* The evening */}
        <section id="evening" className="scroll-mt-20 border-t border-line py-12">
          <p className="rubric">The evening</p>
          <h2 className="mt-3 font-display text-3xl leading-tight">
            How the two hours run
          </h2>
          <div className="mt-8">
            <Evening reading={reading} />
          </div>
        </section>

        {/* The books */}
        <section id="reading" className="scroll-mt-20 border-t border-line py-12">
          <p className="rubric">What we are reading</p>
          <h2 className="mt-3 font-display text-3xl leading-tight">
            The books, and where we stopped
          </h2>
          {reading.length === 0 ? (
            <p className="mt-8 max-w-prose border-y border-line py-8 text-slate">
              The next book will be listed here once it is chosen.
            </p>
          ) : (
            <ul className="mt-8 grid gap-8">
              {reading.map((book, i) => (
                <CurrentBook key={book.id} book={book} index={i} />
              ))}
            </ul>
          )}
        </section>

        {finished.length > 0 ? (
          <section className="border-t border-line py-12">
            <p className="rubric">Read before</p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {finished.map((book) => (
                <li
                  key={book.id}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-4"
                >
                  <span>
                    <span className="font-display text-xl">{book.title}</span>
                    {book.author ? (
                      <span className="text-slate"> · {book.author}</span>
                    ) : null}
                  </span>
                  <span className="flex gap-4 font-mono text-[0.6875rem] tracking-[0.14em] uppercase">
                    {book.arabic_pdf_url ? (
                      <a
                        href={book.arabic_pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate hover:text-madder"
                      >
                        Arabic
                      </a>
                    ) : null}
                    {book.english_pdf_url ? (
                      <a
                        href={book.english_pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate hover:text-madder"
                      >
                        English
                      </a>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Where */}
        {weekly.location ? (
          <section id="where" className="scroll-mt-20 border-t border-line py-12">
            <p className="rubric">Where</p>
            <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.6fr] md:items-start">
              <div>
                <h2 className="font-display text-3xl leading-tight">
                  {weekly.location}
                </h2>
                {weekly.meets ? (
                  <p className="mt-3 text-slate">{weekly.meets}</p>
                ) : null}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn mt-6"
                >
                  Directions <span aria-hidden>↗</span>
                </a>
              </div>
              <div className="aspect-[4/3] w-full overflow-hidden border border-line bg-paper">
                <iframe
                  title={`Map: ${weekly.location}`}
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
