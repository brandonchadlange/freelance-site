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
    title: "I set up AI and automation for small businesses.",
    titleSecond:
      "Does someone on your team retype orders, answer the same questions or chase late invoices? I can build something that does most of that work. You know the price before I start.",
    // Headline A/B test (PostHog flag "hero-headline"). "control" uses title/titleSecond above.
    // No variants are running. Add one here and in PostHog once there is enough traffic to compare them.
    headlineVariants: {} as Record<string, { title: string; second: string }>,
    primaryCta: "Get three ideas for your business",
    ctaNote: "Free, and takes about 2 minutes. You see the first idea in full without giving your email.",
    secondaryCta: "Or book a free 15-minute call",
    example: {
      emailLabel: "An order email comes in",
      email: "Hi, can we get 20 of the oak shelves by Friday? Same address as last time. Thanks, Mia",
      attachment: "1 PDF attached",
      rowLabel: "AI adds it to your sheet",
      row: [["Customer", "Mia"], ["Item", "Oak shelf"], ["Quantity", "20"], ["Needed by", "Friday"]],
      flag: "If a detail is unclear, a person gets the email to check.",
      note: "A made-up example of a job I can build",
    },
    jobsTitle: "Jobs I can take off your hands",
    jobs: [
      {
        title: "Order emails",
        body: "AI reads each email and any PDF with it. The order goes into your spreadsheet or job system.",
        guide: "order-emails-to-spreadsheet",
      },
      {
        title: "Repeat customer questions",
        body: "AI writes a reply from your own policies and order data. You check it and press send.",
        guide: "ai-customer-questions-online-shop",
      },
      {
        title: "Stock in two places",
        body: "A sale in the shop updates the web shop, and the other way round. You get a warning when stock runs low.",
        guide: "sync-shop-and-till-stock",
      },
      {
        title: "Late invoices",
        body: "Polite reminders go out on a schedule. They stop when the customer pays or replies.",
        guide: "automate-invoice-reminders",
      },
    ],
    jobsLink: "How it works",
    pricesTitle: "What it costs",
    pricesSub: "You agree the price before any work starts.",
    prices: [
      { what: "One job, set up from start to finish", detail: "Ready in 5 working days", price: 750, monthly: false },
      { what: "Up to three jobs, plus an AI assistant and training for your team", detail: "Ready in 2 to 3 weeks", price: 1950, monthly: false },
      { what: "I keep it running and make one small improvement a month", detail: "Optional. Cancel any time", price: 350, monthly: true },
    ],
    pricesLink: "See what's included",
    howTitle: "How it works",
    steps: [
      { title: "Tell me about the job", body: "Take the free audit or book a call." },
      { title: "We talk for 15 minutes", body: "I show you how I'd build it and what it would cost." },
      { title: "I build and test it", body: "It works with the tools you already use. You get a short video that shows you how to run it." },
    ],
    questionsTitle: "Good questions to ask me",
    questions: [
      { q: "Who will I deal with?", a: "Me, Brandon. I take the call, build the work and hand it over. I have a soft spot for online shops, retail and logistics." },
      { q: "What if the AI gets it wrong?", a: "Unclear cases go to a person. You can also check replies before they go out." },
      { q: "Will I pay for other tools?", a: "Usually, yes. Most automation tools and AI services charge by use. Ask me for an estimate before you decide." },
      { q: "Do you help individuals?", a: "Yes. From €150, we spend 90 minutes on a call and set up one or two automations together." },
    ],
    finalTitle: "Which job would you hand over first?",
    finalLabel: "Tell me in a sentence or two",
    finalPlaceholder: "e.g. Every morning I copy orders from my email into a spreadsheet",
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
    perWeek: "hours a week",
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
    tagline: "AI and automation for small businesses.",
    rights: "All rights reserved.",
  },
};

export type Dictionary = typeof en;
export default en;
