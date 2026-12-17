<div align="center">

# Economics Mantra 📈

**Website for *Economics Mantra by Jyoti Narula*, an Economics coaching institute in Yamuna Nagar, Haryana, with 27+ years of teaching.**

[![Live site](https://img.shields.io/badge/live-economics--mantra.vercel.app-0f766e?style=for-the-badge&logo=vercel)](https://economics-mantra.vercel.app)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-animations-FF0055?style=flat-square)

<img src="docs/screenshots/home.png" alt="Economics Mantra home page" width="900">

</div>

---

## About the project

Economics Mantra coaches Class XI–XII Economics, CUET and CA Foundation students, online and in
person. This site gives the institute a premium, animated single-page home that turns visitors
into enquiries. It has **no backend and no running cost**: every enquiry goes straight to the
tutor's WhatsApp.

All the content lives in **one file**, so the institute can update courses, toppers or
announcements without touching any component code.

## Features

- **🎬 Animated throughout.** Scroll-triggered reveals, parallax hero, floating badges, count-up
  stats, a scroll-progress bar, a running announcement ticker and glowing call-to-action buttons,
  all built with Motion.
- **🖱️ Custom translucent cursor.** A soft teal cursor that follows the pointer and grows on
  click, turned off on touch devices.
- **🌗 Light and dark mode.** Follows the system setting and remembers the visitor's choice.
- **📚 Courses.** Class XI, Class XII, CUET (UG) and CA Foundation, each with features, boards
  covered and teaching mode.
- **🆚 Why a specialist.** A comparison of one expert tutor against mass coaching.
- **🏆 Results wall.** A wall of fame for board and CUET toppers.
- **📄 Free PDF bank.** Notes, PYQs, mock tests and sample papers, filterable by category.
- **🎥 Free video lectures.** Linked to the institute's YouTube channel (232+ lectures).
- **👩‍🏫 Meet the mentor and testimonials.**
- **💬 WhatsApp enquiry form.** The form needs no server: it opens WhatsApp with the student's
  details already filled in and addressed to the institute. A floating WhatsApp button sits on
  every screen.
- **📱 Mobile-first and SEO-ready.** Responsive layout, meta and Open Graph tags, and a fast
  static build with long-lived asset caching on Vercel.

<p align="center"><img src="docs/screenshots/mobile.png" alt="Mobile view" width="260"></p>

## Tech stack

| | |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS v4, custom keyframes for the ticker, glow and float effects |
| Animation | Motion (Framer Motion) |
| Icons | lucide-react |
| Hosting | Vercel. Every push to `main` deploys automatically |

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build → dist/
npm run lint     # type-check
```

## Editing the content

Everything editable is in **[`src/config.ts`](src/config.ts)**:

| What | Where in `src/config.ts` |
| --- | --- |
| Tutor photo (hero) | `TUTOR_PHOTO`: add `public/tutor.jpg`, then set it to `"/tutor.jpg"` |
| Mentor-section photo | `FOUNDER_PHOTO` |
| Phone, WhatsApp, email, address, socials | `CONTACT` |
| Stats band | `STATS` |
| Announcement ticker | `ANNOUNCEMENTS` |
| Courses | `COURSES` |
| PDF bank | `PDF_BANK`: replace each `href: "#"` with a real file or Google Drive link |
| Toppers wall | `TOPPERS` |
| Testimonials | `TESTIMONIALS` |
| Free videos | `VIDEOS` |

## Project structure

```
src/
├── config.ts            all site content
├── App.tsx              page order and theme state
├── index.css            Tailwind theme, keyframes, utilities
└── components/
    ├── Navbar.tsx       ticker, sticky nav, scroll-progress bar, theme toggle
    ├── Hero.tsx         parallax hero and stats band
    ├── Courses.tsx      why-us comparison, courses, methodology
    ├── Results.tsx      toppers wall of fame
    ├── PdfBank.tsx      filterable PDF library
    ├── Videos.tsx       free video lectures
    ├── Mentor.tsx       mentor profile and testimonials
    ├── Inquiry.tsx      WhatsApp enquiry form
    ├── Footer.tsx       footer and floating WhatsApp button
    ├── CustomCursor.tsx translucent cursor
    └── ui.tsx           shared pieces: section headings, reveal wrappers, backgrounds
```

## Deployment

Connected to Vercel through GitHub. `vercel.json` pins the Vite preset (`npm run build` → `dist`),
sets security headers and caches hashed assets for a year. No environment variables are needed.

---

<sub>Built by YAX TECH WORKS. Institute name, content and branding belong to Economics Mantra.</sub>
