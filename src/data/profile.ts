/**
 * Single source of truth for the homepage content.
 * Components only render what is here — edit this file to update the site.
 */

export type IconName = "github" | "linkedin" | "mail" | "file" | "x" | "globe";

export interface Link {
  label: string;
  href: string;
  icon: IconName;
}

export interface Experience {
  company: string;
  companyUrl?: string;
  role: string;
  location?: string;
  start: string;
  end?: string; // omit for "Present"
  summary?: string;
  highlights: string[];
  /** Résumé PDF only: replaces `highlights` when the page limit bites. */
  resumeHighlights?: string[];
  stack: string[];
  /** Names of `projects` built in this job; those with a `page` are linked as case studies. */
  projects?: string[];
}

export interface Project {
  name: string;
  /**
   * Image under public/ (e.g. "/projects/foo.webp"), or one of the inline icons.
   * `fill`: the image is a full-bleed square icon, shown edge to edge with no padding.
   */
  logo: { src: string; width: number; height: number; fill?: boolean } | { icon: IconName };
  tagline?: string;
  /** Short text for the homepage card; the case study page has the details. */
  description: string;
  /** Résumé PDF only: one short line before the links ("" for links only); the case study page has the details. */
  resumeLine?: string;
  stack: string[];
  links: { label: string; href: string }[];
  /**
   * Path of the project's own page on this site, linked from its card. End it with a slash
   * ("/projects/foo/"): that is the URL the static build serves, so links skip a redirect.
   */
  page?: string;
  /** Text of the card's link to `page`; defaults to "Read the full case study". */
  pageLabel?: string;
  /** App screenshots under public/, shown as a scrollable strip on the card. */
  screenshots?: { src: string; alt: string; width: number; height: number }[];
  /** Index of the screenshot the project's card shows (default 0). */
  cover?: number;
  /** Leave the card out of the homepage; /projects/ always lists every project. */
  hideOnHomepage?: boolean;
}

export type StackIconName =
  | "typescript"
  | "effect"
  | "alchemy"
  | "cloudflare"
  | "bun"
  | "react"
  | "vite"
  | "expo"
  | "claude-code";

