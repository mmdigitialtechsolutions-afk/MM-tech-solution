import type {
  NavLink,
  Service,
  ProcessStep,
  Testimonial,
  PortfolioItem,
  Feature,
  PricingTier,
  FAQItem,
  TechStackItem,
} from "@/types";

/* ─── Site Meta ─────────────────────────────────────────────── */

export const FOUNDER = {
  name: "Ashok",
  role: "Founder & Chief Executive Officer",
  company: "MM digital solution tech",
  bio: "Visionary technology architect & entrepreneur building high-performance AI agents, enterprise cloud platforms, and full-stack digital solutions. Committed to turning complex technical visions into production-grade scalable systems.",
  quote: "“We don’t just write code — we engineer high-impact digital engines that scale businesses.”",
  image: "/founder.jpg",
  badge: "Verified Founder & CEO",
  skills: ["AI/ML Architecture", "Cloud Engineering", "Enterprise Full-Stack", "Agentic Workflows"],
  stats: [
    { label: "Projects Delivered", value: "3,400+" },
    { label: "Global Reach", value: "30+ Countries" },
    { label: "Client Satisfaction", value: "99.8%" },
    { label: "Response Time", value: "< 1 Hour" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/ashokkumar-k-a78625402/",
    github: "https://github.com/mmdigitialtechsolutions-afk",
    portfolio: "https://ak-portfolio-iota.vercel.app/",
    email: "mailto:mmdigitialtechsolutions@gmail.com",
    whatsapp: "https://wa.me/919342066892",
    phone: "tel:+919342066892",
  },
} as const;

export const SITE = {
  name: "MM digital solution tech",
  tagline: "We Build. We Automate. We Deliver.",
  description:
    "From student projects to enterprise AI systems — MM Digital Solutions turns ideas into live products. Based in Tamil Nadu, India.",
  url: "https://mmdigital.in",
  email: "mmdigitialtechsolutions@gmail.com",
  phone: "+91 9342066892",
  whatsapp: "919342066892", // for WhatsApp direct link
  address: "Tamil Nadu, India",
  social: {
    linkedin: "https://www.linkedin.com/in/ashokkumar-k-a78625402/",
    github: "https://github.com/mmdigitialtechsolutions-afk",
    instagram: "https://instagram.com/mm_digital_solutions",
    whatsapp: "https://wa.me/919342066892",
  },
} as const;

/* ─── Color Palette ─────────────────────────────────────────── */

export const COLORS = {
  primary: "#0A0A0F",
  secondary: "#111118",
  accent: "#6C63FF", // Purple
  accentCta: "#00D4AA", // Teal
  accentGlow: "#8B5CF6", // Lighter purple glow
  textPrimary: "#F0F0FF",
  textSecondary: "#9999BB",
  border: "#2A2A3E",
} as const;

/* ─── Navigation ──────────────────────────────────────────────── */

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/* ─── Scrolling Tech Marquee ──────────────────────────────────── */

export const TRUSTED_TECHNOLOGIES = [
  "Python",
  "React",
  "Node.js",
  "TensorFlow",
  "LangChain",
  "FastAPI",
  "Power BI",
  "Flutter",
  "MySQL",
  "OpenAI",
  "n8n",
  "Vercel",
] as const;

/* ─── Services ────────────────────────────────────────────────── */

export const SERVICES: Service[] = [
  {
    id: "enterprise-software",
    title: "Enterprise Software Engineering",
    description: "Scalable custom software, full-stack applications, and legacy system modernization.",
    icon: "Laptop",
    gradient: "from-purple-500 to-indigo-600",
  },
  {
    id: "cloud-web-architecture",
    title: "Cloud & Web Architecture",
    description: "High-performance web platforms built with secure, cloud-native infrastructure.",
    icon: "Globe",
    gradient: "from-cyan-500 to-teal-500",
  },
  {
    id: "intelligent-automation",
    title: "Intelligent Automation",
    description: "End-to-end process automation using advanced RPA, n8n, and custom AI orchestration.",
    icon: "Zap",
    gradient: "from-amber-500 to-yellow-500",
  },
  {
    id: "ai-agents",
    title: "Autonomous AI Agents",
    description: "Deploying autonomous agentic systems that reason, research, and execute complex workflows.",
    icon: "Bot",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "predictive-ml",
    title: "Predictive ML & Data Pipelines",
    description: "Custom machine learning models, NLP engines, and enterprise data architectures.",
    icon: "Brain",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "gen-ai",
    title: "Generative AI & LLMs",
    description: "RAG implementations and fine-tuned language models tailored specifically for your proprietary data.",
    icon: "Sparkles",
    gradient: "from-pink-500 to-rose-600",
  },
  {
    id: "mobile-b2b",
    title: "B2B Mobile Platforms",
    description: "Secure, robust mobile applications designed for enterprise mobility and seamless integration.",
    icon: "Smartphone",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "api-integration",
    title: "API & System Integrations",
    description: "Seamless microservices architecture, secure webhook integrations, and REST/GraphQL APIs.",
    icon: "Layers",
    gradient: "from-orange-500 to-red-500",
  },
  {
    id: "data-analytics",
    title: "Data Analytics & BI",
    description: "Transforming raw data into interactive dashboards, visual reports, and actionable business insights.",
    icon: "Activity",
    gradient: "from-sky-500 to-cyan-600",
  },
];

/* ─── Why Choose Us Features ──────────────────────────────────── */

export const FEATURES: Feature[] = [
  {
    title: "Affordable Pricing",
    description: "Student-friendly budgets, startup rates",
    icon: "Coins",
  },
  {
    title: "Fast Turnaround",
    description: "Most projects delivered in 3–14 days",
    icon: "Clock",
  },
  {
    title: "Real Deployments",
    description: "We don't just code — we deploy live",
    icon: "ExternalLink",
  },
  {
    title: "Full Support",
    description: "WhatsApp support, revisions included",
    icon: "MessageCircle",
  },
];

/* ─── Process Steps ───────────────────────────────────────────── */

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Share Your Idea",
    description: "Tell us what you need via WhatsApp or the form.",
    icon: "ClipboardList",
  },
  {
    step: 2,
    title: "We Plan & Quote",
    description: "Free consultation + timeline + cost estimate within 24 hrs.",
    icon: "Lightbulb",
  },
  {
    step: 3,
    title: "We Build",
    description: "Development with regular updates & demo checkpoints.",
    icon: "Hammer",
  },
  {
    step: 4,
    title: "We Deliver",
    description: "Live deployment + documentation + post-delivery support.",
    icon: "Rocket",
  },
];

