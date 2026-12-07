// All copy on the site. Sources: the October 2026 resume (education, experience,
// skills, four of the projects), the Veyra AI README plus its stack table, and the
// Project Gundam report (hardware, software and measured results), and the MedBot README
// and architecture diagram.
// Nothing here should be added unless it can be traced to one of those.

export const PROFILE = {
  first: 'Vishesh',
  last: 'Gupta',
  roles: ['Applied AI', 'Full-stack Development', 'Cybersecurity'],
  location: 'Bengaluru, India',
  github: 'https://github.com/Visshesh',
  linkedin: 'https://www.linkedin.com/in/vishesh-gupta1214',
  resume: '/vishesh-gupta-resume.pdf',
  summary:
    'Computer Science engineer specialising in Cyber Security at MS Ramaiah Institute of Technology. I build agentic AI systems, full-stack web applications and security tooling.'
}

export const FOCUS = [
  {
    title: 'Agentic AI & LLMs',
    text: 'LangChain, LangGraph, RAG, function calling and multi-agent orchestration.'
  },
  { title: 'Full-stack / Backend', text: 'MERN, Flask, FastAPI, GraphQL, REST, Redis and WebSockets.' },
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
  image?: { src: string; alt: string; width: number; height: number; diagram?: boolean }
  featured?: boolean
  /** A team project names everyone, so "What I built" becomes "What we built" */
  team?: { members: string[]; guide?: string; context?: string }
  /** Headline numbers for the file's side panel */
  specs?: { label: string; value: string }[]
  /** Deeper write-up sections shown after "What we built" */
  sections?: { title: string; items: string[] }[]
  /** A table of measured figures */
  measured?: { label: string; value: string }[]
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
      src: '/veyra-home.jpg',
      alt: 'Veyra AI homepage on desktop: a dark interface introducing the AI workspace.',
      width: 1440,
      height: 900
    }
  },
  {
    id: 'gundam',
    title: 'Project Gundam',
    subtitle: 'Quadruped robot with on-device object tracking',
    category: 'Robotics · Edge AI',
    year: '2026',
    problem:
      'A four-legged robot that can see a target, decide where to go and walk there on its own, using only the compute it carries: one Raspberry Pi 5 with no GPU and no cloud, built on a student budget.',
    built: [
      'A 12-DOF quadruped on an adapted Sesame Robot v117 chassis printed in PETG, with a custom top plate designed in Fusion 360.',
      'On-device YOLO26 nano object detection at 320×320, running on the Raspberry Pi 5 CPU.',
      'A tracker that turns detections into LEFT / RIGHT / FWD / STOP / IDLE decisions and drives a creep gait.',
      'A Flask web console with a live MJPEG feed, tuning sliders, stand-pose calibration and a gait phase lab.'
    ],
    results: [
      '14.2–15.1 FPS detection on the Pi, up from 5.7–7 FPS in earlier builds, with no cloud inference.',
      'Hardware under Rs 35,000, funded by the MSRIT Student Project Seed Grant.'
    ],
    tech: [t('Raspberry Pi 5', 'raspberrypi'), t('YOLO', 'yolo'), t('Flask', 'flask'), t('PCA9685')],
    stack: [
      { layer: 'Hardware', items: [t('Raspberry Pi 5', 'raspberrypi'), t('PCA9685'), t('MG90S servos'), t('Pi Camera Module 3'), t('3S LiPo')] },
      { layer: 'Vision', items: [t('YOLO26 nano', 'yolo'), t('Ultralytics'), t('PyTorch (CPU)', 'pytorch'), t('OpenCV', 'opencv'), t('picamera2')] },
      { layer: 'Control', items: [t('Python 3.13', 'python'), t('Adafruit ServoKit'), t('Flask 3.1', 'flask')] },
      { layer: 'Design', items: [t('Fusion 360', 'autodesk'), t('PrusaSlicer'), t('PETG')] }
    ],
    team: {
      members: ['Yash Budhia', 'Vishesh Gupta', 'H V Spurthi'],
      guide: 'Dr. Rakesh Kalshetty',
      context: 'CSE (Cyber Security) project, MSRIT, 2025–26'
    },
    specs: [
      { label: 'Legs', value: '4 × 3 joints (12-DOF)' },
      { label: 'Compute', value: 'Raspberry Pi 5, 4 GB' },
      { label: 'Detector', value: 'YOLO26 nano, 320 px' },
      { label: 'Speed', value: '14.2–15.1 FPS' },
      { label: 'Cost', value: 'Under Rs 35,000' }
    ],
    sections: [
      {
        title: 'Hardware',
        items: [
          '12 MG90S servos driven by a PCA9685 PWM board over I2C at 50 Hz. Channels 0–11 run hip yaw, hip pitch and knee on each leg; 12–15 are kept free for a pan-tilt gimbal and a laser.',
          'A 3S 2200 mAh LiPo feeds two XL4015 buck converters: 5.5 V for the servo rail and 5.15 V for the Pi, so 3–4 A servo spikes cannot brown out the computer.',
          'A Pi Camera Module 3 Wide (IMX708, 120° field of view) as the only sensor.',
          'Bring-up found an unbridged V+ trace on the PCA9685 board, fixed with a soldered jumper.'
        ]
      },
      {
        title: 'Gait engine',
        items: [
          'A calibrated stand pose, with every joint clamped to 40°–140° so a bad command cannot strain a servo.',
          'Joints ramp one degree per tick for smooth motion, with per-leg direction flags for lift and swing.',
          'A creep walk that moves one leg at a time in the order 1, 4, 2, 3 and settles 0.3 s between steps, plus turning in place.',
          'Servo torque is released whenever the program exits.'
        ]
      },
      {
        title: 'Tracking logic',
        items: [
          'Each decision comes from a one-second sliding window of detections, not a single frame.',
          'How fast the target moves sideways takes priority over where it sits; a target that fills more than 22% of the frame means stop, under 4% means walk closer.',
          'A centre dead band keeps the robot from twitching left and right at a target straight ahead.'
        ]
      },
      {
        title: 'Software',
        items: [
          'Three threads: the Flask server, a vision worker, and a gait worker that is the only thread allowed to talk to the servo board.',
          'Commands are debounced for 0.5 s and refused while a move is running: the API answers 202 when it accepts one and 409 when the robot is busy.',
          'Runs on Raspberry Pi OS with Python 3.13, PyTorch on the CPU, Ultralytics, OpenCV and picamera2.'
        ]
      },
      {
        title: 'Next steps',
        items: [
          'Add the pan-tilt gimbal and an MPU-6500 IMU for balance.',
          'Export the model to NCNN for faster inference on the Pi.',
          'A smoother turning gait and an encrypted WebSocket control channel.'
        ]
      }
    ],
    measured: [
      { label: 'Detection rate', value: '14.2–15.1 FPS' },
      { label: 'Inference per frame', value: '64–66 ms' },
      { label: 'Frame to decision', value: 'About 85–150 ms' },
      { label: 'CPU temperature', value: '50–58 °C' },
      { label: 'One walk cycle', value: 'About 5 s' },
      { label: 'Battery life', value: 'About 30 min of on-and-off walking' }
    ]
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
      'Awarded Best Technical Project at the MSRIT hackathon (2024).'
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
    tech: [t('Python', 'python'), t('Nmap'), t('Nessus API'), t('PDF Reporting')]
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
    ]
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
  graduation: 'Graduation: July 2026'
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
