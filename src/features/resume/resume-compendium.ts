// Resume Compendium - Modular Resume Data Management System
export interface ContactInfo {
  name: string;
  title: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  portfolio?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string; // null for current position
  description: string;
  achievements: string[];
  technologies?: string[];
  type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance';
  industry?: string;
  companySize?: string;
  isRemote?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  gpa?: string;
  honors?: string[];
  coursework?: string[];
  location?: string;
  thesis?: string;
  activities?: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  role: string;
  startDate: string;
  endDate?: string;
  url?: string;
  github?: string;
  demo?: string;
  type: 'personal' | 'professional' | 'academic' | 'open-source';
  status: 'completed' | 'in-progress' | 'maintenance';
  highlights: string[];
  teamSize?: number;
}

export interface SkillCategory {
  category: string;
  skills: SkillItem[];
  priority: number; // for ordering
}

export interface SkillItem {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  yearsOfExperience?: number;
  lastUsed?: string;
  certified?: boolean;
  endorsements?: number;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
  skills?: string[];
}

export interface AwardItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  description: string;
  type: 'academic' | 'professional' | 'competition' | 'recognition';
}

export interface VolunteerItem {
  id: string;
  organization: string;
  role: string;
  startDate: string;
  endDate?: string;
  description: string;
  achievements: string[];
  skills?: string[];
}

export interface PublicationItem {
  id: string;
  title: string;
  type: 'article' | 'paper' | 'book' | 'blog' | 'presentation';
  publisher?: string;
  date: string;
  url?: string;
  description: string;
  coAuthors?: string[];
}

export interface LanguageItem {
  language: string;
  proficiency: 'native' | 'fluent' | 'conversational' | 'basic' | 'professional';
  certification?: string;
}

export interface CustomSection {
  id: string;
  title: string;
  type: 'list' | 'paragraph' | 'table' | 'custom';
  content: any;
  priority: number;
}

export interface ResumeSettings {
  theme: 'modern' | 'classic' | 'minimal' | 'creative';
  colorScheme: 'blue' | 'green' | 'red' | 'purple' | 'black' | 'custom';
  layout: 'single-column' | 'two-column' | 'sidebar';
  fontSize: 'small' | 'medium' | 'large';
  pageMargins: 'narrow' | 'normal' | 'wide';
  includePhoto: boolean;
  photoUrl?: string;
}

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  sections: string[]; // section IDs to include
  sectionOrder: string[];
  settings: ResumeSettings;
}

export interface ResumeCompendium {
  // Personal Information
  contact: ContactInfo;
  summary: string;
  
  // Main Sections
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  
  // Additional Sections
  certifications: CertificationItem[];
  awards: AwardItem[];
  volunteer: VolunteerItem[];
  publications: PublicationItem[];
  languages: LanguageItem[];
  customSections: CustomSection[];
  
  // Templates and Settings
  templates: ResumeTemplate[];
  defaultTemplate: string;
  
  // Metadata
  lastUpdated: string;
  version: string;
}