/* ─── Portfolio Items ─────────────────────────────────────────── */

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "attendance-face-rec",
    title: "Student Attendance System with Face Recognition",
    category: "AI/ML",
    description: "Real-time face detection and logging system for schools and colleges.",
    image: "/portfolio/face-attendance.jpg",
    tags: ["Python", "OpenCV", "MySQL"],
  },
  {
    id: "tamil-ecommerce",
    title: "E-Commerce Site for Local TN Clothing Brand",
    category: "Web",
    description: "Modern shopping store with Tamil roots, integrated local payment gateways.",
    image: "/portfolio/ecommerce.jpg",
    tags: ["React", "Node.js", "Vercel"],
  },
  {
    id: "whatsapp-order-bot",
    title: "WhatsApp Bot for Order Tracking",
    category: "AI Automation",
    description: "Self-service customer bot using Twilio, custom Python APIs, and OpenAI.",
    image: "/portfolio/whatsapp-bot.jpg",
    tags: ["FastAPI", "n8n", "OpenAI"],
  },
  {
    id: "coimbatore-coaching",
    title: "Lead Gen Page for Coimbatore Coaching Center",
    category: "Landing Page",
    description: "Optimized landing page capturing student registrations with high conversion.",
    image: "/portfolio/coaching-landing.jpg",
    tags: ["Next.js", "Tailwind CSS", "Figma"],
  },
  {
    id: "job-application-agent",
    title: "Job Application Automation Bot",
    category: "AI Agent",
    description: "Autonomous browser agent that fills out applications and updates Google Sheets.",
    image: "/portfolio/job-bot.jpg",
    tags: ["LangChain", "Python", "Selenium"],
  },
  {
    id: "retail-sales-model",
    title: "Sales Prediction Model for Retail SMB",
    category: "ML Model",
    description: "Custom ML forecasting dashboard built in Power BI and Python.",
    image: "/portfolio/sales-predict.jpg",
    tags: ["TensorFlow", "FastAPI", "Power BI"],
  },
];

