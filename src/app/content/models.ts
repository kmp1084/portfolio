/** A labelled URL. Used for social links, live demos, repos. */
export type Link = {
  label: string;
  href: string;        // MUST be absolute ("https://…") for external links
};

/**
 * A span of time. Stored as "YYYY-MM" strings rather than
 * pre-formatted display text, so there is ONE source of truth.
 * Display strings and timeline positions are both derived from these.
 */
export type Period = {
  start: string;        // "2018-01"
  end: string | null;   // null means "present"
};

/** One title held at a company. Several = a promotion path. */
export type Role = {
  title: string;
  period?: Period;      // only when a single title had its own span
};

/** A group of bullets, optionally named. */
export type Section = {
  heading?: string;     // "Global Network Monitoring Platform"; omit for a plain list
  bullets: string[];
  tech?: string[];      // only when a sub-project's stack differs from the role's
};

export type Experience = {
  company: string;
  industry?: string;    // "e-commerce", "healthcare"
  location?: string;
  note?: string;        // "remote, consulting engagements via TCS"
  period: Period;       // the overall span at this company
  roles: Role[];        // one or more
  summary?: string;
  sections: Section[];  // named or unnamed
  tech: string[];
  links?: Link[];
};

export type Project = {
  slug: string;         // "task-manager" — the future URL segment
  name: string;
  year: number;
  summary: string;
  bullets?: string[];
  tech: string[];
  links: Link[];        // live site, repo
  thumbnail?: string;   // path under public/
  featured: boolean;    // show on the front page?
};

export type Education = {
  degree: string;       // "MS"
  field: string;        // "Computers & Information Technology"
  institution: string;
  year: number;
  location?: string;
  href?: string;
  image?: string;       // path under public/, if you decide to use one
};

export type Profile = {
  name: string;
  tagline: string;
  location: string;
  email: string;
  links: Link[];        // GitHub, LinkedIn, résumé PDF
  about: {
    short: string[];    // one paragraph
    full: string[];     // the long version, behind the toggle
  };
};
