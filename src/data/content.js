export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export const CAPABILITY_RIBBON = [
  'Website Development',
  'E-commerce Platforms',
  'Custom Software Architecture',
  'AI Automation Workflows',
  'Intelligent Chatbots',
  'Business Process Automation',
  'SEO & Performance Optimization',
  'Digital Transformation',
];

export const SERVICE_CATEGORIES = [
  'All',
  'Web & Commerce',
  'Software & AI',
  'Growth & Care',
];

export const SERVICES = [
  {
    id: 'website-development',
    title: 'Website Development',
    category: 'Web & Commerce',
    icon: 'Globe',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85',
    alt: 'Minimalist laptop workstation displaying clean web development code',
    shortDescription:
      'Bespoke, high-speed corporate websites engineered for clarity, brand prestige, and conversion across every device.',
    overview:
      'We architect modern marketing websites and digital flagships that elevate how clients perceive your brand. Every build combines refined visual hierarchy, responsive engineering, semantic SEO foundations, and effortless content scalability.',
    deliverables: [
      'Responsive UI/UX design tailored to brand identity',
      'React / Next.js or modern static architecture',
      'Core Web Vitals and mobile speed optimization',
      'Structured SEO metadata and clean accessibility',
    ],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    id: 'ecommerce-development',
    title: 'E-commerce Development',
    category: 'Web & Commerce',
    icon: 'ShoppingBag',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85',
    alt: 'Modern digital payment and e-commerce checkout experience',
    shortDescription:
      'Scalable online storefronts with frictionless checkout flows, catalog management, and secure payment integrations.',
    overview:
      'From boutique digital brands to multi-category retail catalogs, we design e-commerce platforms focused on trust, effortless browsing, and reliable order operations built to grow alongside your revenue.',
    deliverables: [
      'Custom storefront design and product filtering',
      'Cart, checkout, and payment gateway integration',
      'Inventory, order, and customer account dashboards',
      'Mobile-first shopping ergonomics and analytics hooks',
    ],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    category: 'Software & AI',
    icon: 'Code2',
    image:
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1000&q=85',
    alt: 'Software engineering code displayed on a high-contrast workstation screen',
    shortDescription:
      'Tailor-made web applications, internal portals, and operational platforms engineered around your exact business rules.',
    overview:
      'When off-the-shelf tools slow down your operations, we engineer clean, modular software built specifically for your teams—securely handling data, permissions, reporting, and cross-system integrations.',
    deliverables: [
      'Architecture planning and relational database modeling',
      'Role-based dashboards, admin portals, and APIs',
      'Third-party ERP, CRM, and payment integrations',
      'Maintainable codebase ready for iterative scaling',
    ],
    stack: ['React', 'Node.js', 'Python', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    category: 'Software & AI',
    icon: 'Cpu',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85',
    alt: 'Abstract visualization representing artificial intelligence and automated neural systems',
    shortDescription:
      'Intelligent AI-powered workflows that handle repetitive tasks, classify information, and accelerate decision-making.',
    overview:
      'We connect modern AI APIs with your existing business tools to automate lead qualification, document processing, reporting summaries, and customer communications—reducing manual effort while preserving accuracy.',
    deliverables: [
      'Opportunity mapping for practical AI adoption',
      'Custom LLM prompt pipelines and API orchestration',
      'Automated lead routing and inquiry triage',
      'Monitoring guardrails and human-in-the-loop reviews',
    ],
    stack: ['Python', 'n8n', 'AI APIs', 'Node.js'],
  },
  {
    id: 'ai-chatbot-integration',
    title: 'AI Chatbot Integration',
    category: 'Software & AI',
    icon: 'MessageSquareCode',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',
    alt: 'Clean digital interface dashboard representing intelligent customer automation',
    shortDescription:
      'Conversational assistants embedded across websites and messaging channels to answer queries and capture qualified leads.',
    overview:
      'Deliver responsive, brand-aligned support around the clock. Our chatbots combine knowledge-base grounding with smooth handoff to your human team when complex conversations arise.',
    deliverables: [
      'Knowledge-grounded website and WhatsApp assistants',
      'Lead capture flows synced with your CRM or sheet',
      'Conversation tone tuning and safety boundaries',
      'Seamless human escalation pathways',
    ],
    stack: ['AI APIs', 'Python', 'n8n', 'Firebase'],
  },
  {
    id: 'business-process-automation',
    title: 'Business Process Automation',
    category: 'Software & AI',
    icon: 'Workflow',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
    alt: 'Close-up of precision electronic circuitry representing interconnected automated processes',
    shortDescription:
      'Streamlined end-to-end digital workflows connecting forms, CRMs, billing, notifications, and internal approvals.',
    overview:
      'Eliminate disconnected spreadsheets and repetitive data entry. We map bottlenecks across sales, operations, and service delivery, then automate them cleanly with reliable webhooks and orchestration tools.',
    deliverables: [
      'Workflow audit and automation blueprint',
      'Cross-platform syncs using n8n and custom APIs',
      'Automated alerts, invoices, and status updates',
      'Error handling, retry logic, and documentation',
    ],
    stack: ['n8n', 'Node.js', 'Python', 'Supabase'],
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    category: 'Web & Commerce',
    icon: 'Layers',
    image:
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1000&q=85',
    alt: 'Designer crafting modern interface layouts and wireframes for a website redesign',
    shortDescription:
      'Transform dated digital experiences into modern, authoritative brand platforms engineered for stronger engagement.',
    overview:
      'We reimagine structure, typography, visual storytelling, and mobile usability—preserving your valuable search equity while upgrading speed, clarity, and conversion pathways.',
    deliverables: [
      'UX critique and information architecture refresh',
      'Elevated visual system and responsive layouts',
      'URL mapping to protect existing search presence',
      'Performance overhaul and cleaner technical stack',
    ],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'HTML5'],
  },
  {
    id: 'seo-optimization',
    title: 'SEO Optimization',
    category: 'Growth & Care',
    icon: 'TrendingUp',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',
    alt: 'Business performance analytics and search optimization metrics displayed on a laptop',
    shortDescription:
      'Technical and on-page search foundations designed to improve visibility, discoverability, and organic inquiry quality.',
    overview:
      'Visibility begins with disciplined engineering. We align page speed, semantic structure, schema markup, metadata, and content hierarchy so search engines and prospective clients easily understand your value.',
    deliverables: [
      'Technical SEO audit and structured metadata setup',
      'Heading hierarchy, internal linking, and sitemap hygiene',
      'Mobile usability and page-load tuning',
      'Clear on-page recommendations aligned to search intent',
    ],
    stack: ['Next.js', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance',
    category: 'Growth & Care',
    icon: 'ShieldCheck',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85',
    alt: 'Modern data center server infrastructure symbolizing dependable website maintenance',
    shortDescription:
      'Proactive updates, security hygiene, uptime monitoring, and ongoing refinements to keep your digital presence dependable.',
    overview:
      'A high-performing website requires thoughtful stewardship after launch. We handle dependency updates, bug fixes, minor enhancements, backups, and performance checks so your team stays focused on growth.',
    deliverables: [
      'Routine framework, security, and plugin updates',
      'Backup verification and recovery readiness',
      'Content revisions and layout refinements',
      'Performance checks and technical issue resolution',
    ],
    stack: ['Firebase', 'Supabase', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'digital-solutions',
    title: 'Digital Solutions',
    category: 'Growth & Care',
    icon: 'Compass',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85',
    alt: 'Digital technology strategists collaborating across laptops in a modern workspace',
    shortDescription:
      'Comprehensive digital transformation guidance uniting web platforms, cloud data, and automation into one roadmap.',
    overview:
      'Whether modernizing legacy workflows or launching a new venture from scratch, we serve as your technology partner—selecting the right stack, sequencing deliverables sensibly, and guiding execution end to end.',
    deliverables: [
      'Technology advisory and digital roadmap planning',
      'Unified platform architecture across web and data',
      'Vendor, cloud, and integration recommendations',
      'Long-term scalability and maintainability reviews',
    ],
    stack: ['React', 'Python', 'PostgreSQL', 'AI APIs', 'n8n'],
  },
];

export const WHY_CHOOSE = [
  {
    number: '01',
    title: 'Modern Technology',
    icon: 'Cpu',
    description:
      'We build on proven, contemporary web, cloud, and AI foundations—avoiding fragile shortcuts that create costly technical debt later.',
    wide: true,
  },
  {
    number: '02',
    title: 'Business-Focused Solutions',
    icon: 'Target',
    description:
      'Every interface, integration, and automation starts from operational reality and measurable business goals rather than novelty.',
  },
  {
    number: '03',
    title: 'Scalable Architecture',
    icon: 'Layers',
    description:
      'Clean modular codebases and structured data models designed to evolve smoothly as traffic, teams, and workflows expand.',
  },
  {
    number: '04',
    title: 'Quality Development',
    icon: 'Award',
    description:
      'Disciplined engineering practices covering responsive precision, accessibility, performance, and cross-browser consistency.',
  },
  {
    number: '05',
    title: 'Reliable Support',
    icon: 'LifeBuoy',
    description:
      'Clear communication before, during, and after launch—giving your team a dependable partner for maintenance and iteration.',
  },
  {
    number: '06',
    title: 'Innovation-Driven Approach',
    icon: 'Sparkles',
    description:
      'Practical adoption of AI automation and intelligent workflows that simplify operations and unlock lasting competitive clarity.',
    wide: true,
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Business Websites',
  'E-commerce Platforms',
  'Custom Applications',
  'AI Automation',
];

export const PORTFOLIO_CONCEPTS = [
  {
    id: 'concept-corporate-flagship',
    title: 'Executive Advisory Flagship',
    category: 'Business Websites',
    status: 'Concept Preview',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85',
    alt: 'Minimalist modern corporate architecture office environment representing a business website concept',
    summary:
      'An editorial corporate web architecture designed for consulting and enterprise advisory firms seeking high-trust brand presence.',
    highlights: [
      'Modular service storytelling with clean visual hierarchy',
      'Fast static-first delivery and structured SEO schema',
      'Executive inquiry flow engineered for qualified leads',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'concept-luxury-commerce',
    title: 'Curated Retail Storefront',
    category: 'E-commerce Platforms',
    status: 'Concept Preview',
    image:
      'https://images.unsplash.com/photo-1556740714-a8395b3bf30f?auto=format&fit=crop&w=1400&q=85',
    alt: 'Clean retail and digital commerce interaction representing an e-commerce platform concept',
    summary:
      'A refined direct-to-consumer shopping concept emphasizing editorial product merchandising, crisp filtering, and seamless checkout.',
    highlights: [
      'Category-driven discovery with instant search refinement',
      'Streamlined mobile cart and payment gateway architecture',
      'Backend inventory and order-status management blueprint',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'concept-operations-portal',
    title: 'Unified Operations Console',
    category: 'Custom Applications',
    status: 'Concept Preview',
    image:
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1400&q=85',
    alt: 'Modern sleek laptop workstation representing a custom software application concept',
    summary:
      'A bespoke internal web platform concept uniting client onboarding, task workflows, document tracking, and team dashboards.',
    highlights: [
      'Role-based workspace views for leadership and operations',
      'Structured relational database with audit-friendly records',
      'Exportable summaries and modular API integration points',
    ],
    stack: ['React', 'Python', 'PostgreSQL', 'Firebase'],
  },
  {
    id: 'concept-ai-concierge',
    title: 'Autonomous Lead & Support Engine',
    category: 'AI Automation',
    status: 'Concept Preview',
    image:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1400&q=85',
    alt: 'Technology specialist reviewing modern IT systems representing an AI automation concept',
    summary:
      'An AI-assisted workflow concept combining conversational inquiry intake, automated qualification, and instant CRM routing.',
    highlights: [
      'Natural-language assistant grounded in approved business FAQs',
      'Automated n8n routing to email, CRM, and team notifications',
      'Human handoff triggers for high-value project inquiries',
    ],
    stack: ['n8n', 'AI APIs', 'Python', 'Node.js'],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    icon: 'Search',
    description:
      'We listen closely to understand your goals, audience, operational bottlenecks, and technical context.',
  },
  {
    number: '02',
    title: 'Strategy',
    icon: 'Compass',
    description:
      'We translate objectives into a clear scope, information architecture, technology stack, and delivery roadmap.',
  },
  {
    number: '03',
    title: 'Design',
    icon: 'PenTool',
    description:
      'We craft refined interfaces, typography systems, and responsive layouts aligned with your brand authority.',
  },
  {
    number: '04',
    title: 'Development',
    icon: 'Code2',
    description:
      'We engineer clean, scalable frontend, backend, database, and automation layers with rigorous quality checks.',
  },
  {
    number: '05',
    title: 'Launch & Support',
    icon: 'Rocket',
    description:
      'We deploy carefully, verify performance and SEO readiness, and remain available for ongoing support.',
  },
];

