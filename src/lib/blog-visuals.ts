import lawFirms from "@/lib/research/benchmarks/ghana-law-firms.json";
import hospitals from "@/lib/research/benchmarks/ghana-private-hospitals.json";
import schools from "@/lib/research/benchmarks/ghana-private-schools.json";
import realEstate from "@/lib/research/benchmarks/ghana-real-estate.json";
import UK from "@/lib/research/uk-accountancy-2026.json";
import type { BlogChart, BlogDiagram } from "@/lib/blog-types";

/* --------------------------------------------------------------------------
   One visual per post, placed after the section it illustrates. Added 21
   October 2026, when 14 of 29 posts were text only.

   CHARTS use only our own measurements. Every value is computed here from
   the benchmark files, so a chart always matches the study it cites and
   updates when the study is re-run. Nothing is typed in by hand.

   DIAGRAMS summarise the method the post already describes, step for step.
   They add no claim the text does not make.
   -------------------------------------------------------------------------- */

export type PostVisual = { after: string } & ({ chart: BlogChart } | { diagram: BlogDiagram });

const pct = (n: number, of: number) => Math.round((n / of) * 100);
const secs = (ms: number) => Math.round(ms / 100) / 10;

const SECTORS = [
  { label: "Ghana law firms", b: lawFirms },
  { label: "Ghana private hospitals", b: hospitals },
  { label: "Ghana private schools", b: schools },
  { label: "Ghana real estate", b: realEstate },
];
const ghanaSource = { source: "Manuel Technologies benchmarks of Ghana business websites, September 2026", sourceHref: "/research" };

