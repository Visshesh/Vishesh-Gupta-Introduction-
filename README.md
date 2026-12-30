<img src="public/portrait-640.webp" alt="Vishesh Gupta" width="180" align="right">

# Hi, I'm Vishesh Gupta

I'm a **full-stack developer** and Computer Science (Cyber Security) graduate of MS Ramaiah Institute of Technology, based in Bengaluru, India. I build agentic AI systems, full-stack web applications and security tooling, most recently as an intern at Zool Tech Solutions.

**[Portfolio](https://vishesh-gupta-dev.vercel.app)** · **[Resume (PDF)](public/vishesh-gupta-resume.pdf)** · **[LinkedIn](https://www.linkedin.com/in/vishesh-gupta1214)** · **[Email](mailto:visheshgupta1214@gmail.com)**

## What I work on

- **AI agents and LLM apps:** retrieval-augmented generation (RAG), LangGraph workflows, function calling and multi-agent systems.
- **Full-stack development:** React and Next.js frontends with Python (FastAPI, Flask) or Node.js backends.
- **Security:** vulnerability scanning, access control, and protecting AI apps from prompt injection.

## Experience

### Full-Stack Developer Intern, Zool Tech Solutions
*November – December 2026* · [View certificate](public/cert-zool-internship.webp)

- Built a secure AI workspace end to end with Next.js 15, React 19, TypeScript, FastAPI, Redis and Supabase.
- Document question answering over PDF, DOCX, CSV and scanned pages, with citations for each sentence and flags on unsupported claims.
- Real-time project boards over WebSockets, with presence, conflict handling and offline replay.
- LangGraph workflows that pause for human approval, and protection that stops document text from granting tool access.

### AI/ML Intern, AI Tech Gen Technologies
*October – November 2026* · [View certificate](public/cert-aitechgen-internship.webp)

- Completed the remote Artificial Intelligence and Machine Learning internship programme.

### Data Analyst Intern, Joshu Finserv
*June – October 2026*

- Checked customer information and documents for loan applications, working with banking partners.
- Found discrepancies in customer records and handled sensitive information confidentially.
- Supported web application development across frontend, backend and REST API integration.

## Projects

### Veyra AI (2026)
An AI workspace that turns documents into verified answers, plans, reports and approved actions. AI can propose changes, but nothing happens until a person approves it. The source code is private.

`Next.js` `React` `TypeScript` `FastAPI` `LangGraph` `Google Gemini` `Supabase` `pgvector` `Redis`

### Project Gundam (2026)
A four-legged robot with 12 motorised joints that sees a target, decides where to go and walks there by itself. Everything runs on one Raspberry Pi 5, with no GPU and no cloud. It detects objects at 7–15 FPS and cost under ₹35,000 in hardware, funded by an MSRIT Student Project Seed Grant. Built with Yash Budhia and H V Spurthi.

`Raspberry Pi 5` `YOLO26 nano` `OpenCV` `Python` `Flask`

### MedBot (2025)
A chatbot that answers questions about uploaded heart reports and shows the sources behind each answer. This was a team project, and it won Best Technical Project at the MSRIT hackathon.

`Node.js` `Express` `React` `MongoDB` `Google Gemini` `Hugging Face`

### Network Vulnerability Scanner (2024)
Scans many hosts, puts the most serious known vulnerabilities (CVEs) first and produces a PDF report with severity scores.

`Python` `Nmap` `Nessus API`

There is more on each project on [my portfolio](https://vishesh-gupta-dev.vercel.app/#projects).

## Skills

| Area | Tools |
| --- | --- |
| **AI** | LangChain, LangGraph, Anthropic API, OpenAI API, Google Gemini, Hugging Face, RAG, FAISS, Pinecone, pgvector, YOLO |
| **Languages** | Python, TypeScript, JavaScript, Java, C, C++, SQL |
| **Full-stack** | Next.js, React, Node.js, Express, FastAPI, Flask, GraphQL, REST, WebSockets, MongoDB, PostgreSQL, Redis, Supabase |
| **Cloud and DevOps** | Docker, GitHub Actions, AWS (EC2, S3, Lambda), Google Cloud, Vercel, Render, Sentry |
| **Testing and tools** | pytest, Vitest, Playwright, ESLint, Ruff, Git, Linux, Postman, Raspberry Pi |

## Education and certifications

- **Bachelor of Engineering in Computer Science (Cyber Security)**, MS Ramaiah Institute of Technology, Bengaluru. Graduated July 2026.
- **Google Cloud Career Launchpad, Cybersecurity track**, May 2025. [View certificate](public/cert-google-cybersecurity.webp)
- **AWS Academy Graduate, Cloud Foundations**, May 2025. [Verify on Credly](https://www.credly.com/go/Td216y7e)

## Get in touch

For roles, collaborations or a question about my work, [email me](mailto:visheshgupta1214@gmail.com) or [message me on LinkedIn](https://www.linkedin.com/in/vishesh-gupta1214). Most of my project code is in private repositories, so ask if you would like a walkthrough.

---

<details>
<summary><strong>About this repository</strong></summary>

This is the source code of [my portfolio site](https://vishesh-gupta-dev.vercel.app). It is built with Next.js 15, React 19, TypeScript and Tailwind CSS v4, and exported as static files.

Run it locally:

```bash
pnpm install
pnpm dev           # http://localhost:3000
pnpm build         # writes the static site to ./out
```

| Path | What it holds |
| --- | --- |
| `app/` | Layout, page and global styles |
| `components/` | Hero, Projects, Skills, resume viewer and effects |
| `lib/content.ts` | All of the site's text |
| `public/` | Images, certificates and the resume PDF |
| `scripts/` | Icon generator, and the source of the sample scan report and link preview image |

The scan report picture on the site is a labelled mock-up with made-up hosts.

</details>
