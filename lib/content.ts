// All copy on the site. Sources: the October 2026 resume (education, experience,
// skills, four of the projects), the Veyra AI README plus its stack table, and the
// Project Gundam report and write-up (hardware, software, measured results), and the MedBot README
// and architecture diagram. The "Background" and "Ideas for a next version" sections are general reading with their
// sources linked, not claims about what was built. The chat and scanner pictures are mock-ups (scripts/visuals) and say so.
// Nothing here should be added unless it can be traced to one of those.

export const PROFILE = {
  first: 'Vishesh',
  last: 'Gupta',
  roles: ['Applied AI', 'Full-stack Development', 'Cybersecurity'],
  location: 'Bengaluru, India',
  github: 'https://github.com/Visshesh',
  linkedin: 'https://www.linkedin.com/in/vishesh-gupta1214',
  email: 'visheshgupta1214@gmail.com',
  // Opens a new message to the address in Gmail on the web (or the Gmail app on a phone)
  gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=visheshgupta1214@gmail.com',
  resume: '/vishesh-gupta-resume.pdf',
  summary:
    'Full-Stack Developer Intern at Zool Tech Solutions and a Computer Science (Cyber Security) graduate of MS Ramaiah Institute of Technology. I build agentic AI systems, full-stack web applications and security tooling.'
}

// GoatCounter site code for the visitor counter in the footer (the part before .goatcounter.com).
// Leave empty to hide the counter.
export const GOATCOUNTER_CODE = 'shin'

export const FOCUS = [
  {
    title: 'Agentic AI & LLMs',
    text: 'LangChain, LangGraph, RAG, function calling and multi-agent orchestration.'
  },
  { title: 'Full-stack / Backend', text: 'MERN (MongoDB, Express, React, Node.js), Flask, FastAPI, GraphQL, REST, Redis and WebSockets.' },
  { title: 'Cloud & DevOps', text: 'Docker, GitHub Actions CI/CD, AWS (EC2, S3, Lambda) and GCP.' },
  { title: 'Security', text: 'Cyber Security specialisation; CVE-prioritised scanning and CVSS reporting.' }
]

/** A technology with an optional Simple Icons slug; without one it renders a monogram. */
export type Tech = { name: string; icon?: string }

export type StackRow = { layer: string; items: Tech[] }

export type Project = {
  id: string
  title: string
  subtitle?: string
  category: string
  year: string
  problem: string
  built: string[]
  results?: string[]
  tech: Tech[]
  stack?: StackRow[]
  note?: string
  // A diagram shows in the project file but not as card art, where only its empty corner would show
  image?: { src: string; alt: string; width: number; height: number; diagram?: boolean; caption?: string }
  featured?: boolean
  /** A team project names everyone, so "What I built" becomes "What we built" */
  team?: { members: string[]; guide?: string; context?: string }
  /** Headline numbers for the file's side panel */
  specs?: { label: string; value: string }[]
  /** Deeper write-up sections shown after "What we built" */
  sections?: { title: string; items: string[]; sources?: { label: string; href: string }[] }[]
  /** A table of measured figures */
  measured?: { label: string; value: string }[]
  /** Extra figures shown in the project file, such as an architecture diagram */
  gallery?: { src: string; alt: string; width: number; height: number; caption: string }[]
  /** A horizontal bar chart of percentages */
  chart?: { title: string; note: string; items: { label: string; value: number }[] }
}

const t = (name: string, icon?: string): Tech => ({ name, icon })

