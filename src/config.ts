/* ============================================================================
   ECONOMICS MANTRA — SITE CONTENT CONFIG
   Everything editable about the site lives in this one file.
   ============================================================================ */

/* ⭐⭐⭐ TUTOR PHOTO ⭐⭐⭐
   To add Jyoti Ma'am's photo:
   1. Create a folder named `public` in the project root (next to index.html).
   2. Drop the photo in it, e.g.  public/tutor.jpg
   3. Change the line below to:  export const TUTOR_PHOTO: string | null = "/tutor.jpg";
   Until then, the site shows an elegant monogram placeholder. */
export const TUTOR_PHOTO: string | null = null;

/* Optional second photo used in the "Meet the Mentor" section (can be the same). */
export const FOUNDER_PHOTO: string | null = null;

export const CONTACT = {
  phone: "+91 97292 14626",
  phoneHref: "tel:+919729214626",
  whatsapp: "919729214626",
  email: "economicsmantra18@gmail.com",
  address: "Economics Mantra, Vishwakarma Mohalla, Yamuna Nagar, Haryana 135001",
  mapUrl: "https://maps.app.goo.gl/d6Js8h1VUVsrfBoH9",
  instagram: "https://www.instagram.com/economicsmantra/",
  youtube: "https://www.youtube.com/@economicsmantra30",
};

export const FOUNDER = {
  name: "Jyoti Narula",
  title: "Founder & Lead Educator",
  credentials: [
    "27+ years of teaching Economics",
    "15 years as a college lecturer",
    "10+ years of dedicated coaching",
    "XI–XII Economics Specialist | CUET Prep",
  ],
  message:
    "Teaching has always been my deepest passion. Over 27+ years — across college, school and a decade of dedicated coaching — I have guided countless students to the top of their class. My promise is simple: every student gets my personal attention, until they don't just clear the exam, but truly master Economics.",
};

export const STATS = [
  { value: 27, suffix: "+", label: "Years of Teaching Excellence" },
  { value: 100, suffix: "%", label: "Results, Year After Year" },
  { value: 50, suffix: "%", label: "Students Score 90+ Marks" },
  { value: 232, suffix: "+", label: "Free Video Lectures" },
];

export const ANNOUNCEMENTS = [
  "🎓 Admissions open for Class XI & XII (2026–27) — limited seats per batch",
  "🏆 National & District toppers, every single year",
  "💯 50% of our students score 90+ in boards",
  "🎯 New CUET 2027 target batch starting soon",
  "📚 Free PDF bank — notes, PYQs & sample papers",
  "💻 Online + Offline classes available",
];

export interface Course {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  tags: string[];
  mode: string;
  emoji: string;
  popular?: boolean;
}

export const COURSES: Course[] = [
  {
    title: "Class XI Economics",
    subtitle: "Foundation Year",
    description:
      "Build an unshakeable base in Statistics & Microeconomics — the year that decides how easy Class XII feels.",
    features: ["Statistics made simple", "Concept-first teaching", "Weekly tests & revision"],
    tags: ["CBSE", "ICSE", "State Boards"],
    mode: "Online + Offline",
    emoji: "🌱",
  },
  {
    title: "Class XII Economics",
    subtitle: "Board Excellence",
    description:
      "Macro + Indian Economic Development with PYQ drills, marking-scheme training and topper answer-sheet analysis.",
    features: ["Full syllabus + PYQs", "Answer-writing practice", "Pre-board test series"],
    tags: ["CBSE", "ICSE", "State Board"],
    mode: "Online + Offline",
    emoji: "🎓",
    popular: true,
  },
  {
    title: "CUET (UG) Economics",
    subtitle: "University Entrance",
    description:
      "Targeted CUET prep — NCERT mastery, speed drills and full-length mocks to get you into your dream university.",
    features: ["NCERT line-by-line", "Timed mock tests", "Previous year analysis"],
    tags: ["CUET 2027", "DU / Top Universities"],
    mode: "Online + Offline",
    emoji: "🎯",
    popular: true,
  },
  {
    title: "CA Foundation",
    subtitle: "Business Economics",
    description:
      "Crack Business Economics & BCK with exam-oriented practice designed around the ICAI pattern.",
    features: ["ICAI pattern practice", "Chapter-wise MCQs", "Doubt sessions"],
    tags: ["ICAI", "Commerce"],
    mode: "Online + Offline",
    emoji: "📊",
  },
  {
    title: "UPSC Economics",
    subtitle: "Optional + GS",
    description:
      "Economics optional and GS-III economy coverage with current-affairs linkage and answer-writing mentorship.",
    features: ["Optional papers I & II", "Answer-writing reviews", "Current affairs linkage"],
    tags: ["UPSC CSE", "State PCS"],
    mode: "Online",
    emoji: "🏛️",
  },
  {
    title: "UG & PG Economics",
    subtitle: "BA / BBA / MA / M.Com / MBA",
    description:
      "Semester-wise coaching for university students — advanced theory, numericals and case-study application.",
    features: ["Semester-wise coverage", "Advanced numericals", "Case-study practice"],
    tags: ["BA (H)", "BBA / MBA", "MA / M.Com"],
    mode: "Online + Offline",
    emoji: "🎖️",
  },
];