// Default resume compendium with real data
export const resumeCompendium: ResumeCompendium = {
  contact: {
    name: "Amrithnath Vijayakumar",
    title: "Senior Engineer at IBM India Software Labs (HashiCorp)",
    email: "hello@amrithnath.dev",
    phone: "will share over DM",
    location: "Bangalore, India",
    website: "amrithnath.dev",
    linkedin: "linkedin.com/in/amrithnath",
    github: "github.com/Amrithnath",
    twitter: "x.com/arjunamrith",
    portfolio: "amrithnath.dev"
  },
  
  summary: "Senior Engineer on HashiCorp's HCP Core Platform team at IBM, building the services behind the HashiCorp Cloud Platform and connecting HCP with IBM Cloud. 8+ years building cloud-native platforms, distributed systems, and APIs. I work mostly in Go and AWS, with a focus on platform engineering and developer tooling.",
  
  experience: [
    {
      id: "exp2",
      company: "IBM India Software Labs (HashiCorp)",
      position: "Senior Engineer",
      location: "Bangalore, India",
      startDate: "2025-10",
      description: "Senior Engineer in the HCP Core Platform Engineering group, maintaining services core to the HashiCorp Cloud Platform (HCP)",
      achievements: [
        "Maintain core services of the HashiCorp Cloud Platform",
        "Integrate the HashiCorp Cloud Platform with IBM's cloud offerings"
      ],
      technologies: ["Go", "AWS", "Terraform", "Kubernetes", "Developer Tooling"],
      type: "full-time",
      industry: "Enterprise Software/Cloud Infrastructure",
      isRemote: false
    },
    {
      id: "exp1",
      company: "Phenom People Pvt Ltd (previously Tydy)",
      position: "Product Development Engineer III",
      location: "Bangalore, India",
      startDate: "2018-10",
      endDate: "2025-10",
      description: "Led technical solution design and development for 11+ enterprise projects, directly contributing to $900K gross recurring revenue and 20% YoY revenue growth",
      achievements: [
        "Led technical solution design and development for 11+ enterprise projects, directly contributing to $900K gross recurring revenue and 20% YoY revenue growth",
        "Delivered technical demos and proof-of-concepts that resulted in 8+ new product features and multiple client conversions",
        "Architected and migrated core SaaS platforms from monolith to microservices, improving scalability and performance by 10%",
        "Designed and implemented business-critical modules (authentication, notifications, BGV) and integrated third-party tools (e-sign, SMS) to expand product capabilities",
        "Drove DevOps improvements, halving deployment times and reducing post-deployment bugs by 25%",
        "Mentored a team of 3 engineers, focusing on rapid prototyping and client-specific solutioning",
        "Regularly collaborated with sales, product, and customer success teams to scope, deliver, and transition technical solutions for enterprise clients",
        "Migrated existing Tydy clients as part of Phenom acquisition process, with KPIs of increasing revenue by 20% from existing clients"
      ],
      technologies: ["JavaScript", "TypeScript", "Node.js", "Python", "AWS", "Docker", "Jenkins", "MySQL", "PostgreSQL", "MongoDB", "Redis"],
      type: "full-time",
      industry: "SaaS/HR Tech",
      companySize: "1000-2000",
      isRemote: false
    }
  ],
  
  education: [
    {
      id: "edu1",
      institution: "New Horizon College of Engineering",
      degree: "Bachelor's",
      field: "Electronics and Communication Engineering",
      startDate: "2014-08",
      endDate: "2018-05",
      location: "Bangalore, India",
      activities: [
        "Project Trainee at ISRO - Weather prediction model using K-means clustering and Linear Regression (60% accuracy improvement)",
        "Co-Organizer of TEDX NHCE 2018",
        "Core Team member for National level cultural fest Sargam (2017, 2018)",
        "2nd place at national level project exhibition tech horizon"
      ]
    }
  ],
  
  projects: [
    {
      id: "proj6",
      name: "Unwrap",
      description: "Zero-knowledge Secret Santa app, REST API, and dual MCP server built in Rust on Cloudflare Workers + D1",
      longDescription: "Built a privacy-first gift exchange platform in Rust (Wasm) on Cloudflare Workers and D1 featuring client-side P-256 ECIES encryption, WebAuthn ES256 passkeys with PRF key wrapping, unlinkable two-way encrypted chat, pluggable cycle/derangement matching with exclusions, and both Remote and Local zero-knowledge MCP servers.",
      technologies: ["Rust", "Cloudflare Workers", "Cloudflare D1", "WebAuthn", "WebCrypto", "TypeScript", "MCP", "Terraform"],
      role: "Creator & Full-Stack Engineer",
      startDate: "2026-12",
      url: "https://secret-santa.y4glory.com",
      github: "https://github.com/Amrithnath/Unwrap",
      demo: "https://secret-santa.y4glory.com",
      type: "personal",
      status: "completed",
      highlights: [
        "Zero-knowledge P-256 ECIES assignments with fixed-length padding and shuffled SQLite inserts",
        "Pure-Rust ES256 WebAuthn Passkeys with PRF hardware-backed key wrapping",
        "Unlinkable two-way encrypted anonymous chat and per-game reveal commitments",
        "Versioned REST API + OpenAPI 3.1, Remote Streamable HTTP MCP, and Local Rust stdio MCP",
        "Consensus-based passphrase recovery with participant quorum and real-admin veto",
        "Admin one-time participant reset links, self-service PIN rotation, and 30d/60d retention",
        "Cloudflare Workers Observability and feature flags for rollout and operations",
        "Codified Cloudflare D1, Custom Domain, and DNS infrastructure with Terraform"
      ],
      teamSize: 1
    },
    {
      id: "proj7",
      name: "SplitHelper",
      description: "Zero-knowledge, local-first expense and budgeting PWA for groups, events, pairs, and personal spending",
      longDescription: "Built an end-to-end encrypted expense platform using Ed25519 identities, X25519 key agreement, and AES-256-GCM with AAD. React + Mantine with Dexie/IndexedDB provide a durable offline PWA, while Cloudflare Workers, Durable Objects, D1, and R2 operate as an opaque encrypted relay.",
      technologies: ["TypeScript", "React", "Mantine", "Dexie", "Cloudflare Workers", "Durable Objects", "Cloudflare R2", "Cloudflare D1", "WebCrypto", "WebAuthn", "MCP"],
      role: "Creator & Full-Stack Engineer",
      startDate: "2026-12",
      url: "https://split.y4glory.com",
      github: "https://github.com/Amrithnath/splitnhow",
      demo: "https://split.y4glory.com",
      type: "personal",
      status: "in-progress",
      highlights: [
        "Ed25519/X25519 identities and AES-256-GCM E2EE with authenticated additional data",
        "Local-first React + Mantine PWA backed by Dexie/IndexedDB and a durable sync outbox",
        "Vote-gated debt simplification with stale-proposal invalidation",
        "Ephemeral client-encrypted R2 attachments with 7d/30d/90d TTL and EventClosed purge",
        "Personal budgets and spend calendar alongside group, event, and 1:1 ledgers",
        "Local E2EE MCP, CLI, and authenticated 127.0.0.1 HTTP API"
      ],
      teamSize: 1
    },
    {
      id: "proj8",
      name: "Mesh-Map (Bluetooth Mesh App)",
      description: "Local-first, post-quantum encrypted proximity radar and offline multi-hop Bluetooth LE mesh chat (invite-only private beta)",
      longDescription: "Built a local-first proximity radar and offline multi-hop BLE mesh chat using a shared Rust PQC core (ML-KEM-768 + X25519, ML-DSA-65 + Ed25519, ChaCha20-Poly1305) compiled to WASM and Android JNI, paired with a Kotlin/Jetpack Compose Android app and an offline-first React PWA with an opt-in RAM-only Cloudflare Durable Object relay.",
      technologies: ["Rust", "WebAssembly", "Kotlin", "Jetpack Compose", "Bluetooth LE", "TypeScript", "React", "Cloudflare Workers", "Durable Objects"],
      role: "Creator & Systems Engineer",
      startDate: "2026-02",
      url: "https://mesh-map.y4glory.com",
      github: "https://github.com/Amrithnath/Bluetooth-mesh-app",
      type: "personal",
      status: "in-progress",
      highlights: [
        "Shared Rust PQC core with ML-KEM-768 + X25519, ML-DSA-65 + Ed25519, ChaCha20-Poly1305, and 15-minute rotating BLE privacy tags",
        "Native Android app (Kotlin + Jetpack Compose) with BLE 5.0 Coded PHY Long Range and GATT store-and-forward sync",
        "Offline-first React + pqc-wasm PWA with zero-knowledge #join= QR group join and opt-in RAM-only Durable Object bridge"
      ],
      teamSize: 1
    },
    {
      id: "proj1",
      name: "Personal Website",
      description: "Fast and optimized personal portfolio website built with Astro framework",
      longDescription: "Developed using Astro framework to create a fast and well optimized website with automated deployment pipeline and mail server setup.",
      technologies: ["Astro", "TypeScript", "CSS", "Cloudflare", "GitHub Actions"],
      role: "Full-Stack Developer",
      startDate: "2020-01",
      url: "https://amrithnath.dev",
      github: "https://github.com/Amrithnath/Astro-portfolio",
      type: "personal",
      status: "in-progress",
      highlights: [
        "Achieved 90% Lighthouse score with 100% best practices",
        "Built an in-browser privacy scanner that checks ad blocking, fingerprinting, WebRTC leaks and browser versions without collecting data",
        "Live perf monitor and carbon estimate measured locally in the visitor's browser",
        "Automated deployment to multiple platforms (Cloudflare, GitHub, GCP, home lab)",
        "Custom mail server with DMARC, SPF rules",
        "Zero cost hosting (excluding domain renewal)",
        "Technical blogs and project documentation"
      ],
      teamSize: 1
    },
    {
      id: "proj2",
      name: "Raspberry Pi Weather Station & ML Prediction",
      description: "IoT weather station with machine learning prediction capabilities",
      longDescription: "Designed and built a weather station using Raspberry Pi and sensors, with automated data collection and ML-based weather prediction using 10+ years of historical data.",
      technologies: ["Raspberry Pi", "Arduino", "Python", "DynamoDB", "Machine Learning", "DHT11", "BMP180"],
      role: "Hardware & Software Engineer",
      startDate: "2017-01",
      endDate: "2018-12",
      type: "academic",
      status: "completed",
      highlights: [
        "Real-time weather data collection using sensor array",
        "Automated data ingestion to DynamoDB",
        "ML model for next-day weather prediction",
        "Processed 10+ years of historical weather data",
        "Visualization dashboards for data analysis"
      ],
      teamSize: 1
    },
    {
      id: "proj3",
      name: "Home Lab & Home Automation",
      description: "Multi-server home lab with IoT device orchestration",
      longDescription: "Built a comprehensive home server cluster for prototyping, development, and smart home automation, eliminating reliance on third-party cloud services.",
      technologies: ["Raspberry Pi", "Docker", "Reverse Proxy", "Load Balancer", "IoT", "Terraform"],
      role: "Systems Engineer",
      startDate: "2016-01",
      type: "personal",
      status: "in-progress",
      highlights: [
        "4 Raspberry Pi cluster for load balancing and prototyping",
        "Integrated all home IoT devices locally",
        "Reverse proxy and internal load balancer",
        "Working on NAS server for data backup",
        "Terraform scripts for local cloud testing"
      ],
      teamSize: 1
    },
    {
      id: "proj4",
      name: "TynyLinks (Serverless URL Shortener)",
      description: "Production-grade serverless URL shortening service built at Tydy",
      longDescription: "Created a scalable serverless URL shortener on AWS Lambda, API Gateway, and DynamoDB with collision-checked slug generation, profanity filtering, and click access logging, deployed in production at Tydy.",
      technologies: ["Node.js", "AWS Lambda", "DynamoDB", "API Gateway", "REST APIs"],
      role: "Full-Stack Developer",
      startDate: "2019-10",
      endDate: "2020-02",
      type: "professional",
      status: "completed",
      highlights: [
        "Serverless AWS Lambda + API Gateway + DynamoDB architecture",
        "Dual-mode moniker/shortid slug generator with collision and profanity guards",
        "Click access logging and UUID v4 API token validation",
        "Built and deployed in production at Tydy"
      ],
      teamSize: 2
    },
    {
      id: "proj5",
      name: "Autonomous Agricultural Rover",
      description: "AI-powered autonomous rover for farm management",
      longDescription: "Developed an agricultural rover using computer vision, machine learning, and reinforcement learning for autonomous navigation and farm management tasks.",
      technologies: ["OpenCV", "Machine Learning", "Reinforcement Learning", "Python", "Computer Vision"],
      role: "ML Engineer",
      startDate: "2015-08",
      endDate: "2016-05",
      type: "academic",
      status: "completed",
      highlights: [
        "Computer vision for navigation and obstacle detection",
        "Reinforcement learning for efficient path planning",
        "Sensor fusion for autonomous operation",
        "Agricultural application focus"
      ],
      teamSize: 2
    }
  ],
  
  skills: [
    {
      category: "Primary Language",
      priority: 1,
      skills: [
        { name: "Go", level: "expert", yearsOfExperience: 2, lastUsed: "2026-01" }
      ]
    },
    {
      category: "Other Languages",
      priority: 2,
      skills: [
        { name: "JavaScript", level: "expert", yearsOfExperience: 6, lastUsed: "2024-01" },
        { name: "TypeScript", level: "expert", yearsOfExperience: 5, lastUsed: "2024-01" },
        { name: "Node.js", level: "expert", yearsOfExperience: 6, lastUsed: "2024-01" },
        { name: "Python", level: "expert", yearsOfExperience: 6, lastUsed: "2024-01" },
        { name: "Java", level: "intermediate", yearsOfExperience: 3, lastUsed: "2023-06" },
        { name: "PHP", level: "intermediate", yearsOfExperience: 2, lastUsed: "2022-12" },
        { name: "Zig", level: "beginner", yearsOfExperience: 1, lastUsed: "2023-08" }
      ]
    },
    {
      category: "Web Technologies",
      priority: 2,
      skills: [
        { name: "Angular", level: "advanced", yearsOfExperience: 4, lastUsed: "2024-01" },
        { name: "REST APIs", level: "expert", yearsOfExperience: 6, lastUsed: "2024-01" },
        { name: "gRPC", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-11" },
        { name: "WebSockets", level: "advanced", yearsOfExperience: 3, lastUsed: "2023-12" },
        { name: "HTML", level: "expert", yearsOfExperience: 6, lastUsed: "2024-01" },
        { name: "CSS", level: "expert", yearsOfExperience: 6, lastUsed: "2024-01" },
        { name: "Apache Web Server", level: "advanced", yearsOfExperience: 4, lastUsed: "2023-10" }
      ]
    },
    {
      category: "Cloud & Serverless",
      priority: 3,
      skills: [
        { name: "AWS", level: "expert", yearsOfExperience: 5, lastUsed: "2024-01", certified: true },
        { name: "AWS Lambda", level: "expert", yearsOfExperience: 4, lastUsed: "2024-01" },
        { name: "Google Cloud Platform", level: "advanced", yearsOfExperience: 3, lastUsed: "2023-11", certified: true },
        { name: "Cloudflare Workers", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-12" },
        { name: "Google Cloud Functions", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-09" }
      ]
    },
    {
      category: "Databases",
      priority: 4,
      skills: [
        { name: "MySQL", level: "expert", yearsOfExperience: 6, lastUsed: "2024-01" },
        { name: "PostgreSQL", level: "advanced", yearsOfExperience: 4, lastUsed: "2024-01" },
        { name: "MongoDB", level: "advanced", yearsOfExperience: 4, lastUsed: "2023-12" },
        { name: "Neo4j", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-08" },
        { name: "Redis", level: "advanced", yearsOfExperience: 3, lastUsed: "2024-01" },
        { name: "DynamoDB", level: "advanced", yearsOfExperience: 3, lastUsed: "2023-11" },
        { name: "Google BigQuery", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-10" },
        { name: "AWS Athena", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-09" }
      ]
    },
    {
      category: "DevOps",
      priority: 5,
      skills: [
        { name: "Docker", level: "expert", yearsOfExperience: 5, lastUsed: "2024-01" },
        { name: "Jenkins", level: "advanced", yearsOfExperience: 4, lastUsed: "2024-01" },
        { name: "GitHub Actions", level: "advanced", yearsOfExperience: 3, lastUsed: "2024-01" },
        { name: "Terraform", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-11" },
        { name: "Kubernetes", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-10" },
        { name: "Linux Server", level: "expert", yearsOfExperience: 6, lastUsed: "2024-01" }
      ]
    },
    {
      category: "IoT & Hardware",
      priority: 6,
      skills: [
        { name: "Raspberry Pi", level: "expert", yearsOfExperience: 8, lastUsed: "2024-01" },
        { name: "Arduino", level: "advanced", yearsOfExperience: 6, lastUsed: "2023-12" },
        { name: "ESP32", level: "advanced", yearsOfExperience: 4, lastUsed: "2023-11" },
        { name: "Sensors", level: "advanced", yearsOfExperience: 6, lastUsed: "2023-12" }
      ]
    },
    {
      category: "Monitoring & Security",
      priority: 7,
      skills: [
        { name: "Grafana", level: "advanced", yearsOfExperience: 3, lastUsed: "2024-01" },
        { name: "New Relic", level: "advanced", yearsOfExperience: 3, lastUsed: "2024-01" },
        { name: "SonarQube", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-12" },
        { name: "OWASP ZAP", level: "intermediate", yearsOfExperience: 2, lastUsed: "2023-11" }
      ]
    },
    {
      category: "AI & Machine Learning",
      priority: 8,
      skills: [
        { name: "OpenAI", level: "expert", yearsOfExperience: 2, lastUsed: "2025-08" },
        { name: "Google Gemini", level: "intermediate", yearsOfExperience: 1, lastUsed: "2025-08" },
        { name: "Model Context Protocol (MCP)", level: "intermediate", yearsOfExperience: 0.5, lastUsed: "2025-08" },
        { name: "LangChain", level: "intermediate", yearsOfExperience: 0, lastUsed: "2025-08" },
      ]
    }
  ],
  
  certifications: [
    {
      id: "cert1",
      name: "ISC2 CC (Cybersecurity)",
      issuer: "ISC2",
      issueDate: "2024-04",
      expiryDate: "2027-04",
      skills: ["Cybersecurity", "Risk Management", "Security Controls"]
    },
    {
      id: "cert2",
      name: "From Data to Insights with Google Cloud",
      issuer: "Google Cloud",
      issueDate: "2019-07",
      skills: ["Google Cloud Platform", "BigQuery", "Data Analytics", "ML"]
    }
  ],
  
  awards: [
    {
      id: "award1",
      name: "Employee of the Year",
      issuer: "Tydy",
      date: "2022-12",
      description: "Recognized for outstanding contributions to product development and client success",
      type: "professional"
    },
    {
      id: "award2",
      name: "Employee of the Quarter",
      issuer: "Tydy",
      date: "2023-03",
      description: "Q1 2023 recognition for exceptional performance and leadership",
      type: "professional"
    },
    {
      id: "award3",
      name: "Employee of the Quarter",
      issuer: "Tydy", 
      date: "2021-09",
      description: "Q3 2021 recognition for technical excellence and project delivery",
      type: "professional"
    },
    {
      id: "award4",
      name: "2nd Place - National Level Project Exhibition",
      issuer: "Tech Horizon",
      date: "2018-03",
      description: "Weather prediction model using machine learning achieved 2nd place at national tech conference",
      type: "academic"
    }
  ],
  
  volunteer: [
    {
      id: "vol1",
      organization: "TEDX NHCE",
      role: "Co-Organizer",
      startDate: "2017-08",
      endDate: "2018-05",
      description: "Co-organized TEDx event at New Horizon College of Engineering",
      achievements: [
        "Successfully coordinated TEDx event with 500+ attendees",
        "Managed speaker coordination and event logistics",
        "Led team of 15+ volunteers"
      ],
      skills: ["Event Management", "Leadership", "Public Speaking"]
    },
    {
      id: "vol2",
      organization: "Sargam Cultural Fest",
      role: "Core Team Member",
      startDate: "2016-08",
      endDate: "2018-05",
      description: "Core team member for national level cultural fest at NHCE",
      achievements: [
        "Organized national level cultural festival for 2 consecutive years",
        "Coordinated with multiple colleges across India",
        "Managed technical and cultural event logistics"
      ],
      skills: ["Event Management", "Coordination", "Team Leadership"]
    }
  ],
  
  publications: [],
  
  languages: [
    { language: "English", proficiency: "native" },
    { language: "Hindi", proficiency: "professional" },
    { language: "Kannada", proficiency: "professional" },
    { language: "Tamil", proficiency: "native" }
  ],
  
  customSections: [
    {
      id: "interests",
      title: "Interests",
      type: "list",
      content: ["Photography", "Gaming", "Travel", "Open Source Contributing"],
      priority: 10
    }
  ],
  
  templates: [
    {
      id: "standard",
      name: "Standard Professional",
      description: "Classic resume format suitable for most positions",
      sections: ["contact", "summary", "experience", "education", "skills"],
      sectionOrder: ["contact", "summary", "experience", "education", "skills"],
      settings: {
        theme: "classic",
        colorScheme: "blue",
        layout: "single-column",
        fontSize: "medium",
        pageMargins: "normal",
        includePhoto: false
      }
    },
    {
      id: "technical",
      name: "Technical Focus",
      description: "Emphasizes technical skills and projects",
      sections: ["contact", "summary", "skills", "experience", "projects", "education"],
      sectionOrder: ["contact", "summary", "skills", "experience", "projects", "education"],
      settings: {
        theme: "modern",
        colorScheme: "green",
        layout: "two-column",
        fontSize: "medium",
        pageMargins: "normal",
        includePhoto: false
      }
    },
    {
      id: "comprehensive",
      name: "Comprehensive",
      description: "Includes all available sections",
      sections: ["contact", "summary", "experience", "education", "skills", "projects", "certifications", "awards", "volunteer", "publications", "languages"],
      sectionOrder: ["contact", "summary", "experience", "education", "skills", "projects", "certifications", "awards", "volunteer", "publications", "languages"],
      settings: {
        theme: "minimal",
        colorScheme: "black",
        layout: "single-column",
        fontSize: "small",
        pageMargins: "narrow",
        includePhoto: true
      }
    }
  ],
  
  defaultTemplate: "standard",
  lastUpdated: "2026-12-03",
  version: "1.0.0"
};