export const VEYRA_STACK: StackRow[] = [
  {
    layer: 'Frontend',
    items: [t('Next.js 15', 'nextdotjs'), t('React 19', 'react'), t('TypeScript', 'typescript'), t('Tailwind CSS', 'tailwindcss')]
  },
  {
    layer: 'UI and data',
    items: [
      t('Motion'),
      t('dnd-kit'),
      t('TanStack Query', 'reactquery'),
      t('React Hook Form', 'reacthookform'),
      t('Zod', 'zod'),
      t('Recharts'),
      t('Lucide', 'lucide')
    ]
  },
  {
    layer: 'Backend',
    items: [
      t('Python 3.12', 'python'),
      t('FastAPI', 'fastapi'),
      t('Uvicorn'),
      t('Pydantic v2', 'pydantic'),
      t('SQLAlchemy (async)', 'sqlalchemy')
    ]
  },
  {
    layer: 'Database and files',
    items: [t('Supabase PostgreSQL', 'supabase'), t('pgvector', 'postgresql'), t('Supabase Storage', 'supabase')]
  },
  { layer: 'Authentication', items: [t('Supabase Auth', 'supabase'), t('JWT verification', 'jsonwebtokens')] },
  { layer: 'AI', items: [t('Google Gemini (google-genai)', 'googlegemini'), t('LangGraph', 'langgraph')] },
  {
    layer: 'Search and documents',
    items: [t('Gemini embeddings', 'googlegemini'), t('Hybrid search with pgvector', 'postgresql'), t('PDF / DOCX extraction'), t('Gemini OCR', 'googlegemini')]
  },
  { layer: 'Jobs and live updates', items: [t('arq'), t('Redis', 'redis'), t('WebSockets', 'socketdotio'), t('SSE')] },
  { layer: 'Hosting', items: [t('Vercel', 'vercel'), t('Render', 'render'), t('Supabase', 'supabase')] },
  { layer: 'Monitoring', items: [t('Sentry', 'sentry'), t('Vercel Speed Insights', 'vercel')] },
  {
    layer: 'Development and testing',
    items: [
      t('pnpm', 'pnpm'),
      t('uv', 'uv'),
      t('Docker Compose', 'docker'),
      t('GitHub Actions', 'githubactions'),
      t('ESLint', 'eslint'),
      t('Ruff', 'ruff'),
      t('mypy'),
      t('Vitest', 'vitest'),
      t('pytest', 'pytest'),
      t('Playwright')
    ]
  }
]