export interface StackItem {
  name: string;
  url: string;
  icon: StackIconName;
  why: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Education {
  degree: string;
  school: string;
  start: string;
  end: string;
}

/** Résumé-only overrides. Anything left out falls back to the site's content. */
export interface ResumeOverrides {
  /** Summary paragraph; defaults to `tagline`. */
  summary?: string;
  /**
   * Projects to include, one line each, in order; defaults to all projects. A name on its own, or
   * several projects sharing a line under a title of their own, with all their links.
   */
  projects?: (string | { title: string; tagline: string; projects: string[] })[];
  /** Skill groups, each meant to fit on one line; defaults to the preferred stack plus `otherSkills`. */
  skills?: SkillGroup[];
}

export interface SpokenLanguage {
  language: string;
  level: string;
}

/** Where the build writes the résumé PDF generated from the /resume page. */
export const RESUME_PATH = "/matheus-puel-resume.pdf";

export const profile = {
  name: "Matheus Puel",
  fullName: "Matheus Michalski Puel",
  role: "TypeScript Full Stack Software Engineer",
  shortRole: "Full Stack Software Engineer",
  tagline:
    "I build type-safe, full stack products with TypeScript, Effect and React Native — from offline-first mobile apps to observable, production-grade backends.",
  location: "Santa Catarina, Brazil",
  // Seniority and hiring logistics, shown up front in the hero.
  facts: [
    "7+ years in production",
    "Santa Catarina, Brazil (UTC−3)",
    "Overlaps US East hours",
    "Remote, as contractor or employee",
  ],
  // Hiring terms in one line, for the résumé header.
  workTerms: "Remote · UTC−3 · Contractor or employee",
  availability: "Open to new opportunities",
  email: "matheuspuel@gmail.com",
  // Generated from this file on every build (see src/integrations/resume-pdf.ts).
  resumeUrl: RESUME_PATH as string | undefined,
  resume: {
    // Leads with the Effect contributions: they're the least common credential here.
    summary:
      "I build type-safe, full stack products with TypeScript, Effect and React Native, from offline-first mobile apps to observable backends. Contributor to Effect itself, with 11 merged pull requests (Schema, HttpApi, AI, MCP server and more). I take high ownership: I developed three work apps alone.",
    // The work projects are already in the Experience bullets; the site's case studies hold the detail.
    projects: [
      "Teams Generator",
      {
        title: "Open source",
        tagline: "Libraries & contributions",
        projects: ["TypeScript libraries", "Effect contributions"],
      },
    ],
    // The site's preferred stack spread over these groups, keeping only the most relevant items.
    skills: [
      {
        name: "Backend & data",
        items: ["TypeScript", "Effect", "Node.js", "Bun", "Rust", "PostgreSQL", "Prisma", "Drizzle ORM", "SQL"],
      },
      {
        name: "Frontend & mobile",
        items: ["React", "React Native", "Expo", "Vite", "Tailwind CSS", "Next.js", "TanStack Query"],
      },
      {
        name: "Testing & ops",
        items: ["Vitest", "Playwright", "Testing Library", "OpenTelemetry", "Docker", "Cloudflare", "Alchemy"],
      },
      {
        name: "AI",
        items: ["Claude Code", "MCP", "Effect AI", "OpenAI"],
      },
    ],
  } satisfies ResumeOverrides as ResumeOverrides,

  about: [
    "I'm a full stack software engineer who has been shipping production TypeScript since 2020 — React Native apps used every day in warehouses, sales teams and public transport fleets, and large backends built with Effect, Postgres and Rust microservices.",
    "I care about correctness and maintainability. I lean on functional programming, strong types and Domain-Driven Design to keep complex systems understandable, and I contribute to the Effect ecosystem. I develop with Claude Code, and I review all the code myself. I like working close to domain experts and releasing small, frequent increments.",
    "I take high ownership of what I build. I developed three of my work apps alone, one of them for three years, and at IKNOW 360 I work straight from the product owner's requests and usually have them running the same day or the next.",
    "Outside work I build my own products: Teams Generator, a React Native app written with Effect, has 50K+ downloads on Google Play and the App Store.",
  ],

  links: [
    { label: "GitHub", href: "https://github.com/matheuspuel", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/matheuspuel", icon: "linkedin" },
  ] satisfies Link[] as Link[],

  experience: [
    {
      company: "IKNOW 360",
      role: "Full Stack Software Engineer",
      start: "Feb 2024",
      highlights: [
        "Building Global SIM, a marketplace of virtual phone numbers for SMS verification: buyers rent numbers by service and country, sellers earn from their SIM cards, and both pay or withdraw through PIX (Brazil's instant payments) and USDT. At its peak it completed about 5,000 activations a day from 3,000 numbers online at once. Migrated its React + Tailwind dashboard from Next.js to React + Vite.",
        "Designed the Effect-TS backend with Prisma and PostgreSQL around one typed API contract shared with the front end, alongside Rust workers over NATS — traced end to end with OpenTelemetry, from the browser down to each SQL query, and shipped as Docker images.",
        "Made SIM card allocation safe under concurrent requests with a single SQL query and a partial unique index, and recorded every balance change in a typed ledger, so commissions and refunds always add up.",
        "Built AI analysis of refund requests, and an OAuth-secured MCP server that lets customers buy numbers and admins run operations straight from AI chats.",
        "Worked straight from the product owner's requests and usually had them running the same day or the next, even before I started developing with AI. The product owner said he was very satisfied with that speed, which let the business move fast and react quickly to changes, metrics and feedback.",
        "Built the app and admin dashboard of Automa Monitriip, which reports interstate bus trips to ANTT, Brazil's transport regulator: drivers board passengers by scanning electronic tickets, with or without signal, while a persistent queue syncs every action in order. The dashboard shares logic and UI through React Native Web.",
        "Covered critical paths, including the offline sync mechanism, with Vitest and Testing Library unit tests. Also wrote Playwright end-to-end tests.",
      ],
      resumeHighlights: [
        "Building Global SIM, a marketplace of numbers for SMS verification: 5K activations a day at peak.",
        "Designed its Effect-TS backend around one typed API contract shared with the React app.",
        "Added Rust workers over NATS, and OpenTelemetry traces from the browser to each SQL query.",
        "Made SIM allocation safe under concurrency with one SQL query and a partial unique index.",
        "Kept every balance change in a typed ledger, so commissions and refunds always add up.",
        "Launched AI refund analysis and an OAuth-secured MCP server for buying numbers in AI chats.",
        "Developed Automa Monitriip, reporting bus trips to ANTT, with offline scans synced in order.",
        "Unit-tested critical paths, offline sync included, with Vitest; added Playwright E2E tests.",
      ],
      projects: ["Global SIM", "Automa Monitriip"],
      stack: ["TypeScript", "Effect", "Rust", "React", "Vite", "Next.js", "React Native", "Expo", "Prisma", "PostgreSQL", "NATS", "OpenTelemetry", "Docker", "Testing Library"],
    },
    {
      company: "SCL Engenharia de Software",
      role: "Full Stack Software Engineer",
      start: "Jan 2020",
      end: "Jan 2024",
      highlights: [
        "Built Toth WMS alone (520 of 526 commits), a warehouse app for Android handheld scanners from receiving to truck loading: workers claim warehouse streets on the server so many devices pick one shipment without overlap, and supervisors approve exceptions in the aisle.",
        "Built Broker Partner nearly single-handedly (831 of 871 commits), a real estate app for an agency's partner realtors on Android and iOS: listings, a sales funnel and e-signed sales authorizations, with a Node.js + Effect backend that shares one typed definition of every route with the app.",
        "Migrated Broker Partner's legacy MySQL data, photos included, to a redesigned PostgreSQL schema with a migration program written in Effect.",
        "Sole developer of Toth Rep, the offline-first field sales app of Maroma Sorvetes, for three years: moved it from JavaScript on React Native 0.59 to TypeScript on Expo, and replaced per-table sync code with a declarative engine for 32 entities.",
        "Built Toth ERP Mobile alone, the Toth ERP's barcode app for the factory floor, whose scans are saved on the device and resent when the network drops.",
        "Shipped small releases about twice a day, mostly as over-the-air updates, in close loop with a domain expert.",
      ],
      resumeHighlights: [
        "Owned Toth WMS (520 of 526 commits), a handheld scanner app from receiving to loading.",
        "Built Broker Partner (831 of 871 commits), a real estate app for iOS and Android, on Effect.",
        "Migrated its legacy MySQL data to a redesigned PostgreSQL schema with an Effect program.",
        "Ran Toth Rep alone for three years: ported it to TypeScript, wrote a 32-entity sync engine.",
        "Created Toth ERP Mobile alone, a factory barcode app whose scans survive network drops.",
        "Shipped small releases about twice a day, mostly over the air, with a domain expert.",
      ],
      projects: ["Toth WMS", "Broker Partner", "Toth Rep", "Toth ERP Mobile"],
      stack: ["TypeScript", "React Native", "Expo", "Effect", "Redux Toolkit", "fp-ts", "Node.js", "Express", "PostgreSQL", "MySQL", "SQLite", "Drizzle ORM", "Domain-Driven Design"],
    },
  ] satisfies Experience[] as Experience[],

  projects: [
    {
      name: "Global SIM",
      logo: { src: "/projects/global-sim.webp", width: 160, height: 160 },
      tagline: "IKNOW 360",
      description:
        "Marketplace of virtual phone numbers for receiving SMS verification codes, for privacy, QA testing or signing up without a local number: buyers rent numbers, sellers earn from their SIM cards. Effect-TS and Rust backend, AI-assisted refunds and an MCP server for buying numbers from AI chats.",
      stack: ["React", "Vite", "Effect", "Prisma", "PostgreSQL", "Rust", "NATS", "OpenTelemetry", "MCP"],
      links: [{ label: "globalsim.xyz", href: "https://globalsim.xyz" }],
      page: "/projects/global-sim/",
      cover: 3,
      screenshots: [
        { src: "/projects/global-sim/landing-light.webp", alt: "Landing page in light mode", width: 1008, height: 596 },
        { src: "/projects/global-sim/landing-dark.webp", alt: "Landing page in dark mode", width: 1008, height: 596 },
        { src: "/projects/global-sim/sign-up.webp", alt: "Sign-up form", width: 1600, height: 1000 },
        { src: "/projects/global-sim/dashboard-light.webp", alt: "Customer dashboard in light mode", width: 1600, height: 1000 },
        { src: "/projects/global-sim/dashboard-dark.webp", alt: "Customer dashboard in dark mode", width: 1600, height: 1000 },
        { src: "/projects/global-sim/ai-chat.webp", alt: "AI chat in the customer dashboard, still under development", width: 1600, height: 1000 },
        { src: "/projects/global-sim/request-number.webp", alt: "Requesting a new virtual number, with pending activations", width: 1600, height: 1000 },
        { src: "/projects/global-sim/activations.webp", alt: "Activation history with daily digest and filters", width: 1600, height: 1000 },
        { src: "/projects/global-sim/device.webp", alt: "Seller device view with SIM card ports, sales and status", width: 1600, height: 1000 },
        { src: "/projects/global-sim/recharge.webp", alt: "Balance recharge via PIX or USDT", width: 1600, height: 1000 },
        { src: "/projects/global-sim/withdraw.webp", alt: "Withdrawal to a bank account via PIX", width: 1600, height: 1000 },
        { src: "/projects/global-sim/transactions.webp", alt: "Transaction history", width: 1600, height: 1000 },
        { src: "/projects/global-sim/operators.webp", alt: "Operator management", width: 1600, height: 1000 },
        { src: "/projects/global-sim/refund-requests.webp", alt: "Admin refund requests with analysis", width: 1600, height: 1000 },
        { src: "/projects/global-sim/services.webp", alt: "Admin service configuration with prices and regular expressions", width: 1600, height: 1000 },
      ],
    },
    {
      name: "Automa Monitriip",
      logo: { src: "/projects/automa-monitriip.webp", width: 160, height: 160, fill: true },
      tagline: "IKNOW 360",
      description:
        "Offline-first Android app for interstate bus drivers in Brazil: they board passengers by scanning tickets and track the trip with or without signal, and every trip is reported to the national transport regulator.",
      stack: ["React Native", "Expo", "Effect", "React Native Web", "Rust", "NATS", "OpenTelemetry", "Vitest"],
      links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=monitriip.automa.pro" }],
      page: "/projects/automa-monitriip/",
      cover: 2,
      screenshots: [
        { src: "/projects/automa-monitriip/login.webp", alt: "Driver login", width: 600, height: 1300 },
        { src: "/projects/automa-monitriip/trip-search.webp", alt: "Trip search by vehicle and line, with sync progress to the server", width: 600, height: 1300 },
        { src: "/projects/automa-monitriip/boarding.webp", alt: "Boarding screen with ticket scanning and boarded passenger lists", width: 600, height: 1300 },
        { src: "/projects/automa-monitriip/scan.webp", alt: "Scanning a ticket barcode with the camera", width: 600, height: 1300 },
        { src: "/projects/automa-monitriip/en-route.webp", alt: "Trip in progress with live location and speed", width: 600, height: 1300 },
        { src: "/projects/automa-monitriip/events.webp", alt: "Trip events the driver can report, such as stops and incidents", width: 600, height: 1300 },
        { src: "/projects/automa-monitriip/end-trip.webp", alt: "Ending a trip with a rating and notes", width: 600, height: 1300 },
        { src: "/projects/automa-monitriip/admin-trips.webp", alt: "Admin dashboard listing trips with their status", width: 1112, height: 1250 },
        { src: "/projects/automa-monitriip/admin-trip.webp", alt: "Admin trip details with boarding points and GPS track on a map", width: 1112, height: 1250 },
      ],
    },
    {
      name: "Broker Partner",
      logo: { src: "/projects/broker-partner.webp", width: 160, height: 160 },
      tagline: "SCL Engenharia de Software",
      description:
        "Real estate app for an agency's partner realtors on Android and iOS: shared listings, a sales funnel and sales authorizations signed online, backed by a Node.js + Effect API.",
      stack: ["React Native", "Expo", "Effect", "Node.js", "PostgreSQL", "Drizzle ORM", "Typesense"],
      links: [],
      page: "/projects/broker-partner/",
      cover: 4,
      screenshots: [
        { src: "/projects/broker-partner/login.webp", alt: "Sign-in with a phone number", width: 600, height: 1298 },
        { src: "/projects/broker-partner/verification.webp", alt: "Entering the verification code received by SMS", width: 600, height: 1298 },
        { src: "/projects/broker-partner/dashboard.webp", alt: "Dashboard with the sales funnel by stage, latest sales and listings by city", width: 600, height: 1298 },
        { src: "/projects/broker-partner/opportunities.webp", alt: "Opportunities in one funnel stage, with client contact and rating", width: 600, height: 1298 },
        { src: "/projects/broker-partner/real-estates.webp", alt: "Property listings with photos, details, prices and the listing realtor", width: 600, height: 1298 },
        { src: "/projects/broker-partner/real-estate.webp", alt: "Property details with photo gallery and private notes", width: 600, height: 1298 },
        { src: "/projects/broker-partner/edit-real-estate.webp", alt: "Property editor with rooms, areas and distance to the sea", width: 600, height: 1298 },
        { src: "/projects/broker-partner/profile.webp", alt: "Realtor profile with a shareable public page", width: 600, height: 1298 },
      ],
    },
    {
      name: "Teams Generator",
      logo: { src: "/projects/teams-generator.webp", width: 160, height: 160 },
      tagline: "50K+ downloads",
      description:
        "My own app, built and released solo since 2022, with 50K+ downloads on Google Play and the App Store. It splits players into teams balanced by position and skill rating, for any sport. Local-first React Native + Expo app written with Effect.",
      resumeLine: "My own React Native + Effect app.",
      stack: ["React Native", "Expo", "TypeScript", "Effect", "fast-check"],
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=dev.matheuspuel.sorteiotimes" },
        { label: "App Store", href: "https://apps.apple.com/us/app/teams-generator/id6476064177" },
      ],
      page: "/projects/teams-generator/",
      cover: 2,
      screenshots: [
        { src: "/projects/teams-generator/groups.webp", alt: "Groups screen listing groups by sport", width: 648, height: 1304 },
        { src: "/projects/teams-generator/group.webp", alt: "Group screen with players, their positions and ratings", width: 648, height: 1304 },
        { src: "/projects/teams-generator/parameters.webp", alt: "Team generation parameters: number of teams, positions and rating", width: 648, height: 1304 },
        { src: "/projects/teams-generator/result.webp", alt: "Generated teams with average and total ratings", width: 648, height: 1304 },
        { src: "/projects/teams-generator/player.webp", alt: "Player editor with rating slider and position", width: 648, height: 1304 },
        { src: "/projects/teams-generator/edit-group.webp", alt: "Group editor with modality selection", width: 648, height: 1304 },
        { src: "/projects/teams-generator/edit-modality.webp", alt: "Custom modality editor with positions", width: 648, height: 1304 },
      ],
    },
    {
      name: "Toth WMS",
      logo: { src: "/projects/toth-wms.webp", width: 160, height: 160, fill: true },
      tagline: "SCL Engenharia de Software",
      description:
        "Warehouse management app for Android handheld scanners that I built alone: receiving to truck loading, one scan at a time, with many devices picking the same shipment.",
      stack: ["React Native", "Expo", "TypeScript", "Effect", "Effect Schema", "SOAP"],
      links: [],
      page: "/projects/toth-wms/",
      hideOnHomepage: true,
      cover: 2,
      screenshots: [
        { src: "/projects/toth-wms/login.webp", alt: "Sign-in screen", width: 600, height: 1299 },
        { src: "/projects/toth-wms/menu.webp", alt: "Menu of warehouse operations: picking, checking, receiving, storage, moving, addressing and replenishment", width: 600, height: 1299 },
        { src: "/projects/toth-wms/picking.webp", alt: "Picking: scanning the label of the shelf address to pick a product from", width: 600, height: 1299 },
        { src: "/projects/toth-wms/checking.webp", alt: "Checking picked products by barcode and quantity", width: 600, height: 1299 },
        { src: "/projects/toth-wms/receiving.webp", alt: "Receiving progress per product, colored by partial and complete", width: 600, height: 1299 },
        { src: "/projects/toth-wms/replenishment.webp", alt: "Replenishment list moving stock from reserve to picking addresses", width: 600, height: 1299 },
        { src: "/projects/toth-wms/vehicle.webp", alt: "Starting shipment loading by the truck's license plate", width: 600, height: 1299 },
        { src: "/projects/toth-wms/invoices.webp", alt: "Invoices of the shipment, filtered by status", width: 600, height: 1299 },
        { src: "/projects/toth-wms/invoice.webp", alt: "Loading an invoice's products by barcode", width: 600, height: 1299 },
        { src: "/projects/toth-wms/delivery-confirmation.webp", alt: "Confirming the quantity of a product to load", width: 600, height: 1299 },
      ],
    },
    {
      name: "Toth Rep",
      logo: { src: "/projects/toth-rep.webp", width: 160, height: 160 },
      tagline: "SCL Engenharia de Software",
      description:
        "Offline-first field sales app for an ice cream maker's reps, which I developed alone for three years: routes, orders, bills and freezers, synced with the ERP.",
      stack: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "SQLite", "fp-ts", "fast-check"],
      links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.tothsmart_maroma" }],
      page: "/projects/toth-rep/",
      hideOnHomepage: true,
      screenshots: [
        { src: "/projects/toth-rep/home.webp", alt: "Home with the latest messages from headquarters and sales targets per product line", width: 600, height: 1290 },
        { src: "/projects/toth-rep/menu.webp", alt: "Navigation menu", width: 600, height: 1290 },
        { src: "/projects/toth-rep/customers.webp", alt: "Customers on the day's route, colored by visit status", width: 600, height: 1290 },
        { src: "/projects/toth-rep/visit.webp", alt: "Customer visit with photos, payment plan, credit limit and order totals", width: 600, height: 1290 },
        { src: "/projects/toth-rep/order.webp", alt: "Order items with stock, prices and taxes", width: 600, height: 1290 },
        { src: "/projects/toth-rep/messages.webp", alt: "Chat with headquarters about a customer, here a credit limit increase", width: 600, height: 1290 },
        { src: "/projects/toth-rep/schedule.webp", alt: "Weekly schedule of sales activities", width: 600, height: 1290 },
        { src: "/projects/toth-rep/new-customer.webp", alt: "Signing up a new customer, with document photos", width: 600, height: 1290 },
      ],
    },
    {
      name: "Toth ERP Mobile",
      logo: { src: "/projects/toth-erp-mobile.webp", width: 160, height: 160 },
      tagline: "SCL Engenharia de Software",
      description:
        "Factory floor barcode app for the Toth ERP: production records, stock counts and volume transfers, with scans that survive Wi-Fi drops.",
      stack: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "RTK Query", "fp-ts", "io-ts"],
      links: [],
      page: "/projects/toth-erp-mobile/",
      hideOnHomepage: true,
      cover: 2,
      screenshots: [
        { src: "/projects/toth-erp-mobile/terminal-registration.webp", alt: "Registering the terminal by scanning a QR code", width: 600, height: 1298 },
        { src: "/projects/toth-erp-mobile/menu.webp", alt: "Menu: production records, stock count, volume receiving and transfer, settings", width: 600, height: 1298 },
        { src: "/projects/toth-erp-mobile/production.webp", alt: "Recording production by scanning barcodes, with the history of scans and errors", width: 600, height: 1298 },
        { src: "/projects/toth-erp-mobile/transfer.webp", alt: "Transferring finished goods to shipping by barcode", width: 600, height: 1298 },
        { src: "/projects/toth-erp-mobile/settings.webp", alt: "Settings for the barcode reader: camera, external, built-in or typed", width: 600, height: 1298 },
      ],
    },
    {
      name: "matheus.puel.dev",
      logo: { src: "/favicon.svg", width: 160, height: 160, fill: true },
      tagline: "This site",
      description:
        "The site you're reading, with its infrastructure as code: Alchemy deploys it to Cloudflare from TypeScript, and each pull request gets its own copy of the site. Built with Claude Code, with a résumé generated on each build.",
      stack: ["Astro", "TypeScript", "Effect", "Alchemy", "Cloudflare", "Bun", "Claude Code"],
      links: [{ label: "Source code", href: "https://github.com/matheuspuel/portfolio" }],
      page: "/projects/portfolio/",
      screenshots: [
        { src: "/projects/portfolio/home-light.webp", alt: "Homepage in light mode", width: 1600, height: 1000 },
        { src: "/projects/portfolio/home-dark.webp", alt: "Homepage in dark mode", width: 1600, height: 1000 },
        { src: "/projects/portfolio/case-study.webp", alt: "Architecture section of the Global SIM case study", width: 1600, height: 1000 },
        { src: "/projects/portfolio/resume.webp", alt: "Résumé PDF generated on each build", width: 1600, height: 1000 },
      ],
    },
    {
      name: "TypeScript libraries",
      logo: { src: "/projects/libraries.svg", width: 780, height: 250 },
      tagline: "Open source · npm",
      description:
        "Three small libraries for application state, built on Effect: state-machine composes typed state and forms, optic updates nested data, and query-state tracks async requests. They run in Teams Generator and Global SIM.",
      stack: ["TypeScript", "Effect", "React", "Vitest"],
      links: [
        { label: "state-machine", href: "https://github.com/matheuspuel/state-machine" },
        { label: "optic", href: "https://github.com/matheuspuel/optic" },
        { label: "query-state", href: "https://github.com/matheuspuel/query-state" },
      ],
      page: "/projects/libraries/",
      pageLabel: "Read about the libraries",
    },
    {
      name: "Effect contributions",
      logo: { src: "/projects/effect-contributions.svg", width: 160, height: 160 },
      tagline: "Open source · Since 2023",
      description:
        "11 merged pull requests to Effect, the TypeScript library I build on: fixes and features in Schema, HttpApi, the AI and MCP modules, pattern matching and more, several of them for problems I ran into myself.",
      stack: ["TypeScript", "Effect", "Schema", "HttpApi", "MCP"],
      links: [
        {
          label: "11 merged PRs to Effect",
          href: "https://github.com/Effect-TS/effect/pulls?q=is%3Apr+author%3Amatheuspuel+is%3Amerged",
        },
      ],
      page: "/projects/effect-contributions/",
      pageLabel: "Read about the contributions",
    },
  ] satisfies Project[] as Project[],

  // What I reach for first on a new project, with the reason for each.
  preferredStack: [
    {
      name: "TypeScript",
      url: "https://www.typescriptlang.org",
      icon: "typescript",
      why: "Type safety with one language for the whole codebase.",
    },
    {
      name: "Effect",
      url: "https://effect.website",
      icon: "effect",
      why: "Typed errors, dependency injection, concurrency and tracing for reliable, testable production-grade systems.",
    },
    {
      name: "Alchemy",
      url: "https://alchemy.run",
      icon: "alchemy",
      why: "Infrastructure and application code written together.",
    },
    {
      name: "Cloudflare",
      url: "https://www.cloudflare.com",
      icon: "cloudflare",
      why: "Global edge runtime, cheap to run and nothing to manage.",
    },
    {
      name: "Bun",
      url: "https://bun.sh",
      icon: "bun",
      why: "Fast runtime and toolkit with TypeScript out of the box.",
    },
    {
      name: "React",
      url: "https://react.dev",
      icon: "react",
      why: "Composable, declarative UI with TypeScript functions.",
    },
    {
      name: "Vite",
      url: "https://vite.dev",
      icon: "vite",
      why: "Instant dev server and hot reload, with lean production builds.",
    },
    {
      name: "React Native",
      url: "https://reactnative.dev",
      icon: "react",
      why: "Native apps from one codebase that shares logic with the web.",
    },
    {
      name: "Expo",
      url: "https://expo.dev",
      icon: "expo",
      why: "Set of modules and tools that take the pain out of mobile releases.",
    },
    {
      name: "Claude Code",
      url: "https://claude.com/product/claude-code",
      icon: "claude-code",
      why: "Handles complex tasks, many in parallel in the cloud.",
    },
  ] satisfies StackItem[] as StackItem[],

  // How I develop with AI, in the order a task goes.
  aiWorkflow: {
    intro:
      "I started with GitHub Copilot, but it didn't work well for me on complex tasks. Today I develop with Claude Code, both at work on Global SIM and on my own projects. The AI writes code with me, but the decisions and the final check are mine.",
    steps: [
      {
        title: "Many tasks in parallel",
        text: "Claude Code runs in the cloud, so I work on many tasks or features at the same time, each in its own session and on its own branch.",
      },
      {
        title: "Agree on a plan",
        text: "Depending on the complexity of the task, I ask for a plan before any code. I always read it, and we iterate on it until it's what I want.",
      },
      {
        title: "Let it propose, then shape it",
        text: "For some things, like data modeling, I let the AI come up with a solution first. I keep what I like and ask for changes where I have a better idea.",
      },
      {
        title: "Review the code and the preview",
        text: "Before anything gets merged, I always review the code it writes, and open the generated preview to see the change working for myself.",
      },
    ],
    example: {
      title: "This site is an example",
      text: "I build it with Claude Code. Each pull request is type-checked and deployed to its own preview, which I check before merging. The code and its history are public.",
      page: { label: "Read how this site is built", href: "/projects/portfolio/" },
      link: { label: "See the commits", href: "https://github.com/matheuspuel/portfolio/commits/main" },
    },
  },

  // Everything else I have used in production, shown under "Also worked with".
  otherSkills: [
    {
      name: "Backend & data",
      items: ["Rust", "SQL", "Node.js", "Express", "Prisma", "Drizzle ORM", "PostgreSQL", "MySQL", "SQLite", "MongoDB", "Zod", "MCP", "Functional Programming", "Domain-Driven Design", "End-to-End Type Safety"],
    },
    { name: "Frontend & mobile", items: ["Tailwind CSS", "Next.js", "Astro", "React Native Web", "TanStack Query", "TanStack AI", "Zustand", "Redux", "Offline-first", "Local-first"] },
    {
      name: "Testing & ops",
      items: [
        "Vitest",
        "Jest",
        "Testing Library",
        "Playwright",
        "Test-Driven Development",
        "Property-Based Testing",
        "End-to-End Testing",
        "OpenTelemetry",
        "Observability",
        "Docker",
        "GitHub Actions",
        "CI/CD",
        "Infrastructure as Code",
        "AI-Assisted Development",
        "Agile",
      ],
    },
  ] satisfies SkillGroup[] as SkillGroup[],

  education: [
    { degree: "Systems Analysis and Development", school: "UniCesumar", start: "2018", end: "2020" },
    { degree: "Civil Engineering", school: "UNIFEBE — Centro Universitário de Brusque", start: "2012", end: "2016" },
  ] satisfies Education[] as Education[],

  spokenLanguages: [
    { language: "English", level: "Full professional proficiency (C1)" },
    { language: "Portuguese", level: "Native" },
  ] satisfies SpokenLanguage[] as SpokenLanguage[],
} as const;

export const SITE_URL = "https://matheus.puel.dev";
