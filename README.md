# Vital Fitness Studio — Website

A clean, modern 3-page website for Vital Fitness Studio, Perambur, Chennai.

Built with **Next.js 14 + TypeScript + Tailwind CSS**.

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, Stats, About snippet, Services, Gallery, Pricing, Testimonials, CTA |
| About | `/about` | Story, Facility gallery, Location + map |
| Contact | `/contact` | Contact form (Antigravity) + info panel |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

---

## Antigravity Backend Integration

The contact form in `src/app/contact/page.tsx` is pre-wired for Antigravity.

**Steps to connect:**

1. Log in to your Antigravity dashboard
2. Create a new **Form** (or use an existing lead capture form)
3. Copy the **API endpoint URL** — it looks like:
   `https://api.antigravity.io/forms/YOUR_FORM_ID`
4. Open `src/app/contact/page.tsx`
5. Find this line near the top:
   ```ts
   const ANTIGRAVITY_ENDPOINT = 'https://YOUR_ANTIGRAVITY_ENDPOINT_HERE';
   ```
6. Replace it with your real endpoint URL

The form submits these fields:
- `name` — Full name
- `phone` — Mobile number  
- `email` — Email address (optional)
- `interest` — Dropdown selection
- `message` — Free text
- `source` — `"Vital Fitness Studio Website"` (auto-set)
- `submitted_at` — ISO timestamp (auto-set)

---

## Customisation

### Colors
Edit `tailwind.config.ts` → `theme.extend.colors` to change brand colors.
- Primary red: `#E63946`
- Dark: `#0A0A0A`

### Fonts
Edit `src/app/globals.css` — Google Fonts import at the top.
Currently: **Barlow Condensed** (headlines) + **Inter** (body)

### Gym Photos
Replace files in `/public/images/`:
- `gym-floor.png` — Main strength floor photo (used in Hero)
- `gym-class.png` — Group/training area photo
- `gym-wall.png` — Studio interior photo

### Business Info
Search for and update:
- Address: "No.4/2, Paper Mills Rd..."
- Phone: "098406 19829"
- Facebook: `https://www.facebook.com/61564919845030`

---

## Project Structure

```
vital-fitness/
├── public/
│   └── images/
│       ├── gym-floor.png
│       ├── gym-class.png
│       └── gym-wall.png
├── src/
│   └── app/
│       ├── layout.tsx       ← Navbar + Footer (shared)
│       ├── globals.css      ← Fonts + base styles
│       ├── page.tsx         ← Home page
│       ├── about/
│       │   └── page.tsx     ← About page
│       └── contact/
│           └── page.tsx     ← Contact page (with Antigravity form)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Deploy to GitHub Pages / Vercel

### Vercel (recommended — free)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Framework: **Next.js** (auto-detected)
4. Click Deploy — done!

### GitHub Pages
Add to `next.config.js`:
```js
output: 'export',
basePath: '/your-repo-name',
```
Then run `npm run build` and push the `out/` folder to the `gh-pages` branch.