export const PROJECTS: Project[] = [
  {
    id: 'veyra',
    featured: true,
    title: 'Veyra AI',
    subtitle: 'The AI workspace you can trust',
    category: 'AI workspace · Full-stack',
    year: '2026',
    problem:
      'Knowledge, documents, tasks and AI help usually live in separate tools, and AI agents that can act on your data need guard rails. Veyra turns information into answers, plans, reports and approved actions from one secure workspace.',
    built: [
      'Verified answers: ask AI over your documents with sentence-level citations; unsupported sentences are flagged.',
      'Documents: PDF, DOCX, TXT, CSV and scanned pages (OCR), with hybrid search, pins and bulk delete.',
      'Injection Shield and isolation: document text can never grant tool access, and every route checks workspace and project access.',
      'Projects and Kanban: drag and drop that is live for everyone in the project over WebSockets, with presence, conflict handling and offline replay.',
      'Board AI proposes task changes; nothing changes until a person clicks Apply.',
      'Research Brief and Task Planner run as durable LangGraph workflows that pause for human approval.',
      'Trust layer: tamper-evident change history, a signed audit bundle you can verify offline, answer feedback and cache.'
    ],
    results: [
      'Phase 1 deployed privately: web on Vercel; API, worker and Redis on Render; data and auth on Supabase.',
      'CI runs Ruff, mypy, pytest, ESLint, tsc, Vitest and a production build with a 300 kB-per-route JavaScript budget.'
    ],
    tech: [],
    stack: VEYRA_STACK,
    note: 'Source code and deployment are private.',
    image: {
      src: '/veyra-home.webp',
      alt: 'Veyra AI homepage on desktop: a dark interface introducing the AI workspace.',
      width: 1440,
      height: 900
    }
  },
  {
    id: 'gundam',
    title: 'Project Gundam',
    subtitle: 'Autonomous quadruped surveillance robot',
    category: 'Robotics · Edge AI',
    year: '2026',
    problem:
      'CCTV cameras cannot follow a moving target, wheeled robots struggle on uneven ground, and commercial quadrupeds are expensive closed systems. Project Gundam is a four-legged robot that sees a target, decides where to go and walks there on its own, with everything running on one Raspberry Pi 5: no GPU, no cloud and no off-board compute.',
    built: [
      'A 12-DOF quadruped (3 joints per leg) on an adapted Sesame Robot v117 frame printed in PETG, with a custom top plate holding the Pi 5, the PCA9685 servo driver and the camera.',
      'On-device YOLO26 nano object detection at 320×320 on the Pi 5 CPU, drawn live onto an MJPEG video stream.',
      'An autonomous follow mode that turns detections into LEFT / RIGHT / FWD / STOP / IDLE commands and drives a statically stable creep gait.',
      'A KY-008 laser (650 nm) on GPIO for marking the tracked target.',
      'A Flask web console with the live stream, telemetry, detection tuning, an autonomous-follow toggle and manual gait controls.'
    ],
    results: [
      'A full perception-to-action loop on a single Raspberry Pi 5, with no GPU and no cloud.',
      'Real-time detection at 7–15 FPS: 14.2–15.1 FPS once warmed up, up from 5.7–7 FPS on a cold start.',
      'Statically stable creep walking, with one thread owning the servo bus and servo torque released safely on exit.',
      'Hardware under Rs 35,000, funded by the MSRIT Student Project Seed Grant.'
    ],
    tech: [t('Raspberry Pi 5', 'raspberrypi'), t('YOLO', 'yolo'), t('Flask', 'flask'), t('PCA9685')],
    stack: [
      { layer: 'Hardware', items: [t('Raspberry Pi 5', 'raspberrypi'), t('PCA9685'), t('MG90S servos'), t('Pi Camera Module 3'), t('KY-008 laser'), t('3S LiPo')] },
      { layer: 'Vision', items: [t('YOLO26 nano', 'yolo'), t('Ultralytics'), t('PyTorch (CPU)', 'pytorch'), t('OpenCV', 'opencv'), t('picamera2')] },
      { layer: 'Control', items: [t('Python 3.13', 'python'), t('Adafruit ServoKit'), t('Flask 3.1', 'flask')] },
      { layer: 'Design', items: [t('Fusion 360', 'autodesk'), t('PrusaSlicer'), t('PETG')] }
    ],
    team: {
      members: ['Yash Budhia', 'Vishesh Gupta', 'H V Spurthi'],
      guide: 'Dr. Rakesh Kalshetty',
      context: 'CSE (Cyber Security) project, MSRIT, 2025–26'
    },
    image: {
      src: '/gundam-robot.webp',
      alt: 'The Project Gundam robot on a desk: four orange 3D-printed legs, a grey frame holding the Raspberry Pi 5 and servo driver, and the camera on its ribbon cable at the front.',
      width: 1440,
      height: 1310
    },
    gallery: [
      {
        src: '/gundam-architecture.webp',
        alt: 'Project Gundam architecture in three layers. Power: a 3S LiPo feeds an XL4015 servo rail, and an AC adapter powers the Pi 5. Hardware: the Pi 5 drives the PCA9685 over I2C, which drives 12 MG90S servos by PWM; the IMX708 camera connects over CSI and the KY-008 laser over GPIO. Software: a vision worker, a gait worker and a Flask server share state, and a browser connects over HTTP.',
        width: 1339,
        height: 1146,
        caption: 'System architecture: power, hardware and software layers'
      }
    ],
    specs: [
      { label: 'Legs', value: '4 × 3 joints (12-DOF)' },
      { label: 'Compute', value: 'Raspberry Pi 5, 4 GB' },
      { label: 'Detector', value: 'YOLO26 nano, 320 px' },
      { label: 'Speed', value: '7–15 FPS' },
      { label: 'Cost', value: 'Under Rs 35,000' }
    ],
    sections: [
      {
        title: 'Hardware',
        items: [
          'Sesame v117 PETG frame with a custom top plate hosting the Pi 5, the PCA9685 and the IMX708 camera (Pi Camera Module 3 Wide, 120° field of view).',
          '12 MG90S servos on a PCA9685 16-channel PWM driver (I2C address 0x40, 50 Hz).',
          'An XL4015 buck converter steps the 3S LiPo down to a 5.5 V servo rail; the Pi runs from its own AC adapter, so servo current spikes never reach the logic supply.'
        ]
      },
      {
        title: 'Gait module',
        items: [
          'Per-channel stand-pose calibration, with every joint clamped to 40°–140°.',
          'Smooth movement that ramps every joint one degree per tick.',
          'A creep walk in leg order 1 → 4 → 2 → 3: one leg swings while three hold the body, so it stays statically stable.',
          'Servo torque is released automatically when the program exits.'
        ]
      },
      {
        title: 'Vision',
        items: [
          'Picamera2 captures 640×480 frames in about 5 ms.',
          'YOLO26 nano runs at 320×320 in 65–130 ms per frame on the Pi 5 CPU, 43% faster than YOLOv8, and recognises the 80 COCO classes.',
          'OpenCV draws the bounding boxes onto the live MJPEG stream.'
        ]
      },
      {
        title: 'Autonomous follow',
        items: [
          'A one-second sliding window tracks how fast the target moves sideways and how much of the frame it fills.',
          'Area over 22% → STOP. Sideways speed over 60 px/s → LEFT or RIGHT. More than 18% off-centre → LEFT or RIGHT. Under 4% and centred → FWD. Otherwise IDLE.',
          'A single gait worker thread owns every servo-driver write, and a 0.5 s debounce stops commands from piling up.'
        ]
      },
      {
        title: 'Web console',
        items: [
          'Live MJPEG stream with JSON telemetry: FPS, inference time and CPU temperature.',
          'Sliders for detection confidence, overlap (IoU) and image size, plus the autonomous-follow toggle.',
          'Manual gait controls, a stand-pose calibration panel and a gait phase lab.'
        ]
      },
      {
        title: 'Future scope',
        items: [
          'Pan-tilt gimbal, IMU integration, NCNN inference, secure WebSocket control, multi-robot coordination, dynamic balance and reinforcement learning.'
        ]
      }
    ],
    measured: [
      { label: 'Detection rate', value: '7–15 FPS (14.2–15.1 warm, 5.7–7 cold)' },
      { label: 'Inference per frame', value: '65–130 ms (64–66 ms warm)' },
      { label: 'Frame to decision', value: 'About 85–150 ms' },
      { label: 'Tracker decision', value: 'Under 5 ms' },
      { label: 'CPU temperature', value: '50–58 °C' },
      { label: 'One walk cycle', value: 'About 5 s' },
      { label: 'Battery life', value: '30 min or more of on-and-off walking' }
    ],
    chart: {
      title: 'Tracker decisions',
      note: 'Share of 1,000 frames',
      items: [
        { label: 'IDLE', value: 33.0 },
        { label: 'RIGHT · velocity', value: 17.5 },
        { label: 'LEFT · velocity', value: 16.2 },
        { label: 'FWD', value: 12.4 },
        { label: 'RIGHT · position', value: 8.5 },
        { label: 'LEFT · position', value: 7.8 },
        { label: 'STOP', value: 4.6 }
      ]
    }
  },
  {
    id: 'medbot',
    title: 'MedBot',
    subtitle: 'GraphRAG chatbot for heart reports',
    category: 'Healthcare NLP · Agentic AI',
    year: '2025',
    problem:
      'Heart reports are long and dense, and checking them against clinical guidelines takes a specialist time. MedBot lets you upload heart-related reports and ask any question about them, with answers grounded in the guidelines.',
    built: [
      'A chatbot that takes uploaded heart reports and answers questions about them, such as whether the care follows the guidelines.',
      'A GraphRAG pipeline that stores clinical guidelines as a knowledge graph, so the model reasons over how the rules relate instead of over loose text snippets.',
      'A fine-tuned clinical NLP pipeline that summarises clinical reports.',
      'An agentic clarification loop that requests follow-up data when confidence drops below a threshold.'
    ],
    results: [
      'Cut estimated physician review time by 35%.',
      'Awarded Best Technical Project at the MSRIT hackathon.'
    ],
    tech: [t('Python', 'python'), t('Hugging Face Transformers', 'huggingface'), t('spaCy', 'spacy'), t('Flask', 'flask'), t('LangChain', 'langchain')],
    image: {
      src: '/medbot-architecture.webp',
      diagram: true,
      alt: 'MedBot architecture: a heart report flows through a retrieval module (NLP extractor and a clinical guideline knowledge graph) and a generation module (prompt construction and an LLM) to an adherence assessment with citations.',
      width: 1198,
      height: 1116
    },
    sections: [
      {
        title: 'Retrieval module',
        items: [
          'An NLP information extractor pulls the entities and findings out of the patient heart report.',
          'The findings are mapped onto a clinical guideline knowledge graph and queried for the rules that apply.',
          'The query returns both the relevant guideline rules and the graph path that supports them.'
        ]
      },
      {
        title: 'Generation module',
        items: [
          'The prompt is built from three parts: the matching guideline rules, the original report text and the user’s question.',
          'The LLM answers from that augmented prompt, using the knowledge-graph path as evidence.',
          'The output is an adherence assessment with citations back to the guidelines.'
        ]
      },
      {
        title: 'Why GraphRAG',
        items: [
          'Guidelines define rules that depend on each other. Standard RAG retrieves separate text snippets and can struggle to combine rules spread across them.',
          'A knowledge graph keeps those relationships explicit, which can make adherence checks more accurate and easier to explain.'
        ]
      },
      {
        title: 'Research it builds on',
        items: [
          'Li et al.: standard RAG with Llama 3.1 to extract atrial-fibrillation risk factors (CHA2DS2-VASc) from clinical notes.',
          'Blood et al. (RECTIFIER): a LangChain and GPT-4 RAG pipeline that screens patients for a heart failure clinical trial.',
          'Zakka et al. (CLEAR): entity-augmented retrieval that finds clinical entities first, then retrieves the text around them.',
          'Wu et al.: RAG combined with chain-of-thought reasoning over medical ontologies for rare-disease diagnosis.',
          'Ran et al. (Ram-EHR): retrieval from medical knowledge graphs such as UMLS to improve predictions from health records.'
        ]
      }
    ]
  },
  {
    id: 'chat',
    title: 'Secure AI Chat Platform',
    subtitle: 'Secure Full-Stack AI Chat Platform',
    category: 'Full-stack · AI',
    year: '2024',
    problem: 'Multi-user AI chat needs live streaming answers, memory and access control without giving up security.',
    built: [
      'Real-time streaming LLM responses with conversation memory.',
      'Multi-user role-based access control (RBAC) with JWT authentication.',
      'An assistant that queries a live database inline within the conversation flow.',
      'Containerised with Docker and a full CI/CD pipeline on GitHub Actions.'
    ],
    tech: [
      t('MongoDB', 'mongodb'),
      t('Express', 'express'),
      t('React', 'react'),
      t('Node.js', 'nodedotjs'),
      t('Anthropic API', 'anthropic'),
      t('JWT', 'jsonwebtokens'),
      t('Redis', 'redis'),
      t('Docker', 'docker'),
      t('GitHub Actions', 'githubactions')
    ],
    image: {
      src: '/chat-sample.webp',
      alt: 'Mock-up of the chat, marked as sample data: an analyst asks which orders over ₹10,000 are unpaid, the assistant queries the database inside the conversation and lists three orders, then narrows the list when asked a follow-up.',
      width: 1440,
      height: 900,
      caption: 'Illustrative mock-up. The people, orders and amounts are made up.'
    },
    sections: [
      {
        title: 'Background: securing AI chat',
        items: [
          'Prompt injection is the first entry in the OWASP Top 10 for LLM applications (2025): text in a prompt or a document can change what the model does.',
          'OWASP recommends least privilege: give the model only the access its task needs, and handle sensitive functions in code instead of handing them to the model.',
          'Permission checks belong in the systems behind the model, running as the signed-in user. The model should never decide what is allowed.'
        ],
        sources: [
          { label: 'OWASP LLM01: Prompt Injection', href: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/' },
          { label: 'OWASP LLM06: Excessive Agency', href: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/' }
        ]
      },
      {
        title: 'Ideas for a next version',
        items: [
          'A set of known injection prompts that runs in CI, so a change that weakens a guard fails the build.',
          'Per-user token budgets, to cap cost and abuse.',
          'Human approval before any action that writes data.'
        ]
      }
    ]
  },
  {
    id: 'scanner',
    title: 'Network Vulnerability Scanner',
    category: 'Cybersecurity',
    year: '2024',
    problem: 'Manual vulnerability assessment across many hosts is slow and hard to prioritise.',
    built: ['Automated multi-host, CVE-prioritised scanning.', 'CVSS-scored PDF reporting.'],
    results: ['Reduced manual assessment workload by 50%.'],
    tech: [t('Python', 'python'), t('Nmap'), t('Nessus API'), t('PDF Reporting')],
    image: {
      src: '/scanner-sample.webp',
      alt: 'Mock-up of a vulnerability report, marked as sample data: six findings on five hosts, ordered by CVSS score from Log4Shell at 10.0 down to the SSH Terrapin attack at 5.9.',
      width: 1440,
      height: 900,
      caption: 'Illustrative sample report. The hosts are made up; the CVEs and CVSS scores are real (NVD).'
    },
    sections: [
      {
        title: 'Background: which findings to fix first',
        items: [
          'CVSS v3.1 rates severity from 0 to 10: Low up to 3.9, Medium up to 6.9, High up to 8.9 and Critical from 9.0.',
          'Severity is not the same as risk. CISA’s Known Exploited Vulnerabilities (KEV) catalogue lists flaws that attackers have already used.',
          'EPSS estimates the probability that a CVE will be exploited in the next 30 days, and is updated daily.'
        ],
        sources: [
          { label: 'FIRST: CVSS v3.1', href: 'https://www.first.org/cvss/v3-1/specification-document' },
          { label: 'CISA: KEV catalogue', href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
          { label: 'FIRST: EPSS', href: 'https://www.first.org/epss/' }
        ]
      },
      {
        title: 'Ideas for a next version',
        items: [
          'Add KEV and EPSS to the ranking, so flaws under active attack rise above ones that only score high.',
          'Compare each scan with the last one to show what is new, fixed or still open.',
          'Export findings as tickets with an owner and a due date.'
        ]
      }
    ]
  }
]

export type SkillCat = 'ai' | 'lang' | 'web' | 'cloud'

export const SKILL_FILTERS: { id: 'all' | SkillCat; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI' },
  { id: 'lang', label: 'Languages' },
  { id: 'web', label: 'Full-stack' },
  { id: 'cloud', label: 'Cloud & Tools' }
]

const s = (name: string, cat: SkillCat, icon?: string) => ({ name, cat, icon })

export const SKILLS = [
  s('LangChain', 'ai', 'langchain'),
  s('LangGraph', 'ai', 'langgraph'),
  s('Anthropic API', 'ai', 'anthropic'),
  s('OpenAI API', 'ai'),
  s('Google Gemini', 'ai', 'googlegemini'),
  s('Hugging Face', 'ai', 'huggingface'),
  s('spaCy', 'ai', 'spacy'),
  s('YOLO', 'ai', 'yolo'),
  s('RAG', 'ai'),
  s('ReAct', 'ai'),
  s('Function Calling', 'ai'),
  s('FAISS', 'ai'),
  s('Pinecone', 'ai'),
  s('Multi-Agent Orchestration', 'ai'),
  s('Prompt Engineering', 'ai'),
  s('pgvector', 'ai', 'postgresql'),
  s('Python', 'lang', 'python'),
  s('JavaScript', 'lang', 'javascript'),
  s('TypeScript', 'lang', 'typescript'),
  s('Java', 'lang', 'openjdk'),
  s('C', 'lang', 'c'),
  s('C++', 'lang', 'cplusplus'),
  s('SQL', 'lang'),
  s('React', 'web', 'react'),
  s('Next.js', 'web', 'nextdotjs'),
  s('Node.js', 'web', 'nodedotjs'),
  s('Express', 'web', 'express'),
  s('MongoDB', 'web', 'mongodb'),
  s('Flask', 'web', 'flask'),
  s('FastAPI', 'web', 'fastapi'),
  s('GraphQL', 'web', 'graphql'),
  s('REST', 'web'),
  s('WebSockets', 'web', 'socketdotio'),
  s('Redis', 'web', 'redis'),
  s('PostgreSQL', 'web', 'postgresql'),
  s('Supabase', 'web', 'supabase'),
  s('Tailwind CSS', 'web', 'tailwindcss'),
  s('TanStack Query', 'web', 'reactquery'),
  s('React Hook Form', 'web', 'reacthookform'),
  s('Zod', 'web', 'zod'),
  s('Pydantic', 'web', 'pydantic'),
  s('SQLAlchemy', 'web', 'sqlalchemy'),
  s('JWT', 'web', 'jsonwebtokens'),
  s('Docker', 'cloud', 'docker'),
  s('Docker Compose', 'cloud', 'docker'),
  s('GitHub Actions', 'cloud', 'githubactions'),
  s('AWS (EC2, S3, Lambda)', 'cloud'),
  s('Google Cloud', 'cloud', 'googlecloud'),
  s('Vercel', 'cloud', 'vercel'),
  s('Render', 'cloud', 'render'),
  s('Sentry', 'cloud', 'sentry'),
  s('pytest', 'cloud', 'pytest'),
  s('Vitest', 'cloud', 'vitest'),
  s('Playwright', 'cloud'),
  s('ESLint', 'cloud', 'eslint'),
  s('Ruff', 'cloud', 'ruff'),
  s('pnpm', 'cloud', 'pnpm'),
  s('uv', 'cloud', 'uv'),
  s('Git', 'cloud', 'git'),
  s('Postman', 'cloud', 'postman'),
  s('VS Code', 'cloud'),
  s('IntelliJ IDEA', 'cloud', 'intellijidea'),
  s('Linux', 'cloud', 'linux'),
  s('Raspberry Pi', 'cloud', 'raspberrypi')
]

export const EXPERIENCE = [
  {
    role: 'Full-Stack Developer Intern',
    org: 'Zool Tech Solutions',
    dates: 'November 2026 – Present',
    points: [
      'Building a secure AI workspace end to end: a Next.js 15, React 19 and TypeScript frontend, a Python FastAPI backend with a background worker and Redis, and Supabase for data and authentication.',
      'Document question answering over PDF, DOCX, CSV and scanned pages (OCR), with hybrid search and sentence-level citations that flag unsupported claims.',
      'Real-time project boards over WebSockets, with presence, conflict handling and offline replay.',
      'Durable LangGraph workflows that pause for human approval, and prompt-injection protection so document text can never grant tool access.',
      'A tamper-evident change history and audit trail, CI running Ruff, mypy, pytest, ESLint, tsc and Vitest, and deployment on Vercel and Render.'
    ],
    photo: {
      thumb: '/zool-team-480.webp',
      full: '/zool-team.webp',
      width: 1152,
      height: 863,
      alt: 'The Zool Tech Solutions team standing in front of an ivy-covered wall with the Area83 sign',
      caption: 'The Zool Tech Solutions team at Area83'
    }
  },
  {
    role: 'AI/ML Intern',
    org: 'AI Tech Gen Technologies',
    dates: 'October 2026 – November 2026',
    points: [
      'Completed the remote Artificial Intelligence & Machine Learning internship programme (10 October – 10 November 2026).',
      'Certificate of internship completion No. ATG/INT/2026/1044, issued 10 November 2026.'
    ]
  },
  {
    role: 'Data Analyst Intern',
    org: 'Joshu Finserv',
    dates: 'June 2026 – October 2026',
    points: [
      'Reviewed customer information and supporting documents to verify authenticity, accuracy and completeness for loan application processing, in coordination with banking partners.',
      'Identified discrepancies in customer records, supported document validation and maintained organised records while handling sensitive customer information confidentially.',
      'Applied full-stack development skills to support web application development, working with frontend interfaces, backend logic and REST API integration.',
      'Assisted with application data flow and functionality, contributing to efficient verification workflows and process improvements.'
    ]
  }
]

export const EDUCATION = {
  school: 'MS Ramaiah Institute of Technology',
  place: 'Bengaluru, India',
  degree: 'Bachelor of Engineering in Computer Science',
  specialisation: 'Cyber Security Specialization',
  graduation: 'Graduated July 2026'
}

// Taken from the certificates themselves
export const CERTIFICATIONS = [
  {
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy',
    date: 'May 2025',
    detail: '20 hours',
    icon: undefined as string | undefined,
    mark: 'AWS',
    href: 'https://www.credly.com/go/Td216y7e',
    linkLabel: 'Verify on Credly',
    image: { src: '/cert-aws-cloud-foundations.webp', width: 1210, height: 935 }
  },
  {
    title: 'Google Cloud Career Launchpad — Cybersecurity track',
    issuer: 'Google Cloud',
    date: '14 May 2025',
    detail: 'Credential ID Cw2pkgAI',
    icon: 'googlecloud',
    mark: 'GC',
    href: '/cert-google-cybersecurity.webp',
    linkLabel: 'View certificate',
    image: { src: '/cert-google-cybersecurity.webp', width: 1440, height: 1101 }
  }
]
