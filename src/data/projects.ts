export type ProjectSlug =
  | 'nexusmind'
  | 'ai-safe'
  | 'spendwise'
  | 'chatwave'
  | 'jarvis'
  | 'cicd-practice';

export interface TechGroup {
  category: string;
  items: string[];
}

export interface CaseStudyFeature {
  title: string;
  description: string;
}

export interface ProjectCaseStudy {
  diagram?: 'nexusmind' | 'ai-safe';
  overview: string;
  problem: string;
  solutionHeading: string;
  solution: string;
  architectureHeading: string;
  architectureIntro: string;
  architectureNotes: Array<{
    label: string;
    detail: string;
  }>;
  featuresHeading: string;
  features: CaseStudyFeature[];
  techHeading: string;
  techGroups: TechGroup[];
  secondaryHeading: string;
  secondaryItems: string[];
  learnings: string[];
}

export interface ProjectLinks {
  github?: string;
  live?: string;
  gateway?: string;
  health?: string;
}

export interface Project {
  slug: ProjectSlug;
  title: string;
  tagline: string;
  description?: string;
  featured: boolean;
  hasCaseStudyRoute: boolean;
  route?: `/projects/${string}`;
  role?: string;
  year?: string;
  status?: string;
  /** Compact stack shown on index cards and archive rows (verified only). */
  stack: string[];
  links: ProjectLinks;
  caseStudy?: ProjectCaseStudy;
}

/**
 * Verified project inventory only.
 * Leave optional fields unset when unconfirmed — do not fabricate metrics or claims.
 */
