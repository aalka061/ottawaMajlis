export type RegistrationStatus =
  "interested" | "partial" | "confirmed" | "waitlist" | "withdrawn";

export const STATUS_ORDER: RegistrationStatus[] = [
  "interested",
  "partial",
  "confirmed",
  "waitlist",
  "withdrawn",
];

/**
 * What each state is called everywhere a person reads it. `interested` is the
 * value the database has always stored for a fresh sign-up; nobody registers
 * their interest any more, they register and then pay, so it reads as
 * "Registered — unpaid". There used to be a `contacted` state between the two,
 * from when we messaged people to ask for the fee; `0004_payment_confirms.sql`
 * folds any of those rows back into `interested`.
 *
 * `partial` is the state a fee paid in instalments sits in: money has arrived,
 * a balance is still owed, and the place is not held until it is settled.
 * Recording a payment moves someone into and out of it on its own — the status
 * follows the money rather than being kept in step by hand.
 */
export const STATUS_LABEL: Record<RegistrationStatus, string> = {
  interested: "Registered — unpaid",
  partial: "Part paid — balance due",
  confirmed: "Paid — place held",
  waitlist: "Waitlist",
  withdrawn: "Withdrawn",
};

/** The two states that still owe money, and so can be reminded. */
export const OWING_STATUSES: RegistrationStatus[] = ["interested", "partial"];

export function isOwing(status: string): boolean {
  return OWING_STATUSES.includes(status as RegistrationStatus);
}

/** Tolerates a row written before a status was retired. */
export function statusLabel(status: string): string {
  return STATUS_LABEL[status as RegistrationStatus] ?? "Registered — unpaid";
}

export type ExploreItem = {
  /** When this session is held, e.g. "Tue 12 Jan". Shown beside its number. */
  date?: string;
  title: string;
  body: string;
  /**
   * Set under the body as a list — the named things a topic covers, e.g. the
   * three rulings of the intellect, or the attributes of meaning.
   */
  items?: string[];
  /** A closing line after that list, for what it does not name outright. */
  note?: string;
};

export type Program = {
  id: string;
  slug: string;
  title: string;
  title_ar: string | null;
  tagline: string;
  term: string;
  /** The question the program opens with, set large above the summary. */
  lede: string | null;
  summary: string;
  /** The text being read, shown as the first row of the details. */
  book_note: string;
  format_note: string;
  meeting_note: string;
  location: string;
  /** Who may come, e.g. "Open to all — recommended 16 and older". */
  audience_note: string;
  /**
   * How much prior study the course assumes, e.g. "Introductory. No prior
   * study required." Its own row, apart from who may come: a student who
   * found a course harder than expected had nowhere on the page to learn it.
   */
  level_note: string;
  fee_note: string;
  /**
   * The fee as a number, beside the prose above. The prose is what the site
   * shows; this is what the register works balances out from. Null when no
   * amount has been set — then what has arrived is still known and what is
   * left is not, and nothing pretends otherwise.
   */
  fee_amount: number | null;
  /**
   * Read only in the payment confirmation email, never on the site: what
   * someone has not been sent yet, and roughly when it comes. It sits on the
   * program because it moves with the term, the way every other date does.
   */
  materials_note: string;
  capacity: number;
  registration_note: string | null;
  teacher_name: string | null;
  teacher_bio: string | null;
  teacher_photo: string | null;
  /** Where the teacher’s own work lives, linked from their name. */
  teacher_url: string | null;
  teacher_credentials: string[];
  status: "draft" | "open" | "closed";
  explore: ExploreItem[];
};

export type Registration = {
  id: string;
  program_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  heard_from: string | null;
  note: string | null;
  status: RegistrationStatus;
  admin_note: string | null;
  /**
   * When the payment confirmation went out, null until it has. It is the
   * only record that it was sent; re-sending overwrites it with the later
   * time rather than keeping a history.
   */
  payment_email_sent_at: string | null;
  /**
   * When the last payment reminder went out, null until one has. Unlike the
   * confirmation this one is expected to be sent more than once, so the
   * column holds the latest time and the register shows it beside the button.
   */
  payment_reminder_sent_at: string | null;
  /**
   * When the last part-payment receipt went out, null until one has. Like the
   * reminder it may go once per instalment, so the column holds the latest.
   */
  part_payment_email_sent_at: string | null;
  /**
   * When we last asked them which day the balance is coming, null until we
   * have. Its own column rather than the receipt's, so the two buttons on a
   * part paid row cannot claim each other's date.
   */
  date_request_email_sent_at: string | null;
  /**
   * The day the next instalment is expected, as YYYY-MM-DD, null when none
   * is. It is an arrangement written down, not a rule: nothing enforces it
   * and nothing is sent on it. Reminders are still pressed by hand.
   */
  next_payment_due: string | null;
  created_at: string;
};

