export type Social = { label: "LinkedIn" | "Facebook" | "Instagram"; href: string };

export type Highlight = { label: string; sub: string };

export type Role = {
  role: string;
  company: string;
  subtitle?: string;
  tag?: string;
  link?: string;
  period: string;
  isCurrent: boolean;
  desc: string;
};

export type Education = {
  degree: string;
  short: string;
  school: string;
  start: number;
  end: number | "Present" | "Graduated";
};

export type Stat = { value: number; prefix?: string; label: string };

export type NavItem = { label: string; href: `#${string}` };

const experience: Role[] = [
  {
    role: "Head of Marketing",
    company: "GrayVally Software Solutions",
    link: "https://grayvally.tech",
    period: "Dec 2025 - Present",
    isCurrent: true,
    desc: "Leading strategic brand communication and market positioning for a growing software firm.",
  },
  {
    role: "Owner",
    company: "VEPHYR",
    subtitle: "Luxury Clothing Company",
    tag: "FOUNDER",
    // TODO: get the VEPHYR start year from Shafin.
    period: "Present",
    isCurrent: true,
    desc: "Founded and managing a luxury fashion brand, overseeing supply chain, design, and sales.",
  },
  {
    role: "Freight Dispatcher",
    company: "Auto Transport LLC",
    period: "Oct 2023 - Dec 2024",
    isCurrent: false,
    desc: "Coordinated field personnel and optimized delivery routes. Prepared strategic reports for management.",
  },
  {
    role: "Event Manager",
    company: "Shahajjer Dakpion",
    // TODO: confirm the Event Manager dates (Jun 2015 to Jun 2020) with Shafin.
    period: "Jun 2015 - Jun 2020",
    isCurrent: false,
    desc: "Managed large-scale seminars and donation programs, establishing smooth operational workflows.",
  },
];

const education: Education[] = [
  {
    degree: "Bachelor of Business Administration",
    short: "BBA",
    school: "University of Liberal Arts Bangladesh (ULAB)",
    start: 2021,
    // TODO: get Shafin's BBA graduation year and replace "Graduated" with it.
    end: "Graduated",
  },
  {
    degree: "High School Diploma",
    short: "High School Diploma",
    school: "Onnesha International School & College",
    // TODO: confirm dates with Shafin (2004 to 2018 looks wrong).
    start: 2004,
    end: 2018,
  },
];

const socials: Social[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammad-shafin-al-rahi-b43b5b177/" },
  { label: "Facebook", href: "https://www.facebook.com/Shafin.AR.7" },
  // TODO: confirm with Shafin whether the personal Instagram stays.
  { label: "Instagram", href: "https://www.instagram.com/viper_ar_69" },
];

export const site = {
  name: "Mohammad Shafin Al Rahi",
  shortName: "Shafin Al Rahi",
  firstName: "Shafin",
  lastName: "Al Rahi",
  role: "Business Admin & Logistics Specialist",
  tagline: "Strategic Logistics & Brand Management",
  url: "https://shafinar.space",
  location: { city: "Dhaka", country: "Bangladesh", short: "Dhaka, BD", coords: "23.81°N 90.41°E" },
  availability: "Open for Business Opportunities",
  bio: {
    kicker: "Hello, I am Shafin",
    statement:
      "BBA graduate from ULAB, Dhaka. A Business Admin & Logistics Specialist with proven skills in Freight Dispatching, Event Management, and Luxury Brands (VEPHYR).",
    accentWords: ["Logistics", "Event", "Brands"],
  },
  stats: [
    { value: 5, label: "Years in events" },
    { value: 4, label: "Roles held" },
    { value: 2025, prefix: "Dec", label: "Current role since" },
  ] satisfies Stat[],
  ctas: { primary: "Let's Talk", secondary: "See My Journey" },
  highlights: [
    { label: "Logistics", sub: "Dispatching & Routing" },
    { label: "Management", sub: "Events & Teams" },
    { label: "Business", sub: "BBA Graduate" },
  ] satisfies Highlight[],
  experienceHeading: "The Route",
  experienceManifest: "Professional History",
  experience,
  skillsHeading: "Skills",
  skills: [
    "Logistics Dispatching",
    "Event Coordination",
    "Strategic Planning",
    "Luxury Brand Management",
    "Customer Relations",
    "Report Preparation",
  ],
  education,
  contact: {
    blurb: "Whether you need logistics strategies, event coordination, or brand management, I am ready to assist.",
    email: "shafin148@gmail.com",
    phone: { display: "+880 170 336 3032", tel: "+8801703363032" },
    // TODO: replace the placeholder /cv.pdf with Shafin's real CV.
    cv: "/cv.pdf",
  },
  socials,
  portrait: { src: "/images/portrait.jpg", alt: "Portrait of Mohammad Shafin Al Rahi", width: 3024, height: 4032 },
  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
} as const;

export type Site = typeof site;
