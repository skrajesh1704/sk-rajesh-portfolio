# Sk Rajesh (RJ) — Developer Portfolio

Personal portfolio website for **Sk Rajesh (RJ)** — Flutter Developer, Software Engineer, and aspiring Full-Stack Developer.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (custom Dark & Light theme tokens)
- **Animations:** Framer Motion (with `reduced-motion` support)
- **Icons:** Lucide React + custom vector technology marks
- **Contact Form:** EmailJS (`@emailjs/browser`) with `mailto:` fallback

## Project Structure

```text
src/
  assets/               # Portrait and static media
  components/
    common/             # Reusable UI primitives (SectionHeading, TechIcon, BackToTop)
    layout/             # Sticky Navbar & Footer
    projects/           # ProjectCard, ProjectMockup, ProjectModal
    sections/           # Hero, About, Skills, Projects, Experience, Education, Achievements, Contact
  data/                 # Typed content files (update portfolio content here)
  hooks/                # useTheme, useActiveSection
  pages/                # HomePage
  styles/               # Tailwind CSS v4 & theme CSS variables
  types/                # TypeScript interfaces
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables** (optional for local dev, recommended for production)
   Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   Fill in your EmailJS credentials and profile links:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
   - `VITE_GITHUB_URL`
   - `VITE_CONTACT_EMAIL`
   - `VITE_CV_URL` (optional; defaults to `/Sk_Rajesh_CV.pdf`)

3. **Run development server**

   ```bash
   npm run dev
   ```

4. **Typecheck and build for production**
   ```bash
   npm run typecheck
   npm run build
   ```

## Updating Content

- **Profile & Bio:** `src/data/profile.ts`
- **Portrait Image:** Replace `src/assets/rj-portrait.png`
- **CV / Resume PDF:** Replace `public/Sk_Rajesh_CV.pdf` (or set `VITE_CV_URL`)
- **Skills:** `src/data/skills.ts`
- **Projects:** `src/data/projects.ts`
- **Experience:** `src/data/experience.ts`
- **Education:** `src/data/education.ts`
- **Achievements:** `src/data/achievements.ts` (set `certificateImage` when ready)

## Deployment on Cloudflare Pages

1. Push this repository to GitHub or GitLab.
2. In the Cloudflare Dashboard, go to **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
3. Configure the build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add your environment variables (`VITE_EMAILJS_*`, `VITE_GITHUB_URL`, `VITE_CONTACT_EMAIL`, etc.) under **Settings** -> **Environment variables**.
5. `public/_redirects` is already included (`/* /index.html 200`) for SPA routing fallback.
6. To attach a custom domain, go to **Custom domains** in your Cloudflare Pages project and follow the DNS setup.
