"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveBook, updateWeekly } from "../actions";
import { EMPTY_FORM_STATE, type FormState } from "@/lib/form-state";
import type { WeeklyBook, WeeklyMajlis } from "@/lib/types";

function SaveButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn" disabled={pending}>
      {pending ? "Saving…" : label}
    </button>
  );
}

function Message({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <p
      role="status"
      className={`text-sm ${state.status === "error" ? "text-madder" : "text-slate"}`}
    >
      {state.message}
    </p>
  );
}

function Field({
  name,
  label,
  hint,
  error,
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="field-label" htmlFor={name}>
        {label}
      </label>
      {hint ? <p className="mt-1 text-sm text-slate">{hint}</p> : null}
      <div className="mt-2">{children}</div>
      {error ? <p className="mt-1.5 text-sm text-madder">{error}</p> : null}
    </div>
  );
}

export function AboutForm({ weekly }: { weekly: WeeklyMajlis }) {
  const [state, action] = useActionState(updateWeekly, EMPTY_FORM_STATE);
  return (
    <form action={action} className="grid gap-6">
      <Field
        name="about"
        label="What it is"
        hint="The paragraph at the top of the page. Blank lines start a new paragraph."
      >
        <textarea
          id="about"
          name="about"
          rows={6}
          defaultValue={weekly.about}
          className="field-input"
        />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="meets" label="When" hint="e.g. Every Friday · 8:00 pm ET">
          <input
            id="meets"
            name="meets"
            defaultValue={weekly.meets}
            className="field-input"
          />
        </Field>
        <Field name="location" label="Where" hint="e.g. Online on Zoom">
          <input
            id="location"
            name="location"
            defaultValue={weekly.location}
            className="field-input"
          />
        </Field>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <SaveButton label="Save" />
        <Message state={state} />
      </div>
    </form>
  );
}

/** One book, or with no `book` an empty form that adds one. */
export function BookForm({ book }: { book?: WeeklyBook }) {
  const [state, action] = useActionState(saveBook, EMPTY_FORM_STATE);
  const err = state.fieldErrors;
  const p = book ? `${book.id}-` : "new-";

  return (
    <form action={action} className="grid gap-5">
      {book ? <input type="hidden" name="id" value={book.id} /> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name={`${p}title`} label="Title" error={err.title}>
          <input
            id={`${p}title`}
            name="title"
            defaultValue={book?.title ?? ""}
            className="field-input"
            required
          />
        </Field>
        <Field name={`${p}title_ar`} label="Title in Arabic">
          <input
            id={`${p}title_ar`}
            name="title_ar"
            lang="ar"
            dir="rtl"
            defaultValue={book?.title_ar ?? ""}
            className="field-input"
          />
        </Field>
        <Field name={`${p}author`} label="Author">
          <input
            id={`${p}author`}
            name="author"
            defaultValue={book?.author ?? ""}
            className="field-input"
          />
        </Field>
        <Field
          name={`${p}current_page`}
          label="We are at page"
          error={err.current_page}
        >
          <input
            id={`${p}current_page`}
            name="current_page"
            type="number"
            min={1}
            inputMode="numeric"
            defaultValue={book?.current_page ?? ""}
            className="field-input"
          />
        </Field>
      </div>
      <Field
        name={`${p}summary`}
        label="What the book is about"
        hint="A few sentences, shown under the title. Blank lines start a new paragraph."
      >
        <textarea
          id={`${p}summary`}
          name="summary"
          rows={5}
          defaultValue={book?.summary ?? ""}
          className="field-input"
        />
      </Field>
      <Field
        name={`${p}started_on`}
        label="Started reading on"
        hint="Optional. Leave empty if you are not sure."
        error={err.started_on}
      >
        <input
          id={`${p}started_on`}
          name="started_on"
          type="date"
          defaultValue={book?.started_on ?? ""}
          className="field-input sm:max-w-60"
        />
      </Field>
      <Field
        name={`${p}page_note`}
        label="Note on where we are"
        hint="Optional, e.g. “Chapter on patience, second section”."
      >
        <input
          id={`${p}page_note`}
          name="page_note"
          defaultValue={book?.page_note ?? ""}
          className="field-input"
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          name={`${p}arabic_pdf_url`}
          label="Arabic PDF link"
          error={err.arabic_pdf_url}
        >
          <input
            id={`${p}arabic_pdf_url`}
            name="arabic_pdf_url"
            type="url"
            placeholder="https://"
            defaultValue={book?.arabic_pdf_url ?? ""}
            className="field-input"
          />
        </Field>
        <Field
          name={`${p}english_pdf_url`}
          label="English PDF link"
          error={err.english_pdf_url}
        >
          <input
            id={`${p}english_pdf_url`}
            name="english_pdf_url"
            type="url"
            placeholder="https://"
            defaultValue={book?.english_pdf_url ?? ""}
            className="field-input"
          />
        </Field>
        <Field name={`${p}status`} label="Status">
          <select
            id={`${p}status`}
            name="status"
            defaultValue={book?.status ?? "reading"}
            className="field-input"
          >
            <option value="reading">Reading now</option>
            <option value="finished">Finished — listed under “read before”</option>
          </select>
        </Field>
        <Field
          name={`${p}sort_order`}
          label="Order"
          hint="Lower numbers are listed first."
          error={err.sort_order}
        >
          <input
            id={`${p}sort_order`}
            name="sort_order"
            type="number"
            defaultValue={book?.sort_order ?? 0}
            className="field-input"
          />
        </Field>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <SaveButton label={book ? "Save the book" : "Add the book"} />
        <Message state={state} />
      </div>
    </form>
  );
}