export const POST_VISUALS: Record<string, PostVisual> = {
  /* ---------------------------------------------------------------- charts */

  "why-ai-cannot-recommend-a-hospital-in-ghana": {
    after: "What we measured, and what refused to be measured",
    chart: {
      title: `What ${hospitals.measurable} private hospital and clinic websites in Ghana are missing`,
      source: `Manuel Technologies benchmark, ${hospitals.measurable} measurable sites of ${hospitals.sampled} sampled, ${hospitals.sampledAt}`,
      sourceHref: "/research/private-hospitals",
      unit: "%",
      bars: [
        { label: "No LocalBusiness or medical organisation schema", value: pct(hospitals.measurable - hospitals.findings.localBusinessSchema, hospitals.measurable), highlight: true },
        { label: "First byte slower than one second", value: pct(hospitals.findings.slowerThan1s, hospitals.measurable) },
        { label: "No structured data of any kind", value: pct(hospitals.findings.noStructuredData, hospitals.measurable) },
        { label: "Not exactly one clear H1", value: pct(hospitals.findings.notOneH1, hospitals.measurable) },
        { label: "No Open Graph tags for sharing", value: pct(hospitals.findings.noOpenGraph, hospitals.measurable) },
        { label: "No XML sitemap", value: pct(hospitals.findings.noSitemap, hospitals.measurable) },
      ],
    },
  },

  "optimise-uk-website-google-ai-overviews": {
    after: "Build the retrieval layer",
    chart: {
      title: `What we found across ${UK.sampled} UK accountancy firm websites`,
      source: `Manuel Technologies study of UK accountancy websites, ${UK.sampledAt}`,
      sourceHref: "/research/uk-accountancy-websites",
      unit: "%",
      bars: [
        { label: "First byte slower than three seconds", value: pct(UK.findings.slowerThan3s, UK.measurable), note: `of ${UK.measurable} measurable` },
        { label: "Not exactly one clear H1", value: pct(UK.findings.notOneH1, UK.measurable), note: `of ${UK.measurable}` },
        { label: "Could not be read by an identified crawler at all", value: pct(UK.refused + UK.challenged, UK.sampled), note: `of ${UK.sampled} sampled`, highlight: true },
        { label: "Name any AI crawler in robots.txt", value: pct(UK.findings.namingAiCrawlers, UK.measurable), note: `of ${UK.measurable}` },
        { label: "No structured data", value: pct(UK.findings.noStructuredData, UK.measurable), note: `of ${UK.measurable}` },
      ],
    },
  },

  "technical-foundations-for-geo": {
    after: "Use structured data as a label",
    chart: {
      title: "Websites with no structured data at all, by sector",
      ...ghanaSource,
      unit: "%",
      bars: [
        ...SECTORS.map((s) => ({ label: s.label, value: pct(s.b.findings.noStructuredData, s.b.measurable), note: `${s.b.measurable} sites` })),
        { label: "UK accountancy firms", value: pct(UK.findings.noStructuredData, UK.measurable), note: `${UK.measurable} sites`, highlight: true },
      ],
    },
  },

  "technical-seo-ai-search-audit": {
    after: "Trace access to understanding",
    chart: {
      title: "Median time to first byte, by sector. web.dev rates 0.8s or less as good",
      ...ghanaSource,
      unit: "s",
      bars: [
        ...SECTORS.map((s) => ({ label: s.label, value: secs(s.b.findings.medianResponseMs), note: `${s.b.measurable} sites` })),
        { label: "UK accountancy firms", value: secs(UK.findings.medianResponseMs), note: `${UK.measurable} sites`, highlight: true },
      ],
    },
  },

  "seo-writing-guide": {
    after: "10. Make the page easy for agents to parse",
    chart: {
      title: "Homepages without exactly one clear H1, by sector",
      ...ghanaSource,
      unit: "%",
      bars: [
        ...SECTORS.map((s) => ({ label: s.label, value: pct(s.b.findings.notOneH1, s.b.measurable), note: `${s.b.measurable} sites`, highlight: s.b === schools })),
        { label: "UK accountancy firms", value: pct(UK.findings.notOneH1, UK.measurable), note: `${UK.measurable} sites` },
      ],
    },
  },

  /* -------------------------------------------------------------- diagrams */

  "programmatic-seo-without-thin-content": {
    after: "Put data quality ahead of volume",
    diagram: {
      title: "A publishing gate for generated pages",
      caption: "Every record passes the gate before it becomes a page. A smaller set of strong pages beats a large set of thin ones.",
      steps: [
        { label: "Define the page job", detail: "Audience, query intent, source data and the decision the page helps someone make." },
        { label: "Check the record", detail: "Source, refresh date, coverage and missing values for every field." },
        { label: "Gate it", detail: "A record below minimum completeness is held or set to noindex, never padded with prose." },
        { label: "Link it", detail: "To a hub, the relevant service page, nearby alternatives and the method page." },
      ],
      loop: "Monitor indexation and duplication. Stop expanding when review cannot keep pace",
    },
  },

  "google-ads-vs-meta-ads-ghana": {
    after: "How we track our own adverts",
    diagram: {
      title: "From an advert to a tracked enquiry",
      caption: "The setup running on manueltechnologies.com. Each platform is told about the steps that matter and nothing else, so it optimises for enquiries, not clicks.",
      steps: [
        { label: "Advert", detail: "Google Search or Meta, pointing at the page that answers the advert." },
        { label: "Page view", detail: "Recorded by Google Analytics and, outside the UK and Europe, the Meta Pixel." },
        { label: "Enquiry", detail: "Form sent as Lead. WhatsApp or call tap as Contact." },
        { label: "Customer", detail: "Marked in your own records, then compared with spend per advert." },
      ],
      loop: "Move budget toward the adverts and search terms that produced customers",
    },
  },

  "instagram-vs-tiktok-vs-linkedin-ghana": {
    after: "How we run our own",
    diagram: {
      title: "From a social post to a conversation",
      caption: "The routine behind the articles on manueltechnologies.com. Each step is described in the section above.",
      steps: [
        { label: "Article", detail: "Answers one question a buyer asks, with our own work as evidence." },
        { label: "Social posts", detail: "LinkedIn, Facebook, X and WhatsApp Status, each written for its platform." },
        { label: "Link to the article", detail: "Never the homepage, so the reader lands on the answer." },
        { label: "WhatsApp chat", detail: "Pre filled with the article title, and recorded by page." },
      ],
      loop: "Write more of what starts conversations, less of what only collects likes",
    },
  },

  "guest-posts-vs-digital-pr-vs-directories": {
    after: "Digital PR: give people something worth linking to",
    diagram: {
      title: "How a link earning asset is built",
      caption: "The approach behind our own research pages and free tools. Each step is described in the section above.",
      steps: [
        { label: "A question", detail: "Something people in the field ask, that nobody answers with data." },
        { label: "The asset", detail: "Original data, a benchmark or a free tool, with the method published." },
        { label: "Outreach", detail: "Told to the journalists, associations and sites that cover the field." },
        { label: "Links and mentions", detail: "Given freely, from sites customers and search engines trust." },
      ],
      loop: "Update the data each year, so the asset stays worth citing",
    },
  },

  "spreadsheet-vs-custom-software": {
    after: "Start with the one process that hurts",
    diagram: {
      title: "From a spreadsheet to a system, one process at a time",
      caption: "The order we follow when a business has outgrown its sheets. Each step is described in the post.",
      steps: [
        { label: "Write it down", detail: "The steps the sheet handles, who touches it, what went wrong lately." },
        { label: "Check for a product", detail: "If off the shelf software fits, use it and retire the sheet." },
        { label: "Build the one that hurts", detail: "Roles, validation and a record of every change, for one process." },
        { label: "Move the data in", detail: "Imported once and cleaned on the way, then the sheet is retired." },
      ],
      loop: "Let the evidence decide which sheet becomes the next build",
    },
  },

  "zapier-vs-make-vs-custom-integration": {
    after: "A sensible path",
    diagram: {
      title: "From a quick automation to an integration you own",
      caption: "The path described in this post. Each step keeps what the one before it proved.",
      steps: [
        { label: "Prove it", detail: "Build the workflow in Zapier or Make and see whether it is used." },
        { label: "Measure it", detail: "Runs per month, the bill, and what a failed run would have cost." },
        { label: "Own it", detail: "Rebuild the workflows the business depends on as a custom integration." },
        { label: "Watch it", detail: "Logs, retries and an alert when something fails, so nothing is lost silently." },
      ],
      loop: "Keep the simple workflows in the tool; own only the ones that carry money or personal data",
    },
  },

  "logo-vs-brand-identity": {
    after: "Worked example: our own identity",
    diagram: {
      title: "What a brand identity is made of",
      caption: "The layers of our own identity, from the mark outwards. A starter identity decides the first three once.",
      steps: [
        { label: "The mark", detail: "An MT monogram, drawn once, never stretched, outlined or shadowed." },
        { label: "Colours with jobs", detail: "Purple for action, one colour per service pillar, pink for proof." },
        { label: "Type and voice", detail: "Three typefaces for display, body and labels, and written rules for how we write." },
        { label: "Applied everywhere", detail: "Website, social posts, documents and the product, from the same rules." },
      ],
    },
  },

  "template-vs-custom-website-design": {
    after: "The hidden costs of each",
    diagram: {
      title: "How we decide a custom design",
      caption: "The order the decisions are made in. A template skips the first two, which is why it is fast and why it may not fit.",
      steps: [
        { label: "Who it serves", detail: "The kinds of customer the site has to win, and what each one needs to see." },
        { label: "Pages with a job", detail: "One page per need, each with the action a visitor should take next." },
        { label: "Layout on a phone first", detail: "Designed at 360 pixels wide, then scaled up to desktop." },
        { label: "Checked before launch", detail: "Core Web Vitals and text contrast measured, not assumed." },
      ],
    },
  },

  "shopify-vs-woocommerce-seo": {
    after: "What actually ranks a store",
    diagram: {
      title: "How a product gets from your store into Google",
      caption: "The same five steps on Shopify and WooCommerce. The platform changes who controls each one, not whether it is needed.",
      steps: [
        { label: "Listed in the sitemap", detail: "Both platforms generate one. Check it lists products, not filter and variant duplicates." },
        { label: "Allowed by robots.txt", detail: "Shopify through a theme template, WooCommerce through WordPress or the server." },
        { label: "One canonical address", detail: "Each product has a single URL that every link and the sitemap agree on." },
        { label: "Structured data", detail: "Product markup so Google can show price and availability." },
        { label: "Redirected when it moves", detail: "Every changed URL points to its new address, so rankings carry over." },
      ],
    },
  },

  "chatgpt-vs-custom-ai-assistant": {
    after: "How we scope a custom assistant",
    diagram: {
      title: "How we scope a custom AI assistant",
      caption: "Decided in this order, before a model is chosen. The narrower the first step, the more reliable the assistant.",
      steps: [
        { label: "One job", detail: "The single question or task it handles, such as delivery status or booking a visit." },
        { label: "What it may read", detail: "The records it can look up, kept current from your systems." },
        { label: "What it may do", detail: "Approved actions only, each validated and logged." },
        { label: "Where it stops", detail: "Questions it refuses, and the handover to a person." },
        { label: "Tested on real questions", detail: "Including awkward ones, before any customer sees it." },
      ],
    },
  },

  "google-analytics-vs-looker-studio-vs-custom-dashboard": {
    after: "When to add Looker Studio",
    diagram: {
      title: "Which tool answers which question",
      caption: "Each step adds a source the previous one cannot reach. Most businesses should get the first right before paying for the third.",
      steps: [
        { label: "Google Analytics", detail: "What visitors do on the website, and which pages and channels bring enquiries." },
        { label: "Looker Studio", detail: "Website data beside ad spend and sheets, in one report anyone can open." },
        { label: "Custom dashboard", detail: "Sales, stock and bookings from your own systems, live, with access by role." },
      ],
    },
  },

  "whatsapp-chatbot-vs-human": {
    after: "A good handover is most of the work",
    diagram: {
      title: "How a WhatsApp message is routed",
      caption: "The bot takes what has one right answer and gathers details for the rest. Every route ends with a person available, as Meta's policy requires.",
      steps: [
        { label: "Message arrives", detail: "The 24 hour customer service window opens or resets." },
        { label: "One right answer?", detail: "Hours, listed prices, order status or a booking: the bot replies from your own data." },
        { label: "Needs a decision?", detail: "The bot collects the details, then hands over with everything written down." },
        { label: "Upset or asks for a person?", detail: "Straight to a person, no scripted replies first." },
        { label: "Logged", detail: "Every handover recorded, so you can see what to automate next." },
      ],
    },
  },

  "seo-vs-geo": {
    after: "Worked example: what we run on our own site",
    diagram: {
      title: "How a page reaches search results and AI answers",
      caption: "The setup on this site. The first three steps serve both SEO and GEO; only the last is specific to AI tools.",
      steps: [
        { label: "Published and in the sitemap", detail: "Every new article is listed automatically." },
        { label: "Engines notified", detail: "IndexNow for Bing and its partners on the day; Search Console for Google." },
        { label: "Crawlers allowed", detail: "robots.txt lets search and AI crawlers read the page." },
        { label: "Written to be quoted", detail: "The answer first, named options compared, sources linked." },
      ],
    },
  },

  "blog-post-vs-service-page": {
    after: "How to link them",
    diagram: {
      title: "How posts feed a service page",
      caption: "Each page targets its own search. The links carry readers, and relevance, from the questions to the service.",
      steps: [
        { label: "A question is searched", detail: "\"How much does a website cost in Ghana?\" finds a blog post." },
        { label: "The post answers it", detail: "A plain answer first, then the detail, with no sales pitch." },
        { label: "A descriptive link", detail: "In context, naming the service, such as \"our website development service\"." },
        { label: "The service page converts", detail: "It ranks for the buying search and turns readers into enquiries." },
      ],
    },
  },

  "programmatic-seo-vs-hand-written-pages": {
    after: "The test before generating a page",
    diagram: {
      title: "Generate the page, or not",
      caption: "Applied to every row of data before a page is built. A row that fails any step is held back.",
      steps: [
        { label: "Is it searched?", detail: "Real demand for this specific page, checked, not assumed." },
        { label: "Does the data differ?", detail: "Its own price, time, rule or availability, not a swapped place name." },
        { label: "Three unique sentences", detail: "At least three that appear on no other page in the set." },
        { label: "Linked in", detail: "To its neighbours and to a hand written page on the subject." },
      ],
    },
  },

  "secure-accessible-website-build-checklist": {
    after: "Ship a maintainable system",
    diagram: {
      title: "The four layers a build is checked against",
      caption: "Each layer is tested on the real flows, not only by an automated scan.",
      steps: [
        { label: "Operable interface", detail: "Semantic markup, keyboard access, visible focus, contrast, reserved space for media." },
        { label: "Smaller attack surface", detail: "Server validation, secrets kept server side, least privilege, secure headers." },
        { label: "Maintainable system", detail: "Clear ownership, reusable components, automated checks on every build." },
        { label: "Measured in the field", detail: "Real-user performance after launch, not only a lab score." },
      ],
    },
  },

  "when-to-build-custom-software": {
    after: "Compare the three paths",
    diagram: {
      title: "Three paths, in order of risk",
      caption: "Take the first path that genuinely fits. Custom software earns its place only when the workflow itself is what sets the business apart.",
      steps: [
        { label: "Configure", detail: "The process is common and an existing product fits. Usually the lowest risk." },
        { label: "Integrate", detail: "The systems are right but the handoff between them is missing." },
        { label: "Build", detail: "The workflow, data model or user experience is genuinely differentiating." },
      ],
      loop: "Whichever path: one complete workflow first, then measure completion time, errors and manual touches",
    },
  },

  "connect-crm-erp-systems-safely": {
    after: "Make every request safe to repeat",
    diagram: {
      title: "A safe sync between two systems",
      caption: "An integration is operational software. It needs an owner, a runbook and a recovery path.",
      steps: [
        { label: "Source of truth", detail: "For each field: the owner, permitted direction and format. Stable external IDs, not names." },
        { label: "Repeatable requests", detail: "Idempotency keys, bounded retries with backoff, timeouts and a dead-letter queue." },
        { label: "Checked boundary", detail: "Validate on arrival, least-privilege credentials, only the data the workflow needs." },
        { label: "Reconciliation", detail: "Scheduled comparisons, with alerts on age, volume, failure rate and drift." },
      ],
      loop: "Rehearse duplicates, partial outages, expired tokens and schema changes",
    },
  },

  "ai-agent-or-fixed-automation": {
    after: "Classify the workflow first",
    diagram: {
      title: "Classify the workflow before choosing the tool",
      caption: "Most workflows a business wants to automate are the second case, and need no model at all.",
      steps: [
        { label: "Write it down", detail: "Trigger, inputs, decisions, tools, output and the cost of a failure." },
        { label: "A decision table covers it", detail: "Fixed automation. More predictable, cheaper and easier to test." },
        { label: "Controlled ambiguity", detail: "A bounded agent: limited tools, validated output, approval for high-impact actions." },
        { label: "Unbounded and irreversible", detail: "Not a fit for an agent. The decision stays with a person." },
      ],
    },
  },

  "introduce-ai-automation-with-control": {
    after: "Roll out with evidence",
    diagram: {
      title: "Introducing automation with a way back at every step",
      caption: "The model may propose an action. Application code decides whether it is allowed.",
      steps: [
        { label: "Reversible first task", detail: "Summarise, classify, route or draft, with a person deciding." },
        { label: "Controlled layer", detail: "Identity, permissions, validation and side effects in code, not in the prompt." },
        { label: "Shadow mode", detail: "Run beside the existing process and compare outputs." },
        { label: "Small live share", detail: "Review errors by category. An owner can pause it at once." },
      ],
      loop: "Monitor drift, output quality, cost and the human override rate",
    },
  },

  "production-ready-ai-agent-architecture": {
    after: "Give tools narrow contracts",
    diagram: {
      title: "Where a production agent's controls sit",
      caption: "Production readiness includes the day two plan, not just the first successful run.",
      steps: [
        { label: "Narrow tools", detail: "Small input schema, a permission boundary, a timeout and a clear error." },
        { label: "Policy layer", detail: "Side effects confirmed, identifiers validated, never assumed." },
        { label: "Accountable retrieval", detail: "Approved sources, access-aware, cited, and able to say the evidence is thin." },
        { label: "Operations", detail: "Traces, a versioned evaluation set, budgets and a fallback workflow." },
      ],
    },
  },

  "measure-ai-automation-performance": {
    after: "Set the baseline first",
    diagram: {
      title: "Three layers of measurement",
      caption: "Count the full workflow, not only how fast the model responds.",
      steps: [
        { label: "Baseline", detail: "Completion time, error rate, manual touches, queue age and cost, before launch." },
        { label: "Quality and friction", detail: "Accepted output, corrections, escalations, reviewer time, cost per completed task." },
        { label: "Business outcome", detail: "Conversion, retention, resolution or margin, against a comparison group where possible." },
      ],
      loop: "Review by version and input mix. Roll back past the agreed threshold",
    },
  },

  "choose-technical-seo-development-partner": {
    after: "Ask to see the mechanism",
    diagram: {
      title: "What to test a partner on, in order",
      caption: "A portfolio image shows an outcome. A working method shows whether it can be repeated.",
      steps: [
        { label: "The mechanism", detail: "Real findings, briefs, release checks, performance traces or runbooks." },
        { label: "Ownership", detail: "Who does the work, who reviews it, who owns the repositories, accounts and data." },
        { label: "Measurement plan", detail: "Baseline, target pages, validation method, leading and lagging indicators." },
        { label: "Working relationship", detail: "Decisions recorded, risks escalated, access protected." },
      ],
    },
  },
};
