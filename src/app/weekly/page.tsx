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

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function PdfLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="btn btn-quiet"
    >
      {label} <span aria-hidden>↗</span>
    </a>
  );
}

function CurrentBook({ book }: { book: WeeklyBook }) {
  return (
    <li className="grid gap-6 border-t border-line py-10 sm:grid-cols-[1fr_auto] sm:items-start">
      <div>
        <h3 className="font-display text-3xl leading-tight sm:text-4xl">
          {book.title}
        </h3>
        {book.title_ar ? (
          <p className="mt-2 text-2xl text-brass">
            <span lang="ar">{book.title_ar}</span>
          </p>
        ) : null}
        {book.author || book.started_on ? (
          <p className="mt-3 text-slate">
            {book.author}
            {book.author && book.started_on ? " · " : null}
            {book.started_on
              ? `Started ${formatDate(`${book.started_on}T12:00:00Z`)}`
              : null}
          </p>
        ) : null}
        {book.summary ? (
          <div className="mt-4 grid max-w-prose gap-3 text-slate">
            {book.summary
              .split(/\n\s*\n/)
              .filter((p) => p.trim())
              .map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
          </div>
        ) : null}
        {book.page_note ? (
          <p className="mt-4 max-w-prose font-mono text-[0.75rem] tracking-[0.08em] text-ink uppercase">
            {book.page_note}
          </p>
        ) : null}
        {book.arabic_pdf_url || book.english_pdf_url ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {book.arabic_pdf_url ? (
              <PdfLink href={book.arabic_pdf_url} label="Arabic PDF" />
            ) : null}
            {book.english_pdf_url ? (
              <PdfLink href={book.english_pdf_url} label="English PDF" />
            ) : null}
          </div>
        ) : null}
      </div>
      {book.current_page ? (
        <div className="border border-line bg-paper px-6 py-5 sm:min-w-40 sm:text-center">
          <p className="field-label">We are at page</p>
          <p className="mt-1 font-display text-5xl leading-none text-madder">
            {book.current_page}
          </p>
          <p className="mt-3 text-xs text-slate">
            Updated {formatDate(book.updated_at)}
          </p>
        </div>
      ) : null}
    </li>
  );
}

export default async function WeeklyPage() {
  const [weekly, books] = await Promise.all([getWeekly(), listWeeklyBooks()]);
  const reading = books.filter((b) => b.status === "reading");
  const finished = books.filter((b) => b.status === "finished");
  const paragraphs = weekly.about.split(/\n\s*\n/).filter((p) => p.trim());

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 sm:px-6">
        <section className="py-12 sm:py-20">
          <p className="rubric">Every week</p>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            The weekly majlis
          </h1>
          <p className="mt-2 text-2xl text-brass">
            <span lang="ar">الجلسة الحدادية</span>
          </p>
          <div className="mt-6 grid max-w-prose gap-4 text-base text-slate sm:text-lg">
            {paragraphs.map((p, i) => (
              <p key={i} className="whitespace-pre-line">
                {p}
              </p>
            ))}
          </div>
          {weekly.meets || weekly.location ? (
            <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
              {weekly.meets ? (
                <div className="bg-stone px-4 py-4">
                  <dt className="field-label">When</dt>
                  <dd className="mt-1">{weekly.meets}</dd>
                </div>
              ) : null}
              {weekly.location ? (
                <div className="bg-stone px-4 py-4">
                  <dt className="field-label">Where</dt>
                  <dd className="mt-1">{weekly.location}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          {weekly.location ? (
            <div className="mt-6">
              <div className="aspect-[4/3] w-full overflow-hidden border border-line bg-paper sm:aspect-[16/9]">
                <iframe
                  title={`Map: ${weekly.location}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(weekly.location)}&output=embed`}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(weekly.location)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block font-mono text-[0.6875rem] tracking-[0.14em] text-slate uppercase hover:text-madder"
              >
                Open in Google Maps <span aria-hidden>↗</span>
              </a>
            </div>
          ) : null}
        </section>

        <section className="pb-8">
          <p className="rubric">What we are reading</p>
          {reading.length === 0 ? (
            <p className="mt-6 max-w-prose border-y border-line py-8 text-slate">
              The next book will be listed here once it is chosen.
            </p>
          ) : (
            <ul className="mt-4">
              {reading.map((book) => (
                <CurrentBook key={book.id} book={book} />
              ))}
            </ul>
          )}
        </section>

        {finished.length > 0 ? (
          <section className="border-t border-line pt-10 pb-16">
            <p className="rubric">Read before</p>
            <ul className="mt-6 grid gap-4">
              {finished.map((book) => (
                <li
                  key={book.id}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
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
                        Arabic PDF
                      </a>
                    ) : null}
                    {book.english_pdf_url ? (
                      <a
                        href={book.english_pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate hover:text-madder"
                      >
                        English PDF
                      </a>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
