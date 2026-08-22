import type { Profile } from './models';

export const profile: Profile = {
  name: "Pawan Kompally",
  tagline: "Software engineer · web systems, start to finish",
  location: "San Diego, CA",
  email: "kmp1084@yahoo.com",
  links: [
    { label: "GitHub",   href: "https://github.com/kmp1084" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pawan1084/" },
    { label: "Résumé",   href: "/pawan-kompally-resume.pdf" },
  ],
  about: {
    short: [
      "I've spent the last eighteen years building substantial parts of web systems. What I want next is range: to build systems from start to finish rather than a piece at a time.",
    ],
    full: [
      "As a child I was fascinated by mechanical watches, and I still am. I think of the gears as parts of a larger algorithm: small pieces that mesh into mechanisms, and mechanisms into a movement. Software looks the same to me. I've spent eighteen years building web systems on that instinct — payment flows, order pipelines, monitoring platforms, data warehouses. The most recent one is a task manager I built end to end, on my own.",
      "What I want next is range: to understand how large web systems really work, and to build them start to finish rather than a piece at a time. It's a wide field and a long road. I don't mind the road.",
    ],
  },
};
