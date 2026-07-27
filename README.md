# Economics Mantra — Official Website

Premium marketing site for **Economics Mantra by Jyoti Narula** (Yamuna Nagar, Haryana) — Class XI–XII Economics, CUET, CA Foundation, UPSC and UG/PG coaching.

Built with React 19, Vite, Tailwind CSS v4 and Motion (animations).

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build → dist/
```

## Editing content — one file

All site content lives in **`src/config.ts`**:

| What | Where in `src/config.ts` |
|---|---|
| ⭐ Tutor photo (hero) | `TUTOR_PHOTO` — put photo at `public/tutor.jpg`, set to `"/tutor.jpg"` |
| Mentor-section photo | `FOUNDER_PHOTO` |
| Phone / WhatsApp / email / address / socials | `CONTACT` |
| Announcement ticker messages | `ANNOUNCEMENTS` |
| Courses | `COURSES` |
| PDF bank files | `PDF_BANK` — replace each `href: "#"` with a real file / Google Drive link |
| Toppers wall | `TOPPERS` — replace the sample names & scores with real toppers |
| Testimonials | `TESTIMONIALS` — replace samples with real student quotes |
| Free videos | `VIDEOS` — YouTube links + thumbnails |

The inquiry form needs no backend — it opens WhatsApp with the visitor's details pre-filled, addressed to the institute's number.

## Sections

Announcement ticker · Navbar · Hero (tutor photo slot) · Stats · Specialist-vs-mass-coaching comparison · Courses · Results wall of fame · Free PDF bank (filterable) · Teaching methodology · Free video lectures · Meet the mentor · Testimonials · Inquiry (WhatsApp) · Footer
