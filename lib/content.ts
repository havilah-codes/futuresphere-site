import type { FeatureTab } from "@/components/FeatureTabs";
/**
 * All page copy for the FutureSphere Business & Innovation Hub landing page.
 *
 * Copy is kept verbatim from inspo.html (the approved wireframe).
 * Placeholder content is marked with TODO — nothing here invents real
 * people, companies, numbers, dates, quotes or contact details.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface ProgramLink {
  label: string;
  href: string;
}

export interface ProgressRow {
  name: string;
  /** Completion width for the visual bar, 0–100. */
  percent: number;
  /** Human-readable duration label. */
  duration: string;
}

export interface KanbanCard {
  title: string;
  /** Highlighted (e.g. currently active) card. */
  highlighted?: boolean;
}

export interface KanbanColumn {
  title: string;
  cards: KanbanCard[];
}

export interface Program {
  id: string;
  /** Single-line accessible title. */
  title: string;
  /** Two-line visual title (wireframe uses a line break). */
  titleLines: [string, string];
  description: string;
  link: ProgramLink;
  features: FeatureTab[];
  /** Photo for the `.ph` slot. */
  photo?: Photo;
}

export interface AudienceCard {
  title: string;
  description: string;
  link: ProgramLink;
  /** Isometric cube offsets, matching the wireframe `data-c` values. */
  cubes: Array<{ dx: number; dy: number }>;
}

export interface Photo {
  /** Path under /public. */
  src: string;
  /** Accessible alt text. */
  alt: string;
}

export interface Partner {
  name: string;
  /** Logo asset under /public/brands; falls back to a text wordmark. */
  logo?: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface TimelineItem {
  /** Event date, or a “Date to be confirmed” placeholder. */
  date: string;
  title: string;
  description: string;
}

export interface QuoteCard {
  quote: string;
  /** Attribution placeholder. */
  attribution: string;
  background: string;
}

/* ------------------------------------------------------------------ */
/* Site-wide                                                           */
/* ------------------------------------------------------------------ */

export const site = {
  name: "FutureSphere",
  wordmark: "FutureSphere",
  fullName: "FutureSphere Business & Innovation Hub",
  tagline: "Skills, tools and community for people and businesses going digital.",
  /** TODO: replace with the real domain email address. */
  email: "hello@yourdomain.com",
  /** Exact address from the wireframe — do not reword. */
  address: "FutureSphere BIHub, 2nd Floor, Matoris Place, Chief G U Ake Road, Eliozu, Port Harcourt",
  /** Exact phone numbers from the wireframe. */
  phones: ["+234 805 514 4776", "+234 706 717 3164"],
  city: "Port Harcourt",
} as const;

export const metadataContent = {
  title: "FutureSphere Business & Innovation Hub",
  description:
    "FutureSphere is Port Harcourt’s hub for digital training, startup incubation, small business tools and workspace. Learn the skills. Build the business.",
} as const;

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */

export const programsNavLabel = "Programs";

export const programLinks: ProgramLink[] = [
  { label: "Digital skills training", href: "#training" },
  { label: "Startup incubation", href: "#incubation" },
  { label: "MSME digitalisation", href: "#msme" },
  { label: "Office spaces", href: "#spaces" },
];

export const navLinks: NavLink[] = [
  { label: "Latest", href: "#latest" },
  { label: "Stories", href: "#stories" },
  { label: "Visit us", href: "#contact" },
];

export const navCta = { label: "Get started", href: "#contact" } as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  heading: "Learn the skills. Build the business.",
  lead: "FutureSphere is Port Harcourt’s hub for digital training, startup incubation, small business tools and workspace.",
  primaryCta: { label: "Choose your path", href: "#paths" },
  secondaryCta: { label: "See what’s on", href: "#latest" },
  /** TODO: confirm the cohort date with the programme team. */
  chipLabel: "Next cohort",
  chipText: "Tech Bootcamp starts 18 January",
} as const;

/* ------------------------------------------------------------------ */
/* Partners marquee                                                    */
/* ------------------------------------------------------------------ */

export const partnersLabel = "Working with";

