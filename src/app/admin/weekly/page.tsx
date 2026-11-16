import Link from "next/link";
import { redirect } from "next/navigation";
import { isSignedIn } from "@/lib/auth";
import { getWeekly, listWeeklyBooks } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";
import { removeBook } from "../actions";
import { AboutForm, BookForm } from "./WeeklyForms";

export const dynamic = "force-dynamic";

type Params = { searchParams: Promise<{ confirm_delete?: string }> };

export default async function WeeklyAdminPage({ searchParams }: Params) {
  if (!(await isSignedIn())) redirect("/admin/login");
  const { confirm_delete: confirmDelete } = await searchParams;

  if (!isSupabaseConfigured) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-20">
        <p className="rubric">Weekly majlis</p>
        <h1 className="mt-4 font-display text-4xl leading-tight">
          The database is not connected.
        </h1>
      </main>
    );
  }

  let books;
  try {
    books = await listWeeklyBooks(true);
  } catch {
    return (
      <main className="mx-auto max-w-2xl px-6 py-20">
        <p className="rubric">Weekly majlis</p>
        <h1 className="mt-4 font-display text-4xl leading-tight">
          The weekly tables are not there yet.
        </h1>
        <p className="mt-4 text-slate">
          Run{" "}
          <code className="font-mono text-sm">
            supabase/migrations/0020_weekly_majlis.sql
          </code>{" "}
          in the Supabase SQL editor and reload.
        </p>
      </main>
    );
  }
  const weekly = await getWeekly();

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/admin"
        className="font-mono text-[0.6875rem] tracking-[0.14em] text-slate uppercase hover:text-madder"
      >
        ← The register
      </Link>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <p className="rubric">Ottawa Majless</p>
          <h1 className="mt-3 font-display text-4xl leading-tight">
            Weekly majlis
          </h1>
        </div>
        <Link href="/weekly" target="_blank" className="btn btn-quiet">
          See the page
        </Link>
      </div>
      <p className="mt-4 max-w-prose text-slate">
        Everything here goes straight onto{" "}
        <code className="font-mono text-sm">/weekly</code>. After each
        gathering, change the page number on the book you read from.
      </p>

      <section className="mt-12 border-t border-line pt-8">
        <p className="rubric">The gathering</p>
        <div className="mt-6">
          <AboutForm weekly={weekly} />
        </div>
      </section>

      <section className="mt-14 border-t border-line pt-8">
        <p className="rubric">The books</p>
        {books.length === 0 ? (
          <p className="mt-4 text-slate">No books yet. Add one below.</p>
        ) : (
          <ul className="mt-6 grid gap-10">
            {books.map((book) => (
              <li
                key={book.id}
                id={`b-${book.id}`}
                className="border border-line bg-stone/40 p-5"
              >
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-display text-2xl leading-tight">
                    {book.title}
                  </h2>
                  <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-slate uppercase">
                    {book.status === "reading" ? "Reading now" : "Finished"}
                  </span>
                </div>
                <BookForm book={book} />
                <div className="mt-5 border-t border-line pt-4">
                  {confirmDelete === book.id ? (
                    <form action={removeBook} className="flex flex-wrap items-center gap-3">
                      <input type="hidden" name="id" value={book.id} />
                      <span className="text-sm text-madder">
                        Remove “{book.title}” from the page for good?
                      </span>
                      <button type="submit" className="btn btn-danger">
                        Remove it
                      </button>
                      <Link
                        href={`/admin/weekly#b-${book.id}`}
                        className="btn btn-quiet"
                      >
                        Keep it
                      </Link>
                    </form>
                  ) : (
                    <Link
                      href={`/admin/weekly?confirm_delete=${book.id}#b-${book.id}`}
                      className="font-mono text-[0.6875rem] tracking-[0.14em] text-slate uppercase hover:text-madder"
                    >
                      Remove this book
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-14 border-t border-line pt-8 pb-16">
        <p className="rubric">Add a book</p>
        <div className="mt-6">
          <BookForm />
        </div>
      </section>
    </main>
  );
}
