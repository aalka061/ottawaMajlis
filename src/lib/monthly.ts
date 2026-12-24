/**
 * The monthly gathering for the Islamic occasions. One gathering at a time,
 * written out by hand: replace NEXT_GATHERING when the next one is announced.
 *
 * Times carry Ottawa's offset, so "has it happened yet" is answered in Ottawa
 * whatever the server's clock is set to. Once `ends` has passed, the site
 * stops advertising it and says the next date is still to come.
 */
export type Gathering = {
  occasion: string;
  /** What is read, e.g. al-Manẓūma al-Rajabiyya. */
  reading: string;
  /** The text itself, to read along from. Kept in the majless R2 bucket. */
  texts: { label: string; detail: string; url: string }[];
  dateLabel: string;
  hijriLabel: string;
  startLabel: string;
  venue: string;
  address: string;
  programme: { time: string; item: string }[];
  rsvpUrl: string;
  rsvpByLabel: string;
  /** End of the day RSVPs close, in Ottawa. */
  rsvpBy: string;
  /** When the gathering is over, in Ottawa. */
  ends: string;
};

export const NEXT_GATHERING: Gathering = {
  occasion: "the sacred month of Rajab",
  reading: "al-Manẓūma al-Rajabiyya",
  texts: [
    {
      label: "Arabic with English translation",
      detail: "PDF, 36 pages",
      url: "https://pub-4354503a318a48918674ba2f5dbd48ed.r2.dev/monthly/rajab-1448/rajabiyya-arabic-english.pdf",
    },
    {
      label: "Arabic",
      detail: "PDF, 24 pages",
      url: "https://pub-4354503a318a48918674ba2f5dbd48ed.r2.dev/monthly/rajab-1448/rajabiyya-arabic.pdf",
    },
  ],
  dateLabel: "Saturday 26 December 2026",
  hijriLabel: "17 Rajab 1448",
  startLabel: "5:00 PM",
  venue: "CCOC Meeting Room",
  address: "2100 Scott Street",
  programme: [
    { time: "5:00", item: "Welcome and tea" },
    { time: "5:30", item: "Manẓūma" },
    { time: "7:00", item: "ʿIshāʾ in jamāʿa, followed by dinner" },
    { time: "8:00", item: "Close" },
  ],
  rsvpUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLScpsVI-AapN0AQoHDkJpHReJtlMImvVSw4WOLmEcCYHweK2_A/viewform",
  rsvpByLabel: "Tuesday 22 December",
  rsvpBy: "2026-12-22T23:59:59-05:00",
  ends: "2026-12-26T20:00:00-05:00",
};

/** The gathering still ahead, or null once the last one announced is over. */
export function upcomingGathering(now = new Date()): Gathering | null {
  return now < new Date(NEXT_GATHERING.ends) ? NEXT_GATHERING : null;
}

export function rsvpOpen(gathering: Gathering, now = new Date()): boolean {
  return now <= new Date(gathering.rsvpBy);
}