/* ─── Testimonials ────────────────────────────────────────────── */

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Karthik R.",
    role: "B.E. CSE Student",
    company: "Anna University",
    content: "Got my final year project done in 5 days — clean code, full explanation, deployed on Vercel. 10/10!",
    rating: 5,
    avatar: "/testimonials/avatar-1.jpg",
  },
  {
    id: "2",
    name: "Priya M.",
    role: "Salon Owner",
    company: "Coimbatore",
    content: "MM Digital built our salon's website and booking page. We're getting 3x more inquiries now.",
    rating: 5,
    avatar: "/testimonials/avatar-2.jpg",
  },
  {
    id: "3",
    name: "Ramesh T.",
    role: "Startup Founder",
    company: "Chennai",
    content: "Their AI chatbot saved us 4 hours of daily manual work. Affordable and genuinely effective.",
    rating: 5,
    avatar: "/testimonials/avatar-3.jpg",
  },
];

/* ─── Stats (Hero) ────────────────────────────────────────────── */

export const HERO_STATS = [
  { label: "Projects Done", value: 50, suffix: "+" },
  { label: "Happy Clients", value: 10, suffix: "+" },
  { label: "AI/ML Ready", value: 100, suffix: "%" },
  { label: "Fast Delivery", value: 100, suffix: "%" },
] as const;


/* ─── COMPATIBILITY EXPORTS FOR OTHER PROJECT COMPONENTS ──────── */

export const TRUSTED_COMPANIES = [
  "Microsoft",
  "Google",
  "Amazon",
  "TCS",
  "Infosys",
  "Wipro",
  "Flipkart",
  "Razorpay",
  "Zoho",
  "Freshworks",
] as const;

export const CASE_STUDIES = [
  {
    id: "retail-ai",
    title: "Retail Giant AI Transformation",
    client: "Major Retail Chain",
    result: "340% ROI in 12 months",
    description:
      "Implemented AI-powered inventory management and demand forecasting across 500+ stores.",
    metrics: [
      { label: "Cost Reduction", value: "45%" },
      { label: "Revenue Growth", value: "28%" },
      { label: "Efficiency Gain", value: "60%" },
    ],
  },
  {
    id: "bank-automation",
    title: "Banking Process Automation",
    client: "Leading Private Bank",
    result: "80% faster processing",
    description:
      "Automated loan processing pipeline reducing manual work and error rates significantly.",
    metrics: [
      { label: "Processing Time", value: "-80%" },
      { label: "Error Rate", value: "-95%" },
      { label: "Customer Satisfaction", value: "+42%" },
    ],
  },
  {
    id: "startup-mvp",
    title: "SaaS MVP to Series A",
    client: "FinTech Startup",
    result: "$5M Series A raised",
    description:
      "Built and scaled MVP to production-ready platform, enabling successful funding round.",
    metrics: [
      { label: "Time to Market", value: "8 weeks" },
      { label: "Active Users", value: "50K+" },
      { label: "Uptime", value: "99.99%" },
    ],
  },
] as const;

