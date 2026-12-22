# Vishesh Gupta: Portfolio

My personal portfolio site. I'm a Full-Stack Developer Intern at Zool Tech Solutions and a Computer Science (Cyber Security) graduate of MS Ramaiah Institute of Technology, Bengaluru. I build agentic AI systems, full-stack web applications and security tooling.

The site is a single long page with a dark, technical look. It is built with Next.js and exported as plain static files, so it can be hosted anywhere.

## What's on the page

| Section | What it shows |
| --- | --- |
| **Hero** | Name, focus areas (Applied AI · Full-stack Development · Cybersecurity), a live Bengaluru clock, and links to the projects and the resume |
| **Projects** | A project archive. Each card opens a full "project file" with the brief, what was built, results and the tech stack. It can switch between a sideways board and a list |
| **Skills** | The toolkit, filterable by AI, languages, full-stack, and cloud and tools |
| **Experience and education** | Roles, studies and certifications |
| **Resume** | A preview of the resume with a PDF download |
| **Contact** | Email (opens a new message in Gmail), LinkedIn and GitHub |

### Featured projects

- **Veyra AI**: an AI workspace (Next.js, FastAPI, Supabase, LangGraph).
- **Project Gundam**: a 12-DOF quadruped robot that tracks objects on a Raspberry Pi 5 with YOLO26 nano, with no GPU and no cloud. It reaches 14.2–15.1 FPS on the device. This was a team project with Yash Budhia and H V Spurthi.
- **MedBot** and a **Network Vulnerability Scanner**.

## Interaction details

- A loading screen on first visit, and scroll-triggered reveals
- A targeting-style cursor with page coordinates and a fading trail, plus a scroll-progress bar
- Modal "file" views with keyboard support (Esc closes them, focus stays inside), previous/next buttons and a locked background
- Responsive from 360 px phones to wide desktops
- Respects `prefers-reduced-motion`: the loader, cursor effects and marquee turn off
- Works without JavaScript: projects fall back to a plain expandable list

## Tech stack

- **Framework:** Next.js 15 (App Router, static export), React 19, TypeScript
- **Styling:** Tailwind CSS v4 and hand-written CSS with design tokens (`--bg`, `--text`, `--accent`, …)
- **Motion:** Motion (`motion/react`)
- **Icons:** lucide-react, and Simple Icons for brand logos (inlined, so only the icons the site uses are shipped)
- **Fonts:** Playfair Display, Inter and JetBrains Mono

## Running it locally

```bash
pnpm install       # or npm install
pnpm dev           # http://localhost:3000
```

Build the static site:

```bash
pnpm build         # writes the static site to ./out
```

To preview the built site, serve `./out` with any static file server. For example:

```bash
python -m http.server 4173 --directory out
```

## Project structure

```
app/            layout, page and global styles
components/     Hero, Projects, Skills, Dossier (resume), Cursor, Loader, …
lib/content.ts  all of the site's text: profile, projects, skills, experience
lib/icons.ts    generated brand-icon paths (do not edit by hand)
scripts/        gen-icons.mjs, which regenerates lib/icons.ts from simple-icons
public/         portrait, project images, certificates and the resume PDF
```

### Editing content

All of the copy lives in `lib/content.ts`. Every claim there can be traced to my resume, a project README or a project report. "Background" and "Ideas for a next version" are general reading, and the scanner picture is a labelled mock-up. To add a brand logo, add its Simple Icons slug to `scripts/gen-icons.mjs` and run:

```bash
node scripts/gen-icons.mjs
```

## Contact

- Email: [visheshgupta1214@gmail.com](mailto:visheshgupta1214@gmail.com)
- LinkedIn: [vishesh-gupta1214](https://www.linkedin.com/in/vishesh-gupta1214)
- GitHub: [Visshesh](https://github.com/Visshesh)