export interface PdfItem {
  title: string;
  category: string;
  type: string;
  pages: string;
  /* Replace "#" with the real file / Google Drive link when ready. */
  href: string;
}

export const PDF_CATEGORIES = ["All", "Class XI", "Class XII", "CUET", "PYQs", "Sample Papers"];

export const PDF_BANK: PdfItem[] = [
  { title: "Statistics — Formula Sheet (Mean, Median, Mode)", category: "Class XI", type: "Notes", pages: "12 pages", href: "#" },
  { title: "Correlation & Index Numbers — All Numericals", category: "Class XI", type: "Practice", pages: "18 pages", href: "#" },
  { title: "National Income — Complete PYQ Numericals", category: "Class XII", type: "PYQs", pages: "24 pages", href: "#" },
  { title: "AD–AS & Multiplier — Marking-Scheme Solutions", category: "Class XII", type: "Notes", pages: "16 pages", href: "#" },
  { title: "Foreign Exchange Rate — One-Shot Notes", category: "Class XII", type: "Notes", pages: "10 pages", href: "#" },
  { title: "Government Budget — Important Questions", category: "Class XII", type: "Practice", pages: "14 pages", href: "#" },
  { title: "CUET Economics — NCERT Rapid Revision", category: "CUET", type: "Notes", pages: "32 pages", href: "#" },
  { title: "CUET Economics — Full-Length Mock Test 1", category: "CUET", type: "Mock Test", pages: "8 pages", href: "#" },
  { title: "CBSE Boards — Last 10 Years PYQs (Chapter-wise)", category: "PYQs", type: "PYQs", pages: "64 pages", href: "#" },
  { title: "Indian Economic Development — Dates & Facts", category: "PYQs", type: "Notes", pages: "9 pages", href: "#" },
  { title: "Sample Paper 1 — Boards 2027 (with Solutions)", category: "Sample Papers", type: "Sample Paper", pages: "20 pages", href: "#" },
  { title: "Sample Paper 2 — Boards 2027 (with Solutions)", category: "Sample Papers", type: "Sample Paper", pages: "20 pages", href: "#" },
];

export interface Topper {
  /* SAMPLE DATA — replace each entry with your real toppers. */
  name: string;
  score: string;
  exam: string;
  year: string;
  note?: string;
}

export const TOPPERS: Topper[] = [
  { name: "Replace with topper name", score: "100/100", exam: "CBSE Class XII", year: "2026", note: "District Topper" },
  { name: "Replace with topper name", score: "99/100", exam: "CBSE Class XII", year: "2026", note: "National Merit" },
  { name: "Replace with topper name", score: "98/100", exam: "CBSE Class XII", year: "2026" },
  { name: "Replace with topper name", score: "200/200", exam: "CUET Economics", year: "2026", note: "Perfect Score" },
  { name: "Replace with topper name", score: "97/100", exam: "CBSE Class XII", year: "2025" },
  { name: "Replace with topper name", score: "96/100", exam: "CBSE Class XI", year: "2025" },
];

export interface Testimonial {
  /* SAMPLE DATA — replace with real student / parent testimonials. */
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Ma'am explains every concept with real-life examples — Economics stopped being scary and became my highest-scoring subject.",
    name: "Replace with student name",
    role: "Class XII, CBSE — scored 98",
  },
  {
    quote:
      "Small batches mean ma'am knows exactly where each student struggles. My doubts never waited for the next class.",
    name: "Replace with student name",
    role: "CUET Aspirant",
  },
  {
    quote:
      "We tried a big-name online platform first. The difference personal attention makes is unbelievable — results speak for themselves.",
    name: "Replace with parent name",
    role: "Parent of Class XI student",
  },
  {
    quote:
      "The PYQ drills and answer-sheet analysis before boards were game-changers. I knew exactly what examiners wanted.",
    name: "Replace with student name",
    role: "Class XII, CBSE — scored 95",
  },
];

export const VIDEOS = [
  {
    title: "Foreign Exchange Rate — Class 12 Economics | Types & Determination",
    thumb: "https://i.ytimg.com/vi/k83q6ncL6po/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=k83q6ncL6po",
  },
  {
    title: "Aggregate Demand & Related Concepts | Macroeconomics Class 12",
    thumb: "https://i.ytimg.com/vi/oXYec1q3jyU/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=oXYec1q3jyU",
  },
  {
    title: "Government Budget and the Economy | Macroeconomics | Class 12",
    thumb: "https://i.ytimg.com/vi/u_vK3D3j0zw/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=u_vK3D3j0zw",
  },
];

export const COMPARISON = {
  us: "Economics Mantra",
  them: "Large Coaching Chains",
  rows: [
    { feature: "Batch size", us: "Small, personal batches", them: "100s–1000s per batch" },
    { feature: "Who teaches you", us: "The founder herself — 27+ yrs", them: "Rotating junior faculty" },
    { feature: "Focus", us: "100% Economics, nothing else", them: "Every subject, diluted focus" },
    { feature: "Doubt clearing", us: "Direct, same-day, face-to-face", them: "App tickets & long queues" },
    { feature: "Progress tracking", us: "Personal — ma'am knows your weak chapters", them: "Automated dashboards" },
    { feature: "Answer-sheet training", us: "Topper answer-sheet analysis, marking schemes", them: "Generic video lectures" },
  ],
};
