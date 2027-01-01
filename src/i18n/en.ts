import { guides } from "./en-guides";

const en = {
  meta: {
    title: "AI automation for small businesses · Brandon Lange",
    description:
      "I automate repetitive work for small businesses: order emails, customer questions, stock and invoices. Fixed prices from €750. Start with a free AI audit.",
  },
  nav: {
    services: "Services",
    guides: "Guides",
    about: "About",
    audit: "Free audit",
    book: "Book a call",
    menu: "Menu",
  },
  home: {
    title: "Get your hours back.",
    titleSecond: "Simple AI automation, built for you.",
    // Headline A/B test (PostHog flag "hero-headline"). "control" uses title/titleSecond above.
    headlineVariants: {
      "plain-ai": { title: "AI for your business, without the learning curve.", second: "I find the busywork and make it run itself." },
      "boring-parts": { title: "Stop doing the boring parts.", second: "I'll automate them for you, for a fixed price." },
    } as Record<string, { title: string; second: string }>,
    subtitle:
      "Tell me what eats your week. I'll show you what can run itself, then build it for a fixed price. No jargon, no learning curve.",
    primaryCta: "Get your free AI audit",
    secondaryCta: "Book a free 15-min call",
    trust: [
      "Fixed prices, no surprises",
      "Plain English, no jargon",
      "For businesses and individuals",
    ],
    // The week planner in the hero. Hours are counted from the blocks in week-planner.tsx.
    panel: {
      title: "What would you hand over?",
      tasks: {
        orders: { label: "Copying orders into a spreadsheet", short: "Orders" },
        questions: { label: "Answering the same questions", short: "Questions" },
        invoices: { label: "Chasing unpaid invoices", short: "Invoices" },
        report: { label: "Putting the weekly report together", short: "Report" },
      },
      own: { clients: "Client work", planning: "Planning", suppliers: "Suppliers", team: "Team time" },
      free: "Yours again",
      hourUnit: "h",
      readout: "hours back every week",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      footnote: "An example week, not a real client's",
    },
    problemsTitle: "Sound familiar?",
    problemsSub: "These are the hours I take off your plate.",
    problems: [
      { pain: "Copying the same details between email, spreadsheets and tools", fix: "Data moves itself" },
      { pain: "Answering the same customer questions over and over", fix: "AI drafts the replies" },
      { pain: "Chasing invoices, follow-ups and reminders by hand", fix: "Reminders send themselves" },
      { pain: "Knowing AI could help, but not knowing where to start", fix: "A clear plan in 2 minutes" },
    ],
    howTitle: "From first click to running in about a week",
    steps: [
      {
        when: "Today",
        title: "Tell me what eats your time",
        body: "Take the free 2-minute audit. You get concrete automation ideas instantly.",
      },
      {
        when: "This week",
        title: "We talk for 15 minutes",
        body: "A free call where I show you exactly how I'd build it and what it costs.",
      },
      {
        when: "About a week later",
        title: "I build it, you get your hours back",
        body: "Fixed price, clear timeline, and a simple handover so you're never stuck.",
      },
    ],
    examplesTitle: "What this looks like in practice",
    savedUnit: "hours a week back",
    before: "Before",
    after: "After",
    examplesNote:
      "Example walkthroughs showing the kind of work I do. They are illustrations, not client stories.",
    examples: [
      {
        tag: "Ecommerce",
        title: "Customer questions that answer themselves",
        before:
          "The owner spends an hour a day answering where-is-my-order, returns and sizing questions.",
        after:
          "AI answers the top 20 questions using the shop's own policies and order data. Everything else goes to the owner, with one daily summary.",
        tools: ["Shopify", "Help desk", "Claude"],
        saved: 6,
      },
      {
        tag: "Retail",
        title: "Stock that reorders itself",
        before:
          "Stock counts are reconciled by hand between the till and the web shop, and reorders happen when someone notices.",
        after:
          "Sales and stock sync automatically, low-stock alerts trigger draft supplier orders, and a weekly AI summary shows what's selling.",
        tools: ["POS", "Google Sheets", "Make / n8n"],
        saved: 4,
      },
      {
        tag: "Logistics",
        title: "Orders from email to jobs, automatically",
        before:
          "Orders and delivery notes arrive by email and are retyped into a spreadsheet, then customers call to ask for updates.",
        after:
          "AI reads incoming emails and PDFs, creates the job, and customers get automatic status updates.",
        tools: ["Email", "Claude", "TMS / Sheets"],
        saved: 8,
      },
    ],
    personalTitle: "Not a business? I help individuals too.",
    personalItems: ["Budgets that update themselves", "An inbox that sorts itself", "Bills and renewals tracked", "A smart home that follows your routine"],
    personalBody:
      "Automate your home, your finances, your inbox or your personal admin. From budgets that update themselves to an AI assistant that actually knows your routines.",
    personalCta: "Get ideas for your life",
    finalTitle: "Find out what you could automate, in 2 minutes.",
    finalBody: "Free, instant, and no sales pitch until you ask for one.",
  },
  services: {
    metaTitle: "AI automation services and fixed prices",
    metaDescription:
      "AI automation for small businesses at fixed prices: one workflow from €750, a full AI setup with team training from €1,950. Starts with a free 15-minute call.",
    title: "Simple packages, fixed prices",
    subtitle:
      "Every project starts with a free 15-minute call, so you know exactly what you're getting before you pay anything.",
    from: "from",
    perMonth: "/month",
    packages: [
      {
        name: "Quick Win",
        price: 750,
        monthly: false,
        audience: "For businesses",
        description: "One workflow automated end to end.",
        features: [
          "e.g. inquiry → CRM → follow-up email",
          "Built and tested on your tools",
          "Short video handover",
          "Delivered in 5 working days",
        ],
        highlight: true,
      },
      {
        name: "AI Setup",
        price: 1950,
        monthly: false,
        audience: "For businesses",
        description: "Get your team working with AI properly.",
        features: [
          "Up to three automations",
          "An AI assistant set up for your team",
          "2-hour hands-on training session",
          "Delivered in 2 to 3 weeks",
        ],
        highlight: false,
      },
      {
        name: "Personal Automation Session",
        price: 150,
        monthly: false,
        audience: "For individuals",
        description: "Automate your home, money or inbox.",
        features: [
          "90-minute call, together on screen",
          "One or two automations set up live",
          "You keep everything we build",
          "Follow-up notes by email",
        ],
        highlight: false,
      },
      {
        name: "Keep It Running",
        price: 350,
        monthly: true,
        audience: "Ongoing",
        description: "Peace of mind after launch.",
        features: [
          "Monitoring and fixes",
          "One small new automation or improvement each month",
          "Priority email support",
          "Cancel any time",
        ],
        highlight: false,
      },
    ],
    cta: "Book a free call",
    notSure: "Not sure which fits?",
    notSureCta: "Take the free audit first",
  },
  about: {
    metaTitle: "About Brandon Lange, AI automation freelancer",
    metaDescription:
      "I'm Brandon Lange, a freelancer who helps small businesses in ecommerce, retail and logistics hand their repetitive work to AI, explained in plain English.",
    title: "Hi, I'm Brandon.",
    body: [
      "I help small businesses and busy people get their time back by handing the repetitive work to AI and automation.",
      "Most people know AI could help them, but the tools are confusing and the advice is full of jargon. My job is to cut through that: find the tasks that eat your week, build something that handles them, and explain it in plain English.",
      "I work across industries, with a soft spot for ecommerce, retail and logistics, and I pick up how a business works quickly. Every project has a fixed price, so you know what you're paying before we start.",
    ],
    cta: "Start with the free audit",
  },
  audit: {
    metaTitle: "Free AI audit for your small business",
    metaDescription:
      "Answer three quick questions and get 3 concrete ideas for what your business could automate, with the hours each could save. Free, about 2 minutes, no sign-up.",
    title: "Free AI & Automation Audit",
    subtitle:
      "Answer three quick questions and get concrete ideas for what you could automate, instantly.",
    promise: [
      "3 concrete ideas, tailored to you",
      "Estimated hours saved for each",
      "The tools it would use, in plain English",
      "Takes about 2 minutes, no sign-up",
    ],
    audienceLabel: "Who is this for?",
    audienceBusiness: "My business",
    audiencePersonal: "Me personally",
    aboutLabelBusiness: "What does your business do?",
    aboutPlaceholderBusiness: "e.g. We run an online shop selling handmade candles, team of 3",
    aboutLabelPersonal: "Tell me a little about your situation",
    aboutPlaceholderPersonal: "e.g. Freelance designer, two kids, always behind on admin",
    taskLabel: "What task eats the most of your time?",
    taskPlaceholder:
      "e.g. Answering the same customer emails, copying orders into a spreadsheet, tracking our household budget…",
    hoursUnit: "hours",
    perWeek: "h a week",
    hoursLabel: "Roughly how many hours a week does it take?",
    submit: "Show me what I can automate",
    loading: "Looking at your situation…",
    error: "Something went wrong. Please try again in a moment.",
    resultTitle: "Here's what you could automate",
    hoursSaved: "Est. time saved",
    tools: "Tools",
    lockedTitle: "Get the full plan",
    lockedBody:
      "Enter your email and I'll unlock the step-by-step details for every idea and send you a copy.",
    nameLabel: "First name",
    emailLabel: "Email",
    unlock: "Unlock the full plan",
    unlocking: "Sending…",
    privacy: "No spam. I'll only email you about your plan.",
    bookTitle: "Want this built for you?",
    bookBody:
      "Book a free 15-minute call. I'll show you exactly how I'd build it and what it would cost.",
    bookCta: "Book a free call",
    startOver: "Try another task",
  },
  guides: {
    metaTitle: "AI automation guides for small businesses",
    metaDescription:
      "Plain-English guides to automating order emails, customer questions, stock and invoices in a small business, what it costs, and where to start with AI.",
    title: "Guides to automating your small business",
    subtitle: "How common automations work, what they cost and what can go wrong, in plain English.",
    read: "Read the guide",
    back: "← All guides",
    ctaTitle: "See what you could automate",
    ctaBody: "Answer three quick questions and get concrete ideas for your business. It's free and takes about 2 minutes.",
    cta: "Get your free AI audit",
    pricesCta: "See fixed prices",
    relatedTitle: "Read next",
    items: guides,
  },
  footer: {
    tagline: "Simple AI automation, built for you.",
    rights: "All rights reserved.",
  },
};

export type Dictionary = typeof en;
export default en;
