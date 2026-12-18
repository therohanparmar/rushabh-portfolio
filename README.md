# Rushabh Makwana · Portfolio

One-page portfolio built with Next.js (App Router), Tailwind CSS and Motion.

## Editing content

**All text, links, skills, experience, awards and projects live in [`data/content.json`](data/content.json).**
Edit that file and the page updates. You don't need to touch any component.

| Key | Section |
| --- | --- |
| `site` | Name, role, email, phone, `photo`, CV link, SEO description, site URL |
| `socials` | Social icons in the footer and contact section (empty `url` hides one) |
| `nav`, `navCta` | Header menu (links point to section ids) |
| `hero` | Greeting, title, tagline, badges, button labels |
| `about` | About me paragraphs, bolded phrases, stats |
| `skills` | Skill cards: `icon` name (see `components/Icon.jsx`) and brand `color` |
| `experience` | Jobs. Dates are `YYYY-MM`; leave `end` empty for "Present". Durations are calculated. Optional `logo` path |
| `awards` | Awards & education cards (`icon`: `trophy` or `education`) |
| `work` | Projects with filter categories. Set `image` to a screenshot path, otherwise `tile` draws a coloured tile |
| `contact`, `footer`, `notFound` | Contact form text, footer, 404 page |

Put images (photo, logos, screenshots) in `public/` and reference them as `/file.png`.

## Setup

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000
```

- `NEXT_PUBLIC_W3FORMS_ACCESS_KEY`: a [Web3Forms](https://web3forms.com) key to send the contact form. Without it, the form opens the visitor's email app.
- `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: Google Analytics and Search Console (optional).

## Before going live

- Set `site.url` to the real domain.
- Add `site.photo`, plus LinkedIn and GitHub URLs under `socials`.