export const TECH_STACK: TechStackItem[] = [
  { name: "Next.js", category: "Frontend", icon: "Nextjs" },
  { name: "React", category: "Frontend", icon: "React" },
  { name: "TypeScript", category: "Language", icon: "TypeScript" },
  { name: "Python", category: "Backend", icon: "Python" },
  { name: "Node.js", category: "Backend", icon: "Nodejs" },
  { name: "PostgreSQL", category: "Database", icon: "PostgreSQL" },
  { name: "Supabase", category: "Backend", icon: "Supabase" },
  { name: "Azure", category: "Cloud", icon: "Azure" },
  { name: "AWS", category: "Cloud", icon: "AWS" },
  { name: "Docker", category: "DevOps", icon: "Docker" },
  { name: "Kubernetes", category: "DevOps", icon: "Kubernetes" },
  { name: "TensorFlow", category: "AI/ML", icon: "TensorFlow" },
  { name: "OpenAI", category: "AI/ML", icon: "OpenAI" },
  { name: "Power BI", category: "Analytics", icon: "PowerBI" },
  { name: "Figma", category: "Design", icon: "Figma" },
  { name: "Three.js", category: "3D", icon: "Threejs" },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: "₹5,000",
    period: "project",
    description: "Perfect for startups and small businesses launching their digital presence.",
    features: [
      "Custom website or landing page",
      "Responsive design",
      "Basic SEO setup",
      "Contact form integration",
      "30 days support",
      "Performance optimization",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    id: "professional",
    name: "Professional",
    price: "₹8,000",
    period: "project",
    description: "Full-scale digital solutions for growing businesses ready to scale.",
    features: [
      "Full-stack web application",
      "Custom UI/UX design",
      "API development",
      "Database architecture",
      "Cloud deployment",
      "90 days support",
      "Analytics integration",
      "Admin dashboard",
    ],
    highlighted: true,
    cta: "Most Popular",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "quote",
    description: "Mission-critical systems with AI, automation, and enterprise integrations.",
    features: [
      "AI/ML integration",
      "Enterprise architecture",
      "Multi-platform deployment",
      "Dedicated team",
      "SLA guarantee",
      "24/7 priority support",
      "Security audit",
      "Training & documentation",
      "Ongoing maintenance",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What services does MM Digital offer?",
    answer:
      "We offer comprehensive digital transformation services including AI development, GenAI solutions, machine learning, data analytics, automation, CRM/ERP, cloud solutions, web and mobile development, UI/UX design, branding, SEO, Power BI, and custom enterprise software.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope. A landing page takes 2-4 weeks, a full web application 8-12 weeks, and enterprise systems 3-6 months. We provide detailed timelines during the discovery phase.",
  },
  {
    question: "Do you work with startups or only enterprises?",
    answer:
      "We work with businesses of all sizes — from ambitious startups to Fortune 500 enterprises. Our Starter, Professional, and Enterprise tiers are designed to match different scales and budgets.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "Our core stack includes Next.js, React, TypeScript, Python, Node.js, PostgreSQL, Supabase, Azure, AWS, TensorFlow, OpenAI, and Three.js. We choose the best technology for each project's specific needs.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes. All plans include post-launch support (30-90 days depending on tier). Enterprise clients receive 24/7 priority support with SLA guarantees and ongoing maintenance packages.",
  },
  {
    question: "How do you ensure project quality?",
    answer:
      "We follow agile methodology with code reviews, automated testing, CI/CD pipelines, performance audits, and security scans. Every deliverable goes through our quality assurance process before deployment.",
  },
  {
    question: "Can you integrate AI into our existing systems?",
    answer:
      "Absolutely. We specialize in AI integration — from adding chatbots and recommendation engines to building full RAG pipelines and custom ML models that connect with your existing infrastructure.",
  },
  {
    question: "What is your pricing model?",
    answer:
      "We offer project-based pricing with three tiers starting at ₹2,50,000. Enterprise projects are custom-quoted based on scope, timeline, and team requirements. Contact us for a detailed proposal.",
  },
];

export const SERVICE_OPTIONS = SERVICES.map((s) => ({
  value: s.id,
  label: s.title,
}));

export const BUDGET_OPTIONS = [
  { value: "under-5l", label: "Under ₹5 Lakhs" },
  { value: "5l-10l", label: "₹5 – 10 Lakhs" },
  { value: "10l-25l", label: "₹10 – 25 Lakhs" },
  { value: "25l-50l", label: "₹25 – 50 Lakhs" },
  { value: "above-50l", label: "Above ₹50 Lakhs" },
  { value: "custom", label: "Custom / Enterprise" },
] as const;

export const TRUSTED_CLIENTS = [
  { name: "RoofAid USA", logo: "/reference-assets/roofaid.png" },
  { name: "Edgerton Strategies", logo: "/reference-assets/edgertonstrategies.png" },
  { name: "University of Toronto", logo: "/reference-assets/uoftoronto.svg" },
  { name: "Fujitsu", logo: "/reference-assets/fujitsu.svg" },
  { name: "Teka", logo: "/reference-assets/teka.svg" },
  { name: "ISKCON", logo: "/reference-assets/iskcon.png" },
  { name: "Abu Dhabi Coop", logo: "/reference-assets/adcoop.png" },
  { name: "Abu Dhabi Ports", logo: "/reference-assets/adports.svg" },
  { name: "All Star Influencers", logo: "/reference-assets/allstarinfluencers.svg" },
  { name: "Arizona State University", logo: "/reference-assets/asu.png" },
  { name: "Cetu", logo: "/reference-assets/cetu.svg" },
  { name: "Fujairah Port", logo: "/reference-assets/fujairahport.png" },
  { name: "Huawei", logo: "/reference-assets/huawei.png" },
  { name: "Kiss USA", logo: "/reference-assets/kissusa.png" },
  { name: "Makani", logo: "/reference-assets/makani.svg" },
  { name: "Orange", logo: "/reference-assets/orange.svg" },
  { name: "Patang", logo: "/reference-assets/patang.png" },
  { name: "Petronas", logo: "/reference-assets/petronas.svg" },
  { name: "Royal Commission for AlUla", logo: "/reference-assets/rcu.svg" },
  { name: "Transworld", logo: "/reference-assets/transworld.png" }
] as const;

export const CLOUD_AI_PLATFORMS = [
  { name: "AWS", logo: "/reference-assets/aws.svg" },
  { name: "GCP", logo: "/reference-assets/gcp.svg" },
  { name: "Azure", logo: "/reference-assets/azure.svg" },
  { name: "Nvidia", logo: "/reference-assets/nvidia.svg" },
  { name: "OpenAI", logo: "/reference-assets/openai.svg" },
  { name: "Anthropic", logo: "/reference-assets/anthropic.svg" },
  { name: "Gemini", logo: "/reference-assets/gemini.svg" },
  { name: "Grok", logo: "/reference-assets/grok.svg" },
  { name: "Perplexity", logo: "/reference-assets/perplexity.svg" },
  { name: "Google AI", logo: "/reference-assets/googleai.svg" },
  { name: "Hugging Face", logo: "/reference-assets/huggingface.svg" },
  { name: "Llama", logo: "/reference-assets/llama.svg" },
  { name: "LlamaIndex", logo: "/reference-assets/llamaindex.svg" },
  { name: "PyTorch", logo: "/reference-assets/pytorch.svg" },
  { name: "TensorFlow", logo: "/reference-assets/tensorflow.svg" },
  { name: "Kubernetes", logo: "/reference-assets/kubernetes.svg" },
  { name: "LangChain", logo: "/reference-assets/langchain.svg" },
  { name: "LangGraph", logo: "/reference-assets/langgraph.svg" },
  { name: "Mistral", logo: "/reference-assets/mistral.svg" },
  { name: "Pinecone", logo: "/reference-assets/pinecone.svg" },
  { name: "Qdrant", logo: "/reference-assets/qdrant.svg" },
  { name: "Weaviate", logo: "/reference-assets/weaviate.svg" },
  { name: "Vercel", logo: "/reference-assets/vercel.svg" },
] as const;

export const INDUSTRY_BADGES = [
  "/reference-assets/top-ai-app-developers-c2creviews.webp",
  "/reference-assets/top-ai-development-selectedfirms.webp",
  "/reference-assets/top-it-consulting-itrate.webp",
  "/reference-assets/top-service-provider-rightfirms.webp",
  "/reference-assets/top-software-development-selectedfirms.webp",
  "/reference-assets/top-web-development-selectedfirms.webp",
  "/reference-assets/best-support-softwaresuggest.webp",
] as const;

export const TRUSTED_TECHNOLOGIES_WITH_LOGOS = [
  { name: "AWS", logo: "/reference-assets/aws.svg" },
  { name: "Azure", logo: "/reference-assets/azure.svg" },
  { name: "GCP", logo: "/reference-assets/gcp.svg" },
  { name: "OpenAI", logo: "/reference-assets/openai.svg" },
  { name: "Anthropic", logo: "/reference-assets/anthropic.svg" },
  { name: "Gemini", logo: "/reference-assets/gemini.svg" },
  { name: "Grok", logo: "/reference-assets/grok.svg" },
  { name: "LangChain", logo: "/reference-assets/langchain.svg" },
  { name: "LangGraph", logo: "/reference-assets/langgraph.svg" },
  { name: "LlamaIndex", logo: "/reference-assets/llamaindex.svg" },
  { name: "Pinecone", logo: "/reference-assets/pinecone.svg" },
  { name: "Weaviate", logo: "/reference-assets/weaviate.svg" },
  { name: "Qdrant", logo: "/reference-assets/qdrant.svg" },
  { name: "Hugging Face", logo: "/reference-assets/huggingface.svg" },
  { name: "Nvidia", logo: "/reference-assets/nvidia.svg" },
  { name: "Kubernetes", logo: "/reference-assets/kubernetes.svg" },
  { name: "Vercel", logo: "/reference-assets/vercel.svg" },
] as const;

export const ANIMATION = {
  duration: {
    fast: 0.3,
    normal: 0.6,
    slow: 1.0,
  },
  ease: {
    default: [0.25, 0.46, 0.45, 0.94] as const,
    spring: { type: "spring" as const, stiffness: 100, damping: 15 },
    smooth: [0.43, 0.13, 0.23, 0.96] as const,
  },
  stagger: 0.1,
} as const;