/**
 * Where a question stands. Four, because asking and answering really does have
 * four endings: it arrived, it is written but not up yet, it is on the page,
 * and it was answered but is not going up — a private matter, or one answered
 * to the person alone. Taking something down is a move back to `answered`.
 */
export type QuestionStatus = "new" | "answered" | "published" | "closed";

export const QUESTION_STATUS_ORDER: QuestionStatus[] = [
  "new",
  "answered",
  "published",
  "closed",
];

export const QUESTION_STATUS_LABEL: Record<QuestionStatus, string> = {
  new: "Waiting for an answer",
  answered: "Answered — not on the site",
  published: "On the site",
  closed: "Answered privately",
};

/**
 * One question and its answer.
 *
 * The row carries two sides of the same thing. The private side — who asked,
 * and `asked`, their words as they wrote them — stays in the register. The
 * public side — `question`, `answer`, and the recording — is what the site
 * shows, and only once the status says published.
 */
export type Question = {
  id: string;
  created_at: string;
  /**
   * Who asked, taken from their registration when they asked through the
   * form. Null for a question entered in the register: one asked out loud
   * after a session, or sent in by someone not on the register at all.
   * Never shown on the site either way — an answer is published without a
   * name on it.
   */
  asker_email: string | null;
  asker_name: string | null;
  /** Their program, from their registration. Null for one tied to no term. */
  program_id: string | null;
  /**
   * Which session it came out of, as someone would say it: "Session 4", "the
   * in-person one". Free text, and optional — there is no sessions table to
   * point at, and this is a note rather than a record.
   */
  session_note: string | null;
  /** Their words, as submitted. Read in the register, never on the site. */
  asked: string;
  /**
   * The question as it goes on the page. Starts as a copy of `asked` and is
   * edited before publishing, because a question asked about one person's own
   * situation reads as a general ruling to whoever finds it next.
   */
  question: string;
  /**
   * The answer in writing. Where there is a recording this is the gist of it,
   * in two or three lines, and it is still required: audio cannot be skimmed,
   * searched, quoted, or heard by everyone.
   */
  answer: string;
  /** The recording in storage, null when the answer is written only. */
  answer_audio: string | null;
  /**
   * How long it runs, in seconds — shown on the list so nobody has to open an
   * answer to learn whether they have time for it. Null for a recording
   * linked from elsewhere, which is not ours to measure.
   */
  answer_audio_seconds: number | null;
  status: QuestionStatus;
  /** Whether they asked to be told when it is answered. */
  notify: boolean;
  /** When they were told, null until a button was pressed to tell them. */
  notified_at: string | null;
  answered_at: string | null;
  published_at: string | null;
};

/** Tolerates a row written before a status was retired. */
export function questionStatusLabel(status: string): string {
  return (
    QUESTION_STATUS_LABEL[status as QuestionStatus] ?? "Waiting for an answer"
  );
}

/**
 * One transfer that arrived. A fee settled in instalments is a list of these
 * rather than a running total: the total cannot say when the money came, and
 * a total typed over itself loses what it replaced.
 */
export type Payment = {
  id: string;
  registration_id: string;
  amount: number;
  /** The day the money landed, as YYYY-MM-DD — not the day it was recorded. */
  received_on: string;
  note: string | null;
  created_at: string;
};

/**
 * What belongs to the site rather than to any one program. One row in the
 * database, so one object here.
 */
export type Settings = {
  /**
   * Whether the form at the bottom of /questions takes anything. The archive
   * above it is unaffected either way: closing the form is how a term ends
   * without the answers going with it.
   */
  questions_open: boolean;
};

/** What the site runs on before anybody has said otherwise. */
export const DEFAULT_SETTINGS: Settings = { questions_open: true };

/**
 * The weekly majlis: the standing gathering beside the termly programs. One
 * row, like settings, saying what it is and when it meets.
 */
export type WeeklyMajlis = {
  about: string;
  meets: string;
  location: string;
  updated_at: string | null;
};

export const DEFAULT_WEEKLY: WeeklyMajlis = {
  about:
    "Once a week we sit together and read from a classical text, a few pages at a time, with explanation and room for questions. Anyone is welcome to come and listen, whether or not they are registered in a program.",
  meets: "",
  location: "",
  updated_at: null,
};

export type WeeklyBookStatus = "reading" | "finished";

/** A book read in the weekly majlis, and where the reading has got to. */
export type WeeklyBook = {
  id: string;
  title: string;
  title_ar: string | null;
  author: string | null;
  /** Where the reading picks up next. */
  current_page: number | null;
  page_note: string | null;
  /** What the book is about, in a few sentences. */
  summary: string | null;
  /** The day we began reading it, as YYYY-MM-DD. */
  started_on: string | null;
  arabic_pdf_url: string | null;
  english_pdf_url: string | null;
  status: WeeklyBookStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
};
