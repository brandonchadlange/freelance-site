/** One article under /guides. The slug is its public address, so don't change it after publishing. */
export type Guide = {
  slug: string;
  /** Browser tab and Google result title, without the site name. Aim for under 50 characters. */
  metaTitle: string;
  description: string;
  /** ISO date of the last real content change. Used in the sitemap. */
  updated: string;
  title: string;
  intro: string;
  sections: { heading: string; body?: string[]; list?: string[]; after?: string }[];
  related: string[];
};

export const guides: Guide[] = [
  {
    slug: "order-emails-to-spreadsheet",
    metaTitle: "Turn order emails into spreadsheet rows",
    description:
      "How to get orders out of emails and PDFs and into a spreadsheet or job system automatically, what can go wrong, and when simple rules beat AI.",
    updated: "2027-01-01",
    title: "How to turn order emails into spreadsheet rows automatically",
    intro:
      "If someone on your team reads order emails and retypes them into a spreadsheet, that job can usually run itself. Here is how it works, and what to sort out first.",
    sections: [
      {
        heading: "How it works",
        body: ["The setup is a short chain of steps that runs every time an order arrives:"],
        list: [
          "An email lands in your orders inbox, or in a folder or label you choose.",
          "AI reads the message and any PDF attached, and picks out the customer, items, quantities, delivery date and reference.",
          "Simple checks run. Is the product code real? Is a quantity missing? Have we seen this order number before?",
          "Clean orders become a new row in your sheet, or a new job in your system.",
          "Anything unclear goes to a person, with the original email attached.",
        ],
        after: "You can also send the customer a confirmation at the end, once you trust the results.",
      },
      {
        heading: "When you need AI, and when you don't",
        body: [
          "If every order comes from the same web form in the same layout, you don't need AI. A basic rule that copies each field is cheaper and more predictable.",
          "AI earns its place when customers write in their own words, when every company sends a different PDF, or when one email holds several orders. Rules break on that kind of variety, and AI copes with it much better.",
        ],
      },
      {
        heading: "What can go wrong",
        list: [
          "Misread details. AI can confuse a quantity with a pack size. Check product codes and totals against your own list, and don't rely on the AI to notice its own mistakes.",
          "Duplicates. People forward and resend orders. Match on the order number before adding a row.",
          "Changes to an order. \"Make that 20 instead of 12\" is not a new order. Send these to a person at first.",
          "Silent failures. If the connection to your inbox drops, someone should get an alert the same day.",
        ],
      },
      {
        heading: "How to start",
        body: [
          "Collect 20 to 30 real order emails, including the awkward ones. Write down what the correct row should be for each. That is your test set, and it shows how well the automation does before it touches live orders.",
          "Then run it next to your normal process for a week or two. When the rows match what your team would have typed, let it take over and keep a person on the exceptions.",
        ],
      },
    ],
    related: ["sync-shop-and-till-stock", "automate-invoice-reminders"],
  },
  {
    slug: "ai-customer-questions-online-shop",
    metaTitle: "Answer customer questions with AI",
    description:
      "How a small online shop can use AI to answer repeat questions about orders, returns and sizing, without handing customers a frustrating chatbot.",
    updated: "2027-01-01",
    title: "How to answer repeat customer questions with AI in your online shop",
    intro:
      "Where is my order? Can I return this? Which size should I take? Most shops answer the same few questions all day. AI can draft or send those answers, as long as it works from your real policies and order data.",
    sections: [
      {
        heading: "Start with your most common questions",
        body: [
          "Look through your last 100 customer messages and sort them by topic. In many shops, a handful of topics covers most of the pile. Those are the ones to automate. Leave the rest to people.",
        ],
        list: [
          "Order status: needs a live lookup in your shop system.",
          "Returns and refunds: needs your written policy.",
          "Sizing and product details: needs accurate product pages.",
          "Opening hours, delivery areas and costs: needs one up-to-date page.",
        ],
      },
      {
        heading: "Drafts first, automatic replies later",
        body: [
          "The safest way in is to let AI write a draft while you press send. You save the typing, you see every mistake, and customers notice nothing new.",
          "After a few weeks you'll know which topics come out right every time. Switch those to automatic replies and keep drafts for everything else.",
        ],
      },
      {
        heading: "Keeping the answers correct",
        list: [
          "Give the AI your policies and product data, and tell it to answer only from those.",
          "If it can't find the answer, it should pass the message on and not guess.",
          "Never let it promise a refund, a discount or a delivery date by itself.",
          "Send complaints and upset customers straight to a person.",
          "Tell people when a reply is automatic, and make it easy to reach you.",
        ],
      },
      {
        heading: "What you need in place",
        body: [
          "You need a shop system and an inbox or help desk that other tools can connect to. Shopify and most well-known help desks allow this. You also need your return and delivery rules in writing. If they only live in your head, writing them down is the first step, and it's useful even if you never automate anything.",
          "Customer messages contain personal data. Before you connect a tool, check where it stores that data and whether the provider offers a data processing agreement.",
        ],
      },
    ],
    related: ["sync-shop-and-till-stock", "where-to-start-with-ai"],
  },
  {
    slug: "sync-shop-and-till-stock",
    metaTitle: "Sync stock between till and web shop",
    description:
      "Three ways to keep stock in step between your shop till and your online store, how to avoid overselling, and how to add low-stock alerts.",
    updated: "2027-01-01",
    title: "How to keep stock in sync between your till and your web shop",
    intro:
      "You sell the last one in the shop, and an hour later someone buys it online. If you fix that by counting and retyping, here are three ways to stop, from simplest to most flexible.",
    sections: [
      {
        heading: "Option 1: use one system for both",
        body: [
          "Some platforms run the till and the web shop from a single stock count. Shopify with Shopify POS is one example. If you're about to replace your till anyway, look here first, because there is nothing to sync.",
          "The catch is switching. Moving products, staff habits and hardware takes time, and your current till may do things the new one can't.",
        ],
      },
      {
        heading: "Option 2: use a ready-made connector",
        body: [
          "Many till systems offer an add-on that links to the big shop platforms. Check your till provider's app list before you pay anyone to build something. Ask how often it updates, whether it works in both directions, and how it treats sizes and colours.",
        ],
      },
      {
        heading: "Option 3: build a small custom sync",
        body: [
          "When no connector fits, a workflow tool such as Make or n8n can move the numbers, provided both systems let other software read and change their stock. It can also do what connectors often can't:",
        ],
        list: [
          "Hold back a few units online as a safety buffer.",
          "Warn you when an item drops below a level you set.",
          "Prepare a draft order to your supplier for you to approve.",
          "Send a short weekly summary of what sold and what didn't.",
        ],
      },
      {
        heading: "Get these right first",
        list: [
          "Product codes. The same item needs the same code in both systems. This is often the biggest part of the work.",
          "One source of truth. Decide which system wins when the numbers disagree.",
          "A clean starting count. Syncing wrong numbers only spreads them faster.",
          "Returns. Decide when a returned item counts as sellable again.",
        ],
        after:
          "You don't need AI for the sync itself. Stock is plain arithmetic, and plain rules are more reliable. AI helps around the edges, for example by writing the weekly summary or reading supplier emails.",
      },
    ],
    related: ["order-emails-to-spreadsheet", "ai-customer-questions-online-shop"],
  },
  {
    slug: "automate-invoice-reminders",
    metaTitle: "Automate invoice reminders",
    description:
      "How to send polite payment reminders automatically, a simple schedule to copy, and the checks that stop you chasing someone who has already paid.",
    updated: "2027-01-01",
    title: "How to automate invoice reminders without annoying your customers",
    intro:
      "Chasing late invoices is easy to put off and awkward to do. A few automatic emails can handle most of it, and you only step in when a conversation is needed.",
    sections: [
      {
        heading: "Check your accounting software first",
        body: [
          "Many invoicing and accounting tools can already send reminders. Look for a setting called payment reminders or dunning. If yours has it and the emails look fine, switch it on and you're done.",
          "A custom setup makes sense when your invoices live in a spreadsheet, when different customers need different treatment, or when reminders should come from your own mailbox so that replies reach you.",
        ],
      },
      {
        heading: "A simple schedule to copy",
        list: [
          "Three days before the due date: a friendly heads-up with the invoice attached.",
          "Three days after: a short note that assumes it slipped through.",
          "Ten days after: a clear request with the amount, the date and how to pay.",
          "Twenty days after: no email. You get a task to call them.",
        ],
        after:
          "Treat this as a starting point and adjust it to your customers. If you plan to charge late fees or send formal notices, check the rules in your country first.",
      },
      {
        heading: "The checks that matter",
        list: [
          "Has it been paid? Check right before each email goes out. Chasing someone who has paid is the quickest way to lose goodwill.",
          "Is there a dispute? Give yourself a simple way to pause reminders for one invoice or one customer.",
          "Did they reply? Any answer should stop the sequence until you've read it.",
          "Are there several open invoices? Send one email that lists them all.",
        ],
      },
      {
        heading: "Where AI helps",
        body: [
          "The schedule needs no AI. It is useful for the replies. AI can sort them into \"will pay Friday\", \"never got the invoice\" and \"something is wrong\", then draft an answer for each. It can also adjust the tone for a customer of ten years compared with a new one. You approve the text before it goes out.",
        ],
      },
    ],
    related: ["order-emails-to-spreadsheet", "ai-automation-cost-small-business"],
  },
  {
    slug: "ai-automation-cost-small-business",
    metaTitle: "What AI automation costs a small business",
    description:
      "What a small business pays for AI automation: my fixed prices, the running costs people forget, and a quick sum to see if a project pays off.",
    updated: "2027-01-01",
    title: "What does AI automation cost a small business?",
    intro:
      "There are three costs: building it, running it, and looking after it. Here is what I charge, what else to budget for, and how to tell whether a project is worth it.",
    sections: [
      {
        heading: "What I charge to build it",
        body: ["I work with fixed prices, agreed before we start:"],
        list: [
          "Quick Win, from €750: one workflow automated end to end, delivered in 5 working days.",
          "AI Setup, from €1,950: up to three automations, an AI assistant for your team and a 2-hour training session, delivered in 2 to 3 weeks.",
          "Keep It Running, from €350 a month: monitoring, fixes and one small improvement each month. It's optional, and you can cancel any time.",
        ],
        after:
          "Other freelancers and agencies may charge by the hour or by the project. Whoever you ask, get the scope in writing, including what happens when something breaks.",
      },
      {
        heading: "What moves the price up",
        list: [
          "More systems to connect, especially older ones that don't open up to other tools.",
          "Messy data that needs cleaning first.",
          "Many exceptions, where the answer depends on who is asking.",
          "Steps where a mistake is expensive and needs extra checks.",
        ],
      },
      {
        heading: "The running costs people forget",
        body: [
          "Workflow tools usually charge a monthly fee that grows with how much you run through them. AI services usually charge by the amount of text they read and write. Ask for an estimate based on your own volume before you agree to anything.",
          "Plan for some upkeep too. Apps change, passwords expire and your own process moves on. Someone needs to notice when that happens, whether it's you, your team or the person who built it.",
        ],
      },
      {
        heading: "Is it worth it? A quick sum",
        body: [
          "Take the hours a task costs you each week and multiply by what an hour of that person's time costs. Say a task takes 3 hours a week at €30 an hour. That's €90 a week. A €750 project that removes all of it pays for itself in a little over 8 weeks, before running costs.",
          "Be honest about the saving. Most automations still leave some checking to do, so count on getting back part of the time and not all of it. If the sum only works with perfect numbers, pick a different task.",
        ],
      },
      {
        heading: "When to spend nothing",
        body: [
          "If a task takes ten minutes a week, leave it alone. If your current software already has the feature, switch it on. And if the process changes every month, let it settle before you automate it.",
        ],
      },
    ],
    related: ["where-to-start-with-ai", "automate-invoice-reminders"],
  },
  {
    slug: "where-to-start-with-ai",
    metaTitle: "Where to start with AI in your small business",
    description:
      "A plain-English way to choose your first AI project: list your repeat tasks, score them, test one small thing, and avoid the usual mistakes.",
    updated: "2027-01-01",
    title: "Where to start with AI in your small business",
    intro:
      "You don't need an AI strategy. You need one annoying task that happens every week. Here is how to find it and try it out at low risk.",
    sections: [
      {
        heading: "Step 1: write down what repeats",
        body: [
          "For one week, note every task you or your team do more than twice. Keep it rough: what it was, how long it took and which tools you used. Typical finds are copying details between systems, answering the same questions, chasing payments and writing similar documents.",
        ],
      },
      {
        heading: "Step 2: pick one good candidate",
        body: ["A good first task answers yes to most of these:"],
        list: [
          "It happens at least once a week.",
          "You could explain it to a new colleague in ten minutes.",
          "The information it needs is already digital.",
          "A mistake would be easy to spot and cheap to fix.",
          "Nobody would miss doing it.",
        ],
        after: "Leave payroll, legal decisions and anything safety-related for much later, if ever.",
      },
      {
        heading: "Step 3: choose the simplest tool that works",
        body: ["Try these in order and stop at the first one that solves the problem:"],
        list: [
          "A setting in software you already pay for.",
          "An AI assistant such as Claude or ChatGPT, used by hand with a good saved prompt.",
          "A workflow that connects your tools, with AI only on the steps that need judgment.",
        ],
      },
      {
        heading: "Step 4: run a small test",
        body: [
          "Use real examples from the past month and compare the result with what you actually did. Keep a person checking the output until you trust it. Two weeks is usually enough to see whether it's worth building properly.",
        ],
      },
      {
        heading: "Mistakes to avoid",
        list: [
          "Buying a tool first and looking for a use afterwards.",
          "Automating a process nobody has agreed on.",
          "Pasting customer data into a tool before checking how it's stored and used.",
          "Starting with five projects when one would teach you more.",
        ],
      },
    ],
    related: ["ai-automation-cost-small-business", "order-emails-to-spreadsheet"],
  },
];
