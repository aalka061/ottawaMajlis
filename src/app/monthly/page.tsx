import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { CONTACT_EMAIL } from "@/lib/site";
import { rsvpOpen, upcomingGathering } from "@/lib/monthly";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Monthly Gathering",
  description:
    "The monthly gathering of Ottawa Majless to mark the Islamic occasions, with remembrance, a talk and food together. Men only.",
};

export default function MonthlyPage() {
  const next = upcomingGathering();
  const canRsvp = next ? rsvpOpen(next) : false;

  return (
    <>
      <SiteHeader
        links={[
          { href: "/#programmes", label: "Programmes" },
          { href: "/weekly", label: "Weekly majlis" },
          { href: "/questions", label: "Questions" },
        ]}
      />
      <main className="mx-auto max-w-5xl px-6">
        <section className="py-16 sm:py-20">
          <p className="rubric">Monthly Gathering</p>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05]">
            Monthly Gathering
          </h1>
          <p lang="ar" className="mt-3 text-2xl text-brass">
            مجلس شهري لإحياء المناسبات الإسلامية
          </p>
          <p className="mt-6 max-w-prose text-lg text-slate">
            Once a month we gather to mark the Islamic occasions, with
            remembrance, a talk and food together. The gathering is for men
            only.
          </p>
        </section>

        {next ? (
          <section className="border-t border-line py-14">
            <p className="rubric">The next gathering</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight">
              {next.reading}, for {next.occasion}
            </h2>

            <div className="mt-10 grid gap-12 md:grid-cols-2">
              <dl className="divide-y divide-line border-y border-line">
                {[
                  ["When", `${next.dateLabel} (${next.hijriLabel}) · from ${next.startLabel}`],
                  ["Where", `${next.venue} — ${next.address}`],
                  ["Who", "Men only. You are welcome to invite other brothers who would benefit."],
                  ["RSVP", canRsvp ? `By ${next.rsvpByLabel}. Space is limited, so RSVP early and include everyone attending.` : "RSVPs have closed."],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid gap-1 py-4 sm:grid-cols-[5rem_1fr]"
                  >
                    <dt className="field-label pt-1">{label}</dt>
                    <dd className="text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <div>
                <p className="field-label">Programme</p>
                <ol className="mt-4 divide-y divide-line border-y border-line">
                  {next.programme.map((step) => (
                    <li key={step.time} className="flex gap-6 py-3">
                      <span className="w-12 font-mono text-sm text-brass">
                        {step.time}
                      </span>
                      <span>{step.item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {next.texts.length > 0 ? (
              <div className="mt-12">
                <p className="field-label">Read along</p>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {next.texts.map((text) => (
                    <li key={text.url}>
                      <a
                        href={text.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 hover:text-madder"
                      >
                        <span className="underline decoration-brass underline-offset-4">
                          {text.label} <span aria-hidden>↗</span>
                        </span>
                        <span className="text-sm text-slate">{text.detail}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {canRsvp ? (
              <p className="mt-10">
                <a
                  href={next.rsvpUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  RSVP — name and number attending <span aria-hidden>↗</span>
                </a>
              </p>
            ) : null}
          </section>
        ) : (
          <section className="border-t border-line py-14">
            <p className="rubric">The next gathering</p>
            <p className="mt-4 max-w-prose text-lg text-slate">
              The date of the next gathering will be posted here. Write to{" "}
              <a
                className="text-ink underline decoration-brass underline-offset-4 hover:text-madder"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                {CONTACT_EMAIL}
              </a>{" "}
              to hear when it is announced.
            </p>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