export const partners: Partner[] = [
  { name: "Impact Investors Foundation", logo: "/brands/iif.png" },
  { name: "NITDA", logo: "/brands/nitda-transparent.png" },
  { name: "StartupSouth", logo: "/brands/startupsouth.png" },
  { name: "SSEAN", logo: "/brands/ssean.png" },
];

export const partnersAriaLabel = `Partners: ${partners.map((p) => p.name).join(", ")}`;

/* ------------------------------------------------------------------ */
/* Statement + audience cards                                          */
/* ------------------------------------------------------------------ */

export const statement = {
  strong: "A hub for people building with technology.",
  muted: "Training, incubation, digital tools for small businesses and workspace, all in one place.",
} as const;

export const audienceCards: AudienceCard[] = [
  {
    title: "For individuals",
    description: "Job-ready digital skills through hands-on, cohort-based training.",
    link: { label: "Explore training", href: "#training" },
    cubes: [{ dx: 0, dy: 0 }],
  },
  {
    title: "For startups",
    description: "Mentorship, community and workspace to take an idea to market.",
    link: { label: "Explore incubation", href: "#incubation" },
    cubes: [
      { dx: -22, dy: 14 },
      { dx: 22, dy: 14 },
      { dx: 0, dy: -6 },
    ],
  },
  {
    title: "For small businesses",
    description: "Practical digital tools that cut costs and bring in customers.",
    link: { label: "Explore digitalisation", href: "#msme" },
    cubes: [
      { dx: -26, dy: 22 },
      { dx: 0, dy: 8 },
      { dx: 26, dy: -6 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Programs                                                            */
/* ------------------------------------------------------------------ */

export const digitalSkillsProgram: Program = {
  id: "training",
  title: "Digital skills training",
  titleLines: ["Digital skills", "training"],
  description: "Small cohorts, real projects and career support, for beginners and working professionals.",
  link: { label: "Enrol now", href: "#contact" },
  features: [
      // TODO: replace placeholder copy with approved course/career details.
      {
        id: "courses",
        label: "Courses",
        body: "Instructor-led and self-paced courses in digital skills, built around practical exercises you can apply at work or on your own projects.",
      },
      {
        id: "bootcamps",
        label: "Bootcamps",
        body: "Short, intensive cohorts with live sessions, hands-on projects and feedback, for people who want to move quickly.",
      },
      {
        id: "certificates",
        label: "Certificates",
        body: "Certificates for courses and bootcamps you complete, to show employers and clients what you can do.",
      },
      {
        id: "career-support",
        label: "Career support",
        body: "CV and profile reviews, interview practice and help finding opportunities after you finish.",
      },
    ],
  photo: { src: "/skills-training.webp", alt: "Trainees working at laptops" },
};

export const trainingProgress: ProgressRow[] = [
  { name: "Web development", percent: 82, duration: "12 wks" },
  { name: "Data analysis", percent: 64, duration: "8 wks" },
  { name: "Digital marketing", percent: 91, duration: "6 wks" },
  { name: "Product design", percent: 47, duration: "10 wks" },
];

export const incubationProgram: Program = {
  id: "incubation",
  title: "Startup incubation",
  titleLines: ["Startup", "incubation"],
  description: "Validate, build and launch with mentors, peers and a place to work.",
  link: { label: "Apply to join", href: "#contact" },
  features: [
      // TODO: replace placeholder copy with approved incubation details.
      {
        id: "mentorship",
        label: "Mentorship",
        body: "One-to-one and group sessions with mentors who have built and run businesses. Sessions focus on what your startup needs right now.",
      },
      {
        id: "pitch-days",
        label: "Pitch days",
        body: "Regular pitch days where founders present progress to peers, mentors and invited investors, then get honest feedback.",
      },
      {
        id: "workspace",
        label: "Workspace",
        body: "Shared desks, meeting rooms and event space in the hub while you validate, build and grow.",
      },
      {
        id: "investor-access",
        label: "Investor access",
        body: "Meet investors at incubation sessions and pitch days. What’s available depends on the current cohort.",
      },
    ],
  photo: { src: "/startup-incubation.webp", alt: "Founders in a workshop" },
};

export const incubationBoard: KanbanColumn[] = [
  {
    title: "Idea",
    cards: [{ title: "Farm logistics app" }, { title: "Tutor marketplace" }],
  },
  {
    title: "Validate",
    cards: [{ title: "Payments for market traders", highlighted: true }],
  },
  { title: "Build", cards: [{ title: "Clinic booking tool" }] },
  { title: "Launch", cards: [{ title: "Delivery startup" }] },
];

export const msmeProgram: Program = {
  id: "msme",
  title: "MSME digitalisation",
  titleLines: ["MSME", "digitalisation"],
  description: "We help small and medium businesses adopt digital tools for sales, stock and payments.",
  link: { label: "Book a consultation", href: "#contact" },
  features: [
      // TODO: replace placeholder copy with approved MSME digitalisation details.
      {
        id: "online-sales",
        label: "Online sales",
        body: "Set up an online shopfront so customers can find and buy from you anywhere, with digital ordering.",
      },
      {
        id: "payments",
        label: "Payments",
        body: "Accept digital and mobile payments, keep track of transactions and keep cleaner records.",
      },
      {
        id: "inventory",
        label: "Inventory",
        body: "Track stock so you know what you have, avoid selling what you can’t deliver and order with confidence.",
      },
      {
        id: "visibility",
        label: "Visibility",
        body: "Be found by more customers: a clear business profile, better listings and simple marketing.",
      },
    ],
  photo: { src: "/sme-digitalization.webp", alt: "Small business owner at a shop counter" },
};

/** Bar heights (percent) for the rising-sales chart. */
export const salesChartBars = [28, 40, 36, 55, 68, 80, 96];
export const salesChartLabel = "Rising sales chart";

export const spacesProgram: Program = {
  id: "spaces",
  title: "Office spaces",
  titleLines: ["Office", "spaces"],
  description: "Flexible desks and rooms for focused work, meetings and events. Pick a time to try the booking flow.",
  link: { label: "Book a space", href: "#contact" },
  features: [
      // TODO: replace placeholder copy with approved workspace details.
      {
        id: "hot-desks",
        label: "Hot desks",
        body: "Flexible shared desks for focused work, on drop-in or subscription terms, in a hub with community around you.",
      },
      {
        id: "meeting-rooms",
        label: "Meeting rooms",
        body: "Private meeting rooms to book for calls, meetings, workshops and presentations.",
      },
      {
        id: "event-space",
        label: "Event space",
        body: "Larger space for launches, training and community events. Enquire to check availability.",
      },
    ],
  photo: { src: "/office-spaces.webp", alt: "Desks in use, with people" },
};

/* ------------------------------------------------------------------ */
/* Booking slots (demo interaction only)                               */
/* ------------------------------------------------------------------ */

export interface BookingSlot {
  time: string;
  disabled?: boolean;
}

export const bookingSlots: BookingSlot[] = [
  { time: "09:00" },
  { time: "10:00" },
  { time: "11:00", disabled: true },
  { time: "12:00" },
  { time: "13:00" },
  { time: "14:00", disabled: true },
  { time: "15:00" },
  { time: "16:00" },
];

export const bookingStatusDefault = "Select a time slot.";
/** Matches the wireframe status line. */
export const bookingStatusHeld = (time: string) =>
  `Desk held for ${time}. Confirm in the booking form.`;

/* ------------------------------------------------------------------ */
/* Impact band                                                         */
/* ------------------------------------------------------------------ */

export const impact = {
  heading: "Skills, startups and small businesses,",
  headingMuted: "growing together.",
} as const;

export const impactStats: Stat[] = [
  { value: "2,000+", label: "professionals trained" },
  { value: "150+", label: "startups supported" },
  { value: "500+", label: "MSMEs digitised" },
  { value: "90%", label: "placed in jobs" },
];

/* ------------------------------------------------------------------ */
/* Inside the hub                                                      */
/* ------------------------------------------------------------------ */

/**
 * Blog section (hardcoded placeholders; TODO: wire up dynamic blogging).
 * Keep the `.gal` layout + `.big` / `.wide` spans. No real dates, people,
 * external links or invented source content.
 */
export interface BlogPost {
  src: string;
  alt: string;
  /** Blog title. */
  title: string;
  /** Short excerpt / supporting text. */
  excerpt?: string;
  /** Read More target; `#` placeholder until real posts exist. */
  href?: string;
  span?: "normal" | "big" | "wide";
}

export const insideHub = {
  heading: "Inside the hub",
  readMoreLabel: "Read More",
  posts: [
    {
      src: "/skills-training.webp",
      alt: "A live training session",
      title: "Learning digital skills for real work",
      excerpt: "Short notes from inside the hub on how learners practise, build and share work.",
      href: "#",
      span: "big" as const,
    },
    {
      src: "/startup-incubation.webp",
      alt: "Founders pitching",
      title: "Startups testing ideas before building",
      href: "#",
      span: "normal" as const,
    },
    {
      src: "/office-spaces.webp",
      alt: "The workspace",
      title: "Working and meeting at the hub",
      href: "#",
      span: "normal" as const,
    },
    {
      src: "/sme-digitalization.webp",
      alt: "Community event",
      title: "Community events and digital tools for small businesses",
      href: "#",
      span: "wide" as const,
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Latest from the hub                                                 */
/* ------------------------------------------------------------------ */

export const latest = {
  heading: "Latest from the hub",
} as const;

export const timelineItems: TimelineItem[] = [
  {
    /** TODO: confirm the event date. */
    date: "18 Jan 2026",
    title: "Tech Bootcamp begins",
    description: "Ages 10–15. Three months, hands-on coding.",
  },
  {
    /** TODO: confirm the event date. */
    date: "Date to be confirmed",
    title: "Founders’ Clinic",
    description: "One-to-one sessions with mentors.",
  },
  {
    /** TODO: confirm the event date. */
    date: "Date to be confirmed",
    title: "MSME Open Day",
    description: "See digital tools at work in real shops.",
  },
  {
    /** TODO: confirm the event date. */
    date: "Date to be confirmed",
    title: "New incubation cohort",
    description: "Applications open soon.",
  },
];

/* ------------------------------------------------------------------ */
/* Quotes                                                              */
/* ------------------------------------------------------------------ */

export const quoteCards: QuoteCard[] = [
  {
    /** TODO: replace placeholder attribution with a real, consented quote source. */
    quote: "“I joined with no coding experience and had my first developer job within four months.”",
    attribution: "Name, role at company · Skills graduate",
    background: "#8dc63f",
  },
  {
    /** TODO: replace placeholder attribution with a real, consented quote source. */
    quote: "“The mentors made us test the idea before building it. That saved us months.”",
    attribution: "Name, startup name · Incubation cohort",
    background: "#bfe6df",
  },
];

/* ------------------------------------------------------------------ */
/* Closing CTA                                                         */
/* ------------------------------------------------------------------ */

export const closingCta = {
  heading: "Built in Port Harcourt. Open to everyone.",
  primaryCta: { label: "Get started", href: "#contact" },
  secondaryCta: { label: "Visit the hub", href: "#contact" },
} as const;

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contactContent = {
  heading: "Talk to us",
  lead: "Questions about programs, services or spaces? We reply within two working days.",
  submitLabel: "Send message",
  successMessage: "Message sent. We’ll reply within two working days.",
  /** TODO: embed a real map (e.g. iframe/JS embed) for FutureSphere Hub. */
  mapLabel: "Embedded map: FutureSphere Hub",
  addressLabel: "Address",
  callLabel: "Call",
  emailLabel: "Email",
} as const;

/** Validation copy, matching the wireframe. */
export const contactValidation = {
  nameRequired: "Enter your name.",
  emailRequired: "Enter your email.",
  emailInvalid: "Enter an email like name@example.com.",
  messageRequired: "Enter your message.",
} as const;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footerPrograms: ProgramLink[] = [
  { label: "Skills training", href: "#training" },
  { label: "Incubation", href: "#incubation" },
  { label: "MSME digitalisation", href: "#msme" },
  { label: "Office spaces", href: "#spaces" },
];

export const eventNews = {
  heading: "Event news",
  emailLabel: "Email",
  placeholder: "Your email",
  submitLabel: "Subscribe",
} as const;

export const footerCopyright = `© 2026 ${site.fullName}`;