export const projects: Project[] = [
  {
    slug: 'nexusmind',
    title: 'NexusMind',
    tagline: 'Multi-Agent AI Workspace',
    description:
      'A unified AI workspace built around a React frontend and a five-service Node.js backend, with automatic intent routing, tool integrations, and private PDF-based retrieval.',
    featured: true,
    hasCaseStudyRoute: true,
    route: '/projects/nexusmind',
    stack: ['React 19', 'Node.js', 'LangGraph', 'Qdrant'],
    links: {
      live: 'https://nexus-mind-delta.vercel.app',
      gateway: 'https://nexusmind-gateway.onrender.com',
      github: 'https://github.com/Himanshu-pandey369',
    },
    caseStudy: {
      diagram: 'nexusmind',
      overview:
        'NexusMind is a multi-agent AI workspace designed to bring web search, image generation, multimodal image analysis, code generation with preview, document creation, and private PDF question-answering into a single chat interface. It pairs a React 19 frontend with five independent Node.js/Express backend services coordinated behind a single API Gateway.',
      problem:
        'Everyday AI workflows often fragment across separate tools: one interface for chat, another for search, a third for image generation or editing, and separate utilities for reading private PDFs or exporting documents. Switching contexts makes multi-step tasks repetitive and forces users to pick the right tool manually for each prompt.',
      solutionHeading: 'Solution',
      solution:
        'Instead of exposing separate pages for every capability, NexusMind uses a unified chat workspace backed by intent routing and agent orchestration via LangGraph. User prompts enter through one conversation flow, are routed to the appropriate workflow or model provider, and return structured outputs such as live code previews, generated images, or downloadable PDF and PowerPoint files.',
      architectureHeading: 'Architecture and system design',
      architectureIntro:
        'The backend is structured as five independent Node.js and Express.js services. The Gateway acts as the sole public entry point for the React client, forwarding requests to the Auth, Chat, Payment, and Agent services. External providers, databases, and vector/cache stores are integrated directly by the services that need them — they are dependencies, not separate microservices.',
      architectureNotes: [
        {
          label: 'Gateway (public entry point)',
          detail:
            'Single public-facing service hosted at nexusmind-gateway.onrender.com that routes incoming client requests to internal backend services.',
        },
        {
          label: 'Auth service',
          detail:
            'Handles user authentication flows backed by Firebase Authentication and account records stored in MongoDB.',
        },
        {
          label: 'Chat service',
          detail:
            'Manages conversations, message history, and workspace state persistence across sessions.',
        },
        {
          label: 'Payment service',
          detail:
            'Integrates Razorpay for payment-related workflows, isolated from chat and agent execution.',
        },
        {
          label: 'Agent service',
          detail:
            'Runs LangGraph-based intent routing and orchestrates model providers, web/image search, media processing, file generation, and PDF RAG retrieval via Qdrant.',
        },
      ],
      featuresHeading: 'Key features',
      features: [
        {
          title: 'Unified chat workspace',
          description:
            'Single React 19 + Redux Toolkit interface covering text chat, tool outputs, and file attachments without hopping between isolated tools.',
        },
        {
          title: 'Intent routing & orchestration',
          description:
            'LangGraph routes incoming prompts automatically to the right agent workflow and external provider.',
        },
        {
          title: 'Web & image search',
          description:
            'Tavily integration enables grounded web search and image lookup directly inside conversations.',
        },
        {
          title: 'Code generation with preview',
          description:
            'Generates code outputs paired with an interactive preview environment inside the workspace.',
        },
        {
          title: 'Document generation',
          description:
            'Produces downloadable PDF and PowerPoint files directly from conversation prompts.',
        },
        {
          title: 'AI image generation',
          description:
            'Creates images through integrated AI providers and handles media storage with Cloudinary.',
        },
        {
          title: 'Multimodal image analysis',
          description:
            'Accepts uploaded images so users can ask questions and reason over visual content alongside text.',
        },
        {
          title: 'Private PDF-based RAG',
          description:
            'Indexes user-provided PDF documents into Qdrant so answers are retrieved from private document context.',
        },
      ],
      techHeading: 'Technology choices',
      techGroups: [
        {
          category: 'Frontend',
          items: ['React 19', 'Redux Toolkit', 'Vite'],
        },
        {
          category: 'Backend services (5)',
          items: ['Node.js', 'Express.js', 'Gateway', 'Auth', 'Chat', 'Payment', 'Agent'],
        },
        {
          category: 'Data & state stores',
          items: ['MongoDB', 'Redis / Upstash', 'Qdrant'],
        },
        {
          category: 'AI & orchestration',
          items: ['LangGraph', 'OpenRouter', 'Gemini', 'Cloudflare Workers AI', 'Tavily'],
        },
        {
          category: 'Platform & infrastructure',
          items: ['Firebase Authentication', 'Razorpay', 'Cloudinary', 'Docker'],
        },
      ],
      secondaryHeading: 'Engineering challenges and implementation',
      secondaryItems: [
        'Designing clean boundaries across five independent Express services while keeping a single Gateway URL for the frontend to consume.',
        'Coordinating multiple AI providers (OpenRouter, Gemini, Cloudflare Workers AI) and search tools (Tavily) behind LangGraph routing so the UI only handles consistent response shapes.',
        'Isolating document-based RAG with Qdrant so private PDF chunks can be queried alongside regular conversational flows.',
        'Containerizing services with Docker and managing state across MongoDB, Redis/Upstash, and Cloudinary media assets.',
      ],
      learnings: [
        'Separating concerns into independent services clarifies ownership (auth, chat, payments, agent orchestration) even while adding real deployment and routing overhead.',
        'Drawing a strict line between internal microservices and external SaaS/model integrations keeps system diagrams and debugging much clearer.',
        'Designing unified response contracts in the Gateway reduces coupling between the Redux Toolkit frontend and fast-changing agent workflows.',
      ],
    },
  },
  {
    slug: 'ai-safe',
    title: 'AI Safe',
    tagline: 'SIH 2026 industrial safety training and certification prototype',
    description:
      'Android AR-based industrial safety training and certification prototype for workers in mining, steel, and heavy industries, developed end-to-end as the sole developer.',
    featured: true,
    hasCaseStudyRoute: true,
    route: '/projects/ai-safe',
    role: 'Developer — developed every part of the project',
    stack: ['React 18', 'Node.js', 'MongoDB', 'QRCode'],
    links: {
      live: 'https://sih-prototype-frontend.vercel.app',
      gateway: 'https://sih-prototype-backend-gdmw.onrender.com',
      health: 'https://sih-prototype-backend-gdmw.onrender.com/api/v1/health',
    },
    caseStudy: {
      diagram: 'ai-safe',
      overview:
        'AI Safe is an SIH 2026 prototype exploring Android AR-based industrial safety training and certification for workers in mining, steel, and heavy industries. It combines a web application, an independent Node.js REST API, QR-based certificate verification, and an Android AR client distributed as an APK through GitHub Releases.',
      problem:
        'High-risk industrial sectors such as mining, steel, and heavy manufacturing rely on safety training that can be difficult to visualize on paper and hard to verify quickly on site. Teams need a straightforward way to deliver immersive safety instruction and confirm whether a worker holds a valid training record.',
      solutionHeading: 'Proposed solution',
      solution:
        'AI Safe pairs an Android AR client for hands-on industrial safety training scenarios with a full-stack web platform and backend API. The web app manages user access and surfaces QR-based certification verification, allowing safety records to be checked via a scannable QR code backed by MongoDB.',
      architectureHeading: 'System architecture',
      architectureIntro:
        'The frontend and backend are deployed as independent applications communicating over a REST API. Authentication uses JWTs and bcryptjs password hashing, while Mongoose models persist records in MongoDB. The Android AR client is packaged separately and distributed through GitHub Releases.',
      architectureNotes: [
        {
          label: 'Web frontend',
          detail:
            'React 18 + Vite application styled with Tailwind CSS, using React Router for navigation, Axios for API calls, Lucide for icons, and QRCode for certification codes.',
        },
        {
          label: 'Backend REST API',
          detail:
            'Independent Node.js and Express.js server exposing versioned endpoints (including /api/v1/health) with JWT authentication and bcryptjs hashing.',
        },
        {
          label: 'Database layer',
          detail:
            'MongoDB accessed through Mongoose to store user credentials and certification data.',
        },
        {
          label: 'Android AR client',
          detail:
            'Companion mobile AR application distributed as a downloadable APK via GitHub Releases.',
        },
      ],
      featuresHeading: 'Main implementation areas',
      features: [
        {
          title: 'Independent frontend & backend',
          description:
            'Clean separation between the Vercel-hosted React 18 frontend and the Render-hosted Node.js/Express REST API.',
        },
        {
          title: 'Authentication flow',
          description:
            'Password hashing with bcryptjs and stateless session tokens managed with JSON Web Tokens (JWT).',
        },
        {
          title: 'QR-based certification verification',
          description:
            'Generates and resolves scannable QR codes linked to backend certification records for quick verification.',
        },
        {
          title: 'Android AR client distribution',
          description:
            'Packaged the Android AR prototype APK and distributed it through GitHub Releases alongside the web platform.',
        },
      ],
      techHeading: 'Technology stack',
      techGroups: [
        {
          category: 'Frontend',
          items: ['React 18', 'Vite', 'Tailwind CSS', 'Axios', 'React Router', 'Lucide', 'QRCode'],
        },
        {
          category: 'Backend & database',
          items: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs'],
        },
        {
          category: 'Client distribution',
          items: ['Android AR client APK', 'GitHub Releases'],
        },
      ],
      secondaryHeading: 'My contribution',
      secondaryItems: [
        'Developed every part of the project end-to-end as the sole developer.',
        'Built the React 18 web frontend, navigation structure, API client integration, and QR code views.',
        'Designed and implemented the Node.js/Express REST API, JWT authentication, bcryptjs password hashing, and MongoDB/Mongoose schemas.',
        'Deployed the frontend and backend independently (with a live /api/v1/health check endpoint) and distributed the Android AR APK through GitHub Releases.',
      ],
      learnings: [
        'Owning frontend, backend, database, authentication, and mobile APK distribution end-to-end highlighted how much glue work connects a prototype into a usable demo.',
        'Separating deployment pipelines for a React SPA and a REST API simplifies debugging when paired with a dedicated health endpoint.',
        'Keeping QR verification simple and tied directly to backend records makes certification checking practical without unnecessary client complexity.',
      ],
    },
  },
  {
    slug: 'spendwise',
    title: 'SpendWise',
    tagline: 'Expense Tracker',
    featured: false,
    hasCaseStudyRoute: false,
    stack: [],
    links: {
      live: 'https://expense-tracker-frontend-ykv8.vercel.app/',
      github: 'https://github.com/Himanshu-pandey369/Expense-tracker-frontend.git',
    },
  },
  {
    slug: 'chatwave',
    title: 'ChatWave',
    tagline: 'Real-Time Chat Application (MERN)',
    featured: false,
    hasCaseStudyRoute: false,
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: {
      live: 'https://chatapp-one-indol.vercel.app/login',
      github: 'https://github.com/Himanshu-pandey369/ChatWave.git',
    },
  },
  {
    slug: 'jarvis',
    title: 'Jarvis',
    tagline:
      'Python voice assistant with "Jarvis" wake-word activation to open websites, play predefined songs, and answer other commands using Gemini.',
    featured: false,
    hasCaseStudyRoute: false,
    stack: [
      'Python',
      'SpeechRecognition',
      'pyttsx3',
      'Gemini 2.5 Flash',
      'google-genai',
      'python-dotenv',
    ],
    links: {
      github: 'https://github.com/Himanshu-pandey369/Jarvis---AI-voice-assistance.git',
    },
  },
  {
    slug: 'cicd-practice',
    title: 'CI/CD Practice Project',
    tagline:
      'Express application practicing GitHub Actions with Node.js 20 and Docker Hub build and publish workflows.',
    featured: false,
    hasCaseStudyRoute: false,
    stack: ['Express', 'Node.js 20', 'GitHub Actions', 'Docker Hub'],
    links: {
      github: 'https://github.com/Himanshu-pandey369/CI-CD-Testing.git',
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const otherProjects = projects.filter((project) => !project.featured);

export function getProjectBySlug(slug: ProjectSlug): Project | undefined {
  return projects.find((project) => project.slug === slug);
}