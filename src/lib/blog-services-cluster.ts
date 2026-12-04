import type { BlogPost } from "@/lib/blog-posts";
import type { BlogFaq, BlogSection } from "@/lib/blog-types";

/* --------------------------------------------------------------------------
   Service comparison posts. Started 25 November 2026 as the daily programme
   in docs/content-programme.md: two services a day, each with one post in a
   comparison, "best of" or decision format, so every service page has
   articles feeding it and AI answers have a page to cite for the question.

   RULES FOR THIS FILE
   1. Every fact about a tool or platform is checkable on the vendor's own
      page, which is listed in sources. No rates, prices or audience sizes
      that will go stale: state the mechanism and link the current page.
   2. Our own work is named only where it is true and on /work or a product
      we run. Fold is a PWA; that is the evidence the mobile post uses.
   3. Hero photos may come from Unsplash, credited in the caption and
      linked to the photo's page. A stock photo is never captioned or
      described as our work; the evidence stays in the body.
   4. Comparisons name a winner per situation, never an overall winner. A
      buyer who reads "it depends" and nothing else learns nothing.
   -------------------------------------------------------------------------- */

const faq = (question: string, answer: string): BlogFaq => ({ question, answer });
const section = (heading: string, ...paragraphs: string[]): BlogSection => ({ heading, paragraphs });

export const ADS_CLUSTER = "Ads and social";
const WEB_CLUSTER = "Web and software";

const SOURCES = {
  flutter: { label: "Flutter documentation", href: "https://docs.flutter.dev" },
  reactNative: { label: "React Native documentation", href: "https://reactnative.dev/docs/getting-started" },
  pwa: { label: "web.dev: Progressive Web Apps", href: "https://web.dev/explore/progressive-web-apps" },
  iosPush: { label: "WebKit: Web Push for web apps on iOS and iPadOS", href: "https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/" },
  appleProgram: { label: "Apple Developer Program", href: "https://developer.apple.com/programs/" },
  googlePlay: { label: "Google Play Console: get started", href: "https://support.google.com/googleplay/android-developer/answer/6112435" },
  googleAds: { label: "Google Ads Help: about Search ads", href: "https://support.google.com/google-ads/answer/1722047" },
  googleConversions: { label: "Google Ads Help: about conversion tracking", href: "https://support.google.com/google-ads/answer/1722022" },
  metaPixel: { label: "Meta: Meta Pixel", href: "https://www.facebook.com/business/tools/meta-pixel" },
  metaCapi: { label: "Meta for Developers: Conversions API", href: "https://developers.facebook.com/docs/marketing-api/conversions-api" },
  metaLearning: { label: "Meta Business Help: about the learning phase", href: "https://www.facebook.com/business/help/112167992830700" },
  ctwa: { label: "Meta: ads that click to WhatsApp", href: "https://www.facebook.com/business/ads/ad-objectives/click-to-whatsapp" },
  wordpress: { label: "WordPress.org: about WordPress", href: "https://wordpress.org/about/" },
  woocommerce: { label: "WooCommerce", href: "https://woocommerce.com" },
  paystackWoo: { label: "WordPress.org: Paystack WooCommerce Payment Gateway", href: "https://wordpress.org/plugins/woo-paystack/" },
  webflowPricing: { label: "Webflow: pricing", href: "https://webflow.com/pricing" },
  webflowEcommerce: { label: "Webflow: Ecommerce", href: "https://webflow.com/ecommerce" },
  stripeGlobal: { label: "Stripe: supported countries", href: "https://stripe.com/global" },
  nextjs: { label: "Next.js documentation", href: "https://nextjs.org/docs" },
  instagramBusiness: { label: "Instagram for Business", href: "https://business.instagram.com" },
  metaSuite: { label: "Meta Business Suite", href: "https://www.facebook.com/business/tools/meta-business-suite" },
  tiktokBusiness: { label: "TikTok for Business", href: "https://www.tiktok.com/business/en" },
  tiktokForYou: { label: "TikTok: how TikTok recommends videos #ForYou", href: "https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you" },
  linkedinPages: { label: "LinkedIn Pages", href: "https://business.linkedin.com/marketing-solutions/linkedin-pages" },
  whatsappBusiness: { label: "WhatsApp Business", href: "https://business.whatsapp.com" },
  terms: { label: "Manuel Technologies: terms of service", href: "https://manueltechnologies.com/terms-of-service" },
  zapierTasks: { label: "Zapier Help: how task usage is measured", href: "https://help.zapier.com/hc/en-us/articles/8496196837261" },
  zapierPricing: { label: "Zapier: pricing", href: "https://zapier.com/pricing" },
  makeCredits: { label: "Make Help Center: credits", href: "https://help.make.com/credits" },
  n8nHosting: { label: "n8n Docs: host n8n", href: "https://docs.n8n.io/hosting/" },
  n8nLicence: { label: "n8n Docs: Sustainable Use License", href: "https://docs.n8n.io/sustainable-use-license/" },
  googleLogo: { label: "Google Search Central: Organization structured data, logo guidelines", href: "https://developers.google.com/search/docs/appearance/structured-data/logo" },
  wcagContrast: { label: "W3C: Understanding WCAG contrast (minimum)", href: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
  rankingSystems: { label: "Google Search Central: guide to ranking systems", href: "https://developers.google.com/search/docs/appearance/ranking-systems-guide" },
  mpos: { label: "MPOS", href: "https://mpos.bz" },
  spamPolicies: { label: "Google Search Central: spam policies", href: "https://developers.google.com/search/docs/essentials/spam-policies" },
  qualifyLinks: { label: "Google Search Central: qualify your outbound links", href: "https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links" },
  howSearchWorks: { label: "Google Search Central: how Search works", href: "https://developers.google.com/search/docs/fundamentals/how-search-works" },
  businessProfile: { label: "Google Business Profile Help: add or claim your profile", href: "https://support.google.com/business/answer/7091" },
  webVitals: { label: "web.dev: Web Vitals", href: "https://web.dev/articles/vitals" },
  shopifySitemap: { label: "Shopify Help: find and submit your sitemap", href: "https://help.shopify.com/en/manual/promoting-marketing/seo/find-site-map" },
  shopifyRobots: { label: "Shopify Help: editing robots.txt", href: "https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt" },
  shopifyRedirects: { label: "Shopify Help: URL redirects", href: "https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect" },
  shopifyPayments: { label: "Shopify Help: Shopify Payments supported countries", href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries" },
  wooPermalinks: { label: "WooCommerce: permalinks", href: "https://woocommerce.com/document/permalinks/" },
  wpSitemaps: { label: "Make WordPress Core: XML sitemaps in WordPress 5.5", href: "https://make.wordpress.org/core/2020/07/22/new-xml-sitemaps-functionality-in-wordpress-5-5/" },
  productData: { label: "Google Search Central: Product structured data", href: "https://developers.google.com/search/docs/appearance/structured-data/product" },
  openaiPrivacy: { label: "OpenAI: business data privacy", href: "https://openai.com/enterprise-privacy/" },
  openaiGpts: { label: "OpenAI Help Center: creating and editing GPTs", href: "https://help.openai.com/en/articles/8554397-creating-a-gpt" },
  gaEvents: { label: "Google Analytics Help: about events", href: "https://support.google.com/analytics/answer/9322688" },
  gaRetention: { label: "Google Analytics Help: data retention", href: "https://support.google.com/analytics/answer/7667196" },
  lookerSources: { label: "Looker Studio documentation: about data sources", href: "https://docs.cloud.google.com/looker/docs/studio/about-data-sources" },
  waPricing: { label: "Meta for Developers: WhatsApp Business Platform pricing", href: "https://developers.facebook.com/docs/whatsapp/pricing" },
  waPolicy: { label: "WhatsApp Business Messaging Policy", href: "https://whatsappbusiness.com/policy/" },
  googleAiFeatures: { label: "Google Search Central: AI features and your website", href: "https://developers.google.com/search/docs/appearance/ai-features" },
  openaiBots: { label: "OpenAI: overview of OpenAI crawlers", href: "https://developers.openai.com/api/docs/bots" },
  indexnow: { label: "IndexNow: frequently asked questions", href: "https://www.indexnow.org/faq" },
  llmsTxt: { label: "llms.txt: the proposal", href: "https://llmstxt.org/" },
  linksCrawlable: { label: "Google Search Central: link best practices", href: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable" },
  helpfulContent: { label: "Google Search Central: creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
};

export const SERVICES_CLUSTER_POSTS: BlogPost[] = [
  /* ---------------------------------------------------------------------
     Mobile applications. Day 1, 25 November 2026.
     --------------------------------------------------------------------- */
  {
    slug: "flutter-vs-react-native-vs-pwa",
    cluster: WEB_CLUSTER,
    title: "Flutter vs React Native vs a PWA: which should your business app be?",
    metaTitle: "Flutter vs React Native vs PWA for a business app",
    description: "When a business app should be a progressive web app, when it needs Flutter or React Native, and what each costs to ship and keep running. With a worked example.",
    published: "2026-11-25",
    modified: "2026-11-25",
    readTime: "8 min read",
    lead: "Build a progressive web app (PWA) when your users will arrive from a link, the app is mostly forms, lists and payments, and you want one thing to maintain. Choose Flutter or React Native when the app must be in the App Store and Google Play, or needs deep device access such as Bluetooth printers or background location. Between those two, pick the one your team can hire for and support, because both ship good apps.",
    sections: [
      {
        ...section(
          "The three options in one paragraph each",
          "Flutter is Google's open source toolkit. You write the app once in a language called Dart, and Flutter draws every button and screen itself, so the app looks the same on iPhone and Android. It produces real app store apps, and can also target the web and desktop.",
          "React Native is the open source framework created by Meta. You write the app in JavaScript or TypeScript, the same language as most websites, and it uses each phone's own native controls. It also produces real app store apps, and a web team can usually pick it up quickly.",
          "A progressive web app is a website built to behave like an app. It can be installed to the home screen, open full screen, work offline through a service worker, and send notifications. It needs no app store: you share a link, and the user taps install.",
        ),
      },
      {
        ...section(
          "How they compare on the things that decide it",
          "This is the comparison we walk clients through. No column wins every row, which is why the decision starts from what the app has to do.",
        ),
        table: {
          caption: "Flutter, React Native and a PWA compared for a business app",
          headers: ["Question", "Flutter", "React Native", "PWA"],
          rows: [
            ["In the App Store and Google Play", "Yes", "Yes", "No, installed from a link"],
            ["One codebase for iPhone and Android", "Yes", "Yes", "Yes, and the same code is the website"],
            ["Language", "Dart", "JavaScript or TypeScript", "JavaScript or TypeScript"],
            ["Works offline", "Yes", "Yes", "Yes, through a service worker"],
            ["Push notifications on iPhone", "Yes", "Yes", "Yes, once installed to the home screen (iOS 16.4 and later)"],
            ["Bluetooth printers, NFC, background location", "Full access", "Full access", "Limited, and weakest on iPhone"],
            ["Store fees", "Apple USD 99 a year, Google USD 25 once", "Apple USD 99 a year, Google USD 25 once", "None"],
            ["Store review before each update", "Yes", "Yes", "No, updates are live on deploy"],
            ["Download before first use", "Full app download", "Full app download", "Opens from the link, installs in seconds"],
          ],
        },
      },
      {
        ...section(
          "When a PWA is the right answer",
          "For most business apps we are asked to build in Ghana, a PWA is the better first version. The users arrive from a WhatsApp message, an SMS or a QR code, not from browsing an app store. Asking them to download a large app on mobile data before they can do anything loses a share of them at the first step.",
          "A PWA removes that step. The link opens the app, it works on a cheap Android phone and an iPhone alike, and every update reaches everyone the moment it is deployed, with no store review and no users stuck on an old version.",
        ),
        bullets: [
          "Members, customers or staff will be sent a link rather than search a store.",
          "The app is mostly sign in, forms, lists, bookings, records and payments.",
          "Mobile Money or card payments run through a gateway's web checkout.",
          "You want one codebase that is also your website, maintained by one team.",
        ],
      },
      {
        ...section(
          "Worked example: Fold",
          "Fold, our church management product at getfold.org, is a PWA, and the reasoning above is why. A congregation's members are invited by a link from their church administrator. They need to see their giving history, attendance and class, and to give by Mobile Money. None of that needs an app store, and every one of those members would otherwise have had to find and download an app first.",
          "As a PWA, a member taps the link, signs in, and can add Fold to the home screen. When we ship a fix, every church has it the same day. The trade off we accepted: Fold is not listed in the App Store, so a church cannot be discovered there. For a product sold to administrators who then invite members, that costs almost nothing.",
        ),
        image: {
          src: "/work/getfold.webp",
          alt: "Fold, a church management PWA for Ghanaian congregations, built by Manuel Technologies",
          width: 1200,
          height: 750,
          caption: "Fold, a church management PWA at getfold.org, built and run by Manuel Technologies. [Open the live product](https://www.getfold.org).",
        },
      },
      {
        ...section(
          "When you need Flutter or React Native",
          "Go native through one of the two frameworks when the store listing or the device itself is the point.",
        ),
        bullets: [
          "Customers will look for you in the App Store or Google Play, or a client requires a store listing.",
          "The app drives hardware: Bluetooth receipt printers, card readers, NFC, or scanners beyond the camera.",
          "It must track location in the background, as a delivery or field staff app does.",
          "It needs heavy offline work on large data sets, or graphics a browser handles badly.",
        ],
      },
      section(
        "Flutter or React Native, if you go native",
        "Both are mature and both ship good apps, so the deciding question is who will maintain it. React Native uses JavaScript and TypeScript, so a team that already builds websites in React can share skills and some code with the app. Flutter uses Dart, which fewer developers know, but it gives very consistent screens across devices because it draws everything itself.",
        "Our default: if the business already has a React website or web app, React Native. If the app stands alone and pixel identical screens on every phone matter most, Flutter. Either way, ask the developer who will be able to update it in two years, because an app nobody can maintain is the most expensive kind.",
      ),
      section(
        "A PWA first does not lock you in",
        "A common path is to launch as a PWA, learn what users actually do, and build a store app later only if the evidence calls for it. The server, database and payment integration behind a PWA are the same ones a native app would use, so that work carries over. What gets rebuilt is the screens.",
        "If you are unsure, start there. Tell us what the app has to do on our [mobile apps page](/build/mobile-apps), and we will say plainly which of the three it should be.",
      ),
    ],
    conclusion: "Choose by what the app must do, not by which technology sounds most serious. A PWA suits apps people reach by link and use for forms, records and payments. Flutter or React Native suits apps that must sit in the stores or drive hardware. Between those two, choose the one your team can maintain.",
    faqs: [
      faq("Is a PWA a real app?", "Yes, in the ways users notice. It installs to the home screen, opens full screen without a browser bar, works offline and can send notifications. What it does not have is a listing in the App Store or Google Play, and it has more limited access to device hardware, particularly on iPhone."),
      faq("Can a PWA send push notifications on iPhone?", "Yes, since iOS 16.4, once the user has added the web app to their home screen. Notifications do not work for a page that is only open in Safari, so the app should prompt users to install it."),
      faq("Is Flutter better than React Native?", "Neither is better overall. Flutter draws its own interface and gives very consistent screens across devices. React Native uses JavaScript and the phone's native controls, and fits teams that already build in React. Choose the one your developers can maintain."),
      faq("How much does it cost to publish an app in the stores?", "Apple charges USD 99 a year for its Developer Program and Google charges a one time USD 25 registration fee for Google Play, at the time of writing. A PWA has no store fee. Check the current rates on Apple's and Google's own pages, linked below."),
      faq("Can a PWA take Mobile Money payments?", "Yes. Mobile Money and card payments run through a payment gateway's checkout, which works in a PWA the same way it works on a website. A native app uses the same gateway."),
    ],
    sources: [SOURCES.flutter, SOURCES.reactNative, SOURCES.pwa, SOURCES.iosPush, SOURCES.appleProgram, SOURCES.googlePlay],
    serviceHref: "/build/mobile-apps",
    heroImage: {
      src: "/blog/flutter-vs-react-native-vs-pwa.webp",
      alt: "A young man smiling as he uses an app on his smartphone",
      width: 1200,
      height: 750,
      caption: "Photo by Francisco Venâncio on [Unsplash](https://unsplash.com/photos/G_ov3T7WCZg). Our own PWA, Fold, is shown further down.",
      href: "https://unsplash.com/photos/G_ov3T7WCZg",
    },
  },

  /* ---------------------------------------------------------------------
     Paid ads. Day 1, 25 November 2026.
     --------------------------------------------------------------------- */
  {
    slug: "google-ads-vs-meta-ads-ghana",
    cluster: ADS_CLUSTER,
    title: "Google Ads vs Meta ads: which should a Ghanaian business run first?",
    metaTitle: "Google Ads vs Meta ads for a Ghanaian business",
    description: "Google Ads reaches people already searching; Meta ads on Facebook, Instagram and WhatsApp reach people who are not. How to choose, and the tracking to set up first.",
    published: "2026-11-25",
    modified: "2026-11-25",
    readTime: "7 min read",
    lead: "Run Google Ads first if people already search for what you sell, such as a plumber, a lawyer or a car rental in a named town. Run Meta ads first if they do not search for it yet, or if it sells on looks, such as food, fashion, beauty and events. Whichever you choose, set up conversion tracking before spending anything, or you will be paying for clicks with no way to tell which ones became customers.",
    sections: [
      {
        ...section(
          "The difference in one sentence each",
          "Google Ads on Search shows your advert to someone at the moment they type a query, so it captures demand that already exists. You usually pay when they click.",
          "Meta ads show your advert on Facebook, Instagram, Messenger and WhatsApp to people chosen by location, age, interests and behaviour, whether or not they are looking. They create demand, which is why the advert itself has to stop someone scrolling.",
        ),
      },
      {
        ...section(
          "Which to start with, by business type",
          "These are starting points, not rules. The test is the same each time: does your customer already search for you, or do they need to see you first?",
        ),
        table: {
          caption: "Where to start, by what the business sells",
          headers: ["Business", "Start with", "Why"],
          rows: [
            ["Plumber, electrician, mechanic, cleaner", "Google Ads", "Urgent need, searched with a place name"],
            ["Law firm, accountant, clinic", "Google Ads", "People search the service and compare"],
            ["Car rental, freight, airport transfer", "Google Ads", "Searched close to the decision"],
            ["Restaurant, bakery, catering", "Meta ads", "Sells on photos, decided on impulse"],
            ["Fashion, beauty, salon", "Meta ads", "Visual, and Instagram is where it is browsed"],
            ["Events, launches, a new product", "Meta ads", "Nobody can search for what they have not heard of"],
            ["Schools, real estate", "Both", "Search for intent, Meta for reach and reminders"],
          ],
        },
      },
      section(
        "Why WhatsApp changes the Meta side in Ghana",
        "Most Ghanaian customers would rather send a WhatsApp message than fill in a form. Meta offers adverts whose button opens a WhatsApp chat with the business directly, so the person who taps lands in a conversation, not on a page they might leave.",
        "That suits businesses that close sales in conversation. The cost is that someone has to answer quickly. A chat that waits a day for a reply is a lead lost, however cheap the click was. If replies are the bottleneck, fix that first, and look at [WhatsApp automation](/blog/whatsapp-business-automation-ghana) for the routine questions.",
      ),
      section(
        "Set up tracking before the first cedi",
        "Both platforms optimise toward whatever you tell them counts as success. If you only track clicks, the system finds people who click. If you track enquiries, it finds people who enquire. That is the single largest difference between adverts that pay and adverts that do not.",
        "For Google Ads, that means conversion tracking: a tag, or key events imported from Google Analytics, that fires when a form is sent or a call button is tapped. For Meta, it means the Meta Pixel on the website, ideally with the Conversions API sending the same events from the server, so fewer are lost to browsers that block scripts.",
        "Meta also needs volume to learn. Its own guidance is that an ad set leaves its learning phase after about 50 optimisation events in a week. A small budget aimed at a rare event, such as a signed contract, may never get there. Aim it at an earlier step, such as an enquiry or a WhatsApp chat started, and judge the result on what those enquiries become.",
      ),
      {
        ...section(
          "How we track our own adverts",
          "This is the setup on manueltechnologies.com, which is what we install for clients. The website sends each platform a named event at each step that matters, and nothing else.",
        ),
        bullets: [
          "A contact form sent is recorded as a Lead, in Meta and in Google Analytics.",
          "A newsletter sign up is recorded as CompleteRegistration.",
          "A tap on the call button or WhatsApp button is recorded as Contact.",
          "Visitors in the United Kingdom and Europe do not load the Meta Pixel at all, because the site asks for no cookie consent. That is a choice about privacy law, and it is stated in our privacy policy.",
        ],
      },
      {
        ...section(
          "Judge it after four weeks, not four days",
          "The first days of any campaign are noisy. Give a campaign a fixed budget and about four weeks, then judge it on cost per enquiry and on how many of those enquiries became customers, not on clicks or likes.",
        ),
        bullets: [
          "Cost per enquiry: total spend divided by tracked enquiries.",
          "Enquiry to customer rate: from your own records, not from the ad platform.",
          "Cost per customer: the number that decides whether to continue.",
          "Which adverts and search terms produced the customers, so the budget moves toward them.",
        ],
      },
      section(
        "Getting help",
        "We set up and run Google and Meta campaigns with the tracking above in place from day one, and report on enquiries and customers rather than reach. See our [paid ads service](/grow/paid-ads), or tell us what you sell and we will say which platform we would start on.",
      ),
    ],
    conclusion: "Google Ads catches people already looking; Meta ads put you in front of people who are not. Start where your customer already is, track enquiries rather than clicks from the first day, and judge the result on cost per customer after a month.",
    faqs: [
      faq("Is Google Ads or Facebook ads cheaper in Ghana?", "Neither is reliably cheaper, because both are auctions and the price depends on the industry, the location and the competition. The useful comparison is cost per customer, which you only get by tracking enquiries and recording which ones became sales."),
      faq("Can I run Facebook ads that open WhatsApp?", "Yes. Meta offers adverts on Facebook and Instagram whose button opens a WhatsApp chat with your business. They suit businesses that close sales in conversation, as long as someone replies quickly."),
      faq("Do I need a website to run Google Ads?", "For Search adverts, in practice yes: the advert sends people to a page, and the page is where the enquiry happens and where conversions are tracked. A slow or unclear page wastes the click you paid for."),
      faq("What is the Meta Pixel?", "A short piece of code from Meta placed on a website. It tells Meta when a visitor from an advert does something you care about, such as sending an enquiry, so Meta can measure the advert and show it to more people likely to do the same."),
      faq("How long before ads show results?", "Expect a noisy first week while the platforms learn. Judge a campaign after about four weeks on a fixed budget, using cost per enquiry and cost per customer."),
    ],
    sources: [SOURCES.googleAds, SOURCES.googleConversions, SOURCES.metaPixel, SOURCES.metaCapi, SOURCES.metaLearning, SOURCES.ctwa],
    serviceHref: "/grow/paid-ads",
    heroImage: {
      src: "/blog/google-ads-vs-meta-ads-ghana.webp",
      alt: "A shopkeeper behind the counter of her provision shop, her phone on the counter",
      width: 1200,
      height: 750,
      caption: "Photo by Ali Mkumbwa on [Unsplash](https://unsplash.com/photos/EOkN2pRjFsg).",
      href: "https://unsplash.com/photos/EOkN2pRjFsg",
    },
  },

  /* ---------------------------------------------------------------------
     Website development. Day 2, 26 November 2026. Sits beside the older
     wordpress-vs-custom-website-ghana post and links to it: that one is
     about maintenance, this one adds Webflow and the checkout question.
     --------------------------------------------------------------------- */
  {
    slug: "wordpress-vs-webflow-vs-custom-website",
    cluster: WEB_CLUSTER,
    title: "WordPress vs Webflow vs a custom build: which should your website be?",
    metaTitle: "WordPress vs Webflow vs a custom website build",
    description: "When a business website should be WordPress, when Webflow, and when a custom build. Compared on editing, payments in Ghana, speed, upkeep and ownership.",
    published: "2026-11-26",
    modified: "2026-11-26",
    readTime: "8 min read",
    lead: "Choose WordPress if you publish often, want a large choice of plugins, and will pay someone to keep them updated. Choose Webflow if the site is a design led marketing site, your team wants to edit it visually, and you do not need to take Mobile Money on it. Choose a custom build when the site has to do something: take payments, calculate, book, connect to other systems, or run to hundreds of pages while staying fast on a phone.",
    sections: [
      {
        ...section(
          "The three options in one paragraph each",
          "WordPress is free, open source software that runs a large share of the world's websites. You host it yourself, choose a theme, and add features with plugins. WooCommerce, a free plugin, turns it into an online store. The software costs nothing. Hosting, premium themes and plugins, and the work to keep them all updated do.",
          "Webflow is a hosted website builder for designers. You lay out pages visually, with far more control than a template builder, and Webflow hosts the result. Its CMS handles blogs and other collections, and editors can change text on the live page. It is a subscription, billed per site, and the site lives on Webflow's platform.",
          "A custom build is a website written in code for your business, by a developer or an agency. We build on Next.js, the framework this site runs on. There is no plugin stack to patch, the pages are generated ahead of time so they load fast, and the site can do anything the business needs, because nothing is limited to what a plugin or a builder offers.",
        ),
      },
      {
        ...section(
          "How they compare on the things that decide it",
          "No column wins every row. The decision starts from what the website has to do, then who will look after it.",
        ),
        table: {
          caption: "WordPress, Webflow and a custom build compared for a business website",
          headers: ["Question", "WordPress", "Webflow", "Custom build"],
          rows: [
            ["Who edits the content", "You, in the WordPress dashboard", "You, visually on the page", "You, through a CMS or editor the developer sets up"],
            ["Hosting", "You choose and pay for it", "Included, on Webflow only", "You choose, often Vercel or similar"],
            ["Running cost shape", "Hosting, plugins and maintenance", "Subscription per site, in US dollars", "Hosting and an optional care plan"],
            ["Mobile Money and card checkout in Ghana", "Yes, Paystack has a WooCommerce plugin", "Not in the built in checkout, which uses Stripe and PayPal", "Yes, any gateway's API"],
            ["Speed on a mid range phone", "Slow by default, fast with work", "Good", "Fast by default"],
            ["Security upkeep", "Core, theme and every plugin need updates", "Handled by Webflow", "Small, no plugin stack"],
            ["Hundreds or thousands of pages from data", "Possible, gets heavy", "Limited by the plan's CMS item cap", "Built for it"],
            ["Leaving later", "Easy, it is open source", "Hard, the CMS and forms depend on Webflow hosting", "Easy, you own the code"],
          ],
        },
      },
      section(
        "The Mobile Money question settles it for many Ghanaian stores",
        "If the website will sell, check the checkout first. Webflow's built in ecommerce takes payments through Stripe and PayPal. Stripe does not onboard businesses in Ghana directly: on its own list of supported countries, Ghana links to Paystack, the payment gateway Stripe owns. So a Ghanaian store on Webflow cannot take Mobile Money through Webflow's checkout, and ends up sending buyers to a separate payment page.",
        "WordPress handles this well. Paystack publishes a WooCommerce plugin, so MoMo and card payments sit inside the store. A custom build connects to Paystack, Hubtel or any other gateway through its API, and can do things a plugin cannot, such as splitting a payment or confirming an order on WhatsApp.",
      ),
      {
        ...section(
          "When WordPress is right",
          "WordPress is the right answer more often than agencies that only build custom like to admit. We wrote a full post on [WordPress or a custom build](/blog/wordpress-vs-custom-website-ghana), and the short version is this.",
        ),
        bullets: [
          "You publish articles or news often and want to do it yourself.",
          "The budget is tight, and what you need is something a mature plugin already does well.",
          "You want a WooCommerce store with Paystack, and a standard checkout is enough.",
          "Someone is paid to update the core, theme and plugins every month. If nobody is, WordPress is the wrong choice.",
        ],
      },
      {
        ...section(
          "When Webflow is right",
          "Webflow is a strong tool for a particular kind of site, and a poor fit outside it.",
        ),
        bullets: [
          "A marketing site where the design is the selling point, such as a studio, a launch or a portfolio.",
          "A marketing team that wants to build and change pages without a developer.",
          "No payments in Ghana, or payments handled elsewhere.",
          "You are comfortable paying a US dollar subscription per site, and with the site living on Webflow.",
        ],
      },
      {
        ...section(
          "When a custom build is right",
          "Build custom when the website is part of how the business works, not only how it looks.",
        ),
        bullets: [
          "It takes payments, bookings or quotes, or runs calculators, as our tax clients' sites do.",
          "It connects to other systems, such as a CRM, stock, accounting, or WhatsApp.",
          "It must be fast on a cheap Android phone on mobile data, because that is how the customers arrive.",
          "It will grow to hundreds or thousands of pages generated from data, each one useful.",
        ],
      },
      {
        ...section(
          "Worked example: Dementia In Home",
          "Dementia In Home is a caregiver matching service in the United States, built by us on Next.js. It has over a thousand pages across twenty cities, each carrying real local pricing, generated from data rather than written one by one.",
          "On WordPress, a thousand data driven pages means a heavy page builder or custom code inside WordPress anyway. On Webflow, it runs into the CMS item limits on each plan. As a custom build, the pages are generated ahead of time, load fast, and the next twenty cities are a data change, not a rebuild.",
        ),
        image: {
          src: "/work/dementia-in-home.webp",
          alt: "The Dementia In Home website, a caregiver matching service built by Manuel Technologies on Next.js",
          width: 1200,
          height: 750,
          caption: "Dementia In Home, built on Next.js by Manuel Technologies. Over a thousand pages across twenty cities. [See the project](/work/dementia-in-home).",
          href: "/work/dementia-in-home",
        },
      },
      section(
        "What it costs, and where to start",
        "A WordPress template site is the cheapest to launch and can be the most expensive to keep, because the plugin upkeep never stops. Webflow is predictable but billed in dollars every year, per site. A custom build costs more on day one and least to run, and you own every line of it.",
        "Our published prices for custom websites and stores in Ghana cedis are on the [pricing page](/pricing). Tell us what the site has to do on our [website development page](/build/website-development), and we will say plainly which of the three it should be, including when the answer is WordPress.",
      ),
    ],
    conclusion: "WordPress suits frequent publishing on a small budget, with maintenance paid for. Webflow suits design led marketing sites that take no payments in Ghana. A custom build suits a website that has to do something, stay fast, and grow. Decide by what the site must do, then by who will look after it.",
    faqs: [
      faq("Is Webflow better than WordPress?", "For a design led marketing site edited by a marketing team, often yes, because hosting and security are handled and the editing is visual. For frequent publishing, a large plugin choice, or a store taking Mobile Money in Ghana, WordPress is usually the better fit."),
      faq("Can Webflow take Mobile Money in Ghana?", "Not through its built in checkout, which uses Stripe and PayPal. Stripe does not onboard businesses in Ghana directly and points them to Paystack instead. A Webflow site can link out to a separate payment page, but the payment is no longer part of the store."),
      faq("Is a custom website more expensive than WordPress?", "To launch, usually yes. To run, usually no, because there is no plugin stack to update and no per site subscription. Compare the cost over three years, not the launch price."),
      faq("Can I move my site off Webflow later?", "Webflow can export the HTML and CSS of a site, but CMS content, forms and other features depend on its hosting. In practice, moving off Webflow means rebuilding the site elsewhere."),
      faq("Can I update a custom built website myself?", "Yes, if it is built that way. A custom site can have a content editor for pages, posts and products, so text and images change without a developer. Ask for this at the start."),
    ],
    sources: [SOURCES.wordpress, SOURCES.woocommerce, SOURCES.paystackWoo, SOURCES.webflowPricing, SOURCES.webflowEcommerce, SOURCES.stripeGlobal, SOURCES.nextjs],
    serviceHref: "/build/website-development",
    heroImage: {
      src: "/blog/wordpress-vs-webflow-vs-custom-website.webp",
      alt: "A woman with long braids working on a laptop at a desk by a window",
      width: 1200,
      height: 750,
      caption: "Photo by Daniel Thomas on [Unsplash](https://unsplash.com/photos/HA-0i0E7sq4). Our own build, Dementia In Home, is shown further down.",
      href: "https://unsplash.com/photos/HA-0i0E7sq4",
    },
  },

  /* ---------------------------------------------------------------------
     Social media. Day 2, 26 November 2026. No screenshot of client social
     work exists, so the evidence is the diagram of our own programme in
     blog-visuals.ts. Never claim we ran a client's social accounts.
     --------------------------------------------------------------------- */
  {
    slug: "instagram-vs-tiktok-vs-linkedin-ghana",
    cluster: ADS_CLUSTER,
    title: "Instagram vs TikTok vs LinkedIn: where should a Ghanaian business post?",
    metaTitle: "Instagram vs TikTok vs LinkedIn for a Ghana business",
    description: "Which social platform a Ghanaian business should put its time into, by who it sells to. What each one takes every week, and how to turn posts into enquiries.",
    published: "2026-11-26",
    modified: "2026-11-26",
    readTime: "7 min read",
    lead: "Post on Instagram if you sell to consumers and your product sells on how it looks, such as food, fashion, beauty, property and events. Post on TikTok if you can make short videos every week and want to reach people who do not follow you yet. Post on LinkedIn if you sell to other businesses, professionals or institutions. Pick one as your main platform and do it properly before adding a second, and make every post lead to a WhatsApp chat or a page that can turn into an enquiry.",
    sections: [
      {
        ...section(
          "The three platforms in one paragraph each",
          "Instagram is Meta's photo and video app. It is where people browse products, check a business looks real, and message it. A professional account adds insights, contact buttons and a shop. Because Meta owns Instagram, Facebook and WhatsApp, one tool, Meta Business Suite, schedules posts to Instagram and Facebook together.",
          "TikTok is short video. Its For You feed recommends videos based on what each viewer watches, not only on who they follow, so a new account with no followers can still reach a large audience with one good video. The cost is that it rewards frequent, native video, made for TikTok rather than reposted.",
          "LinkedIn is the professional network. People use it as themselves, in their work role, which makes it the one platform where you can reach a finance director or a school owner with a post. A company has a LinkedIn Page, but people tend to engage more with posts from a person, so the founder posting matters.",
        ),
      },
      {
        ...section(
          "Which to choose, by what you sell",
          "Start with who buys from you, not with which platform is popular. These are starting points we give clients.",
        ),
        table: {
          caption: "Where to post first, by business type",
          headers: ["Business", "Main platform", "Why"],
          rows: [
            ["Restaurant, bakery, catering", "Instagram", "Sells on photos, ordered by message"],
            ["Fashion, beauty, salon", "Instagram, then TikTok", "Visual, and video shows the result"],
            ["Events, entertainment, a new product", "TikTok", "Reach beyond followers, made for discovery"],
            ["Real estate, car sales", "Instagram", "Buyers browse listings and message"],
            ["Accountant, lawyer, consultant", "LinkedIn", "Buyers are professionals, trust is built by expertise"],
            ["Software, B2B services, recruitment", "LinkedIn", "Decision makers are reachable there"],
            ["School, clinic, church", "Facebook and Instagram", "Parents and members are already there"],
          ],
        },
      },
      {
        ...section(
          "What each one takes every week",
          "The platform you can keep up with beats the platform that suits you on paper. An account that posted daily for a month and then stopped looks closed.",
        ),
        table: {
          caption: "The weekly effort each platform needs to work",
          headers: ["Platform", "Format that works", "Rough weekly effort"],
          rows: [
            ["Instagram", "Photos, carousels, short Reels, Stories", "Three posts and daily Stories"],
            ["TikTok", "Vertical video, made for TikTok", "Three to five short videos"],
            ["LinkedIn", "Text posts with a point of view, documents, photos of real work", "Two or three posts, plus comments on others"],
          ],
        },
      },
      section(
        "Do not drop Facebook and WhatsApp",
        "Facebook is not in this title, but for many Ghanaian customers it is still where they find a business and read its reviews. Since Meta Business Suite posts to Facebook and Instagram at once, keeping a Facebook Page alive costs very little once Instagram is running.",
        "WhatsApp is where the sale usually happens. Whichever platform you choose, put a WhatsApp link in the profile and in the posts, use WhatsApp Business so you have a catalogue and quick replies, and post to your WhatsApp Status, which your existing customers already watch.",
      ),
      {
        ...section(
          "How we run our own",
          "This is the routine behind the articles on this site, and it is the same one we set up for clients. Social posts are not the product. They are the way people find an article that answers their question and then message us.",
        ),
        bullets: [
          "Every article becomes a LinkedIn and Facebook post, a short post for X, and a line for WhatsApp Status.",
          "Every post links to the article itself, never to the homepage, so the reader lands on the answer.",
          "Every article ends with a WhatsApp button that opens a chat pre filled with the article's title, so we know which post brought the conversation.",
          "Each tap on that button is recorded by page in Google Analytics, so we judge posts by the conversations they start, not by likes.",
        ],
      },
      section(
        "Measure conversations, not followers",
        "Followers and likes are easy to count and loosely connected to sales. What matters is how many people messaged, called or sent a form, and which posts they came from. Use a link per platform, or a pre filled WhatsApp message per campaign, so every enquiry can be traced to where it started.",
        "Give a platform about three months of steady posting before judging it. If it has produced conversations, keep going. If not, change the content before changing the platform.",
      ),
      section(
        "Getting help",
        "We plan and run social content for businesses, tied to a website that turns attention into enquiries and to tracking that shows which posts worked. See our [social media service](/grow/social-media), or message us with what you sell and we will tell you which platform we would start on.",
      ),
    ],
    conclusion: "Instagram suits consumer businesses that sell on looks. TikTok suits businesses that can make video weekly and want reach beyond their followers. LinkedIn suits anyone selling to other businesses or professionals. Choose one main platform, post on a schedule you can keep, send every post toward WhatsApp or an article, and judge it on the conversations it starts.",
    faqs: [
      faq("Which social media platform is best for business in Ghana?", "It depends on who buys from you, and there is a clear answer for each case. Instagram for consumer products that sell on looks, TikTok for reach through short video, LinkedIn for selling to businesses and professionals, and Facebook alongside Instagram for broad local reach."),
      faq("Should my business be on TikTok?", "If you can make three or more short videos a week, and your customers are consumers, it is worth testing, because its For You feed shows videos to people who do not follow you. If you cannot keep up with video, put the time into Instagram or LinkedIn instead."),
      faq("Is LinkedIn useful for a small business in Ghana?", "Yes, if you sell to other businesses, professionals or institutions. It is the most direct way to reach decision makers. It is not the right place to sell food or fashion to the public."),
      faq("How often should a business post on social media?", "As often as you can keep up for a year. For most small businesses that is two or three good posts a week on the main platform, plus Stories or WhatsApp Status. A steady schedule beats a burst followed by silence."),
      faq("How do I get enquiries from social media, not just likes?", "Give every post a next step, usually a WhatsApp link or a link to a page that answers the question. Use WhatsApp Business for quick replies, reply quickly, and track which posts start conversations."),
    ],
    sources: [SOURCES.instagramBusiness, SOURCES.metaSuite, SOURCES.tiktokBusiness, SOURCES.tiktokForYou, SOURCES.linkedinPages, SOURCES.whatsappBusiness],
    serviceHref: "/grow/social-media",
    heroImage: {
      src: "/blog/instagram-vs-tiktok-vs-linkedin-ghana.webp",
      alt: "A smiling woman in an Ankara print dress waving at her phone as she films herself",
      width: 1200,
      height: 750,
      caption: "Photo by Ahmed Nasiru on [Unsplash](https://unsplash.com/photos/Sl-LrWJNXV8).",
      href: "https://unsplash.com/photos/Sl-LrWJNXV8",
    },
  },

  /* ---------------------------------------------------------------------
     Custom software. Day 3, 27 November 2026. Sits beside the older
     when-to-build-custom-software post and links to it: that one is the
     general framework, this one starts from the spreadsheet most
     businesses actually run on. Evidence is MPOS, facts from lib/mpos.ts.
     --------------------------------------------------------------------- */
  {
    slug: "spreadsheet-vs-custom-software",
    cluster: WEB_CLUSTER,
    title: "Spreadsheet vs custom software: when should a business switch?",
    metaTitle: "Spreadsheet vs custom software: when to switch",
    description: "The signs a business has outgrown Excel or Google Sheets, what to try before custom software, and when building your own system pays for itself.",
    published: "2026-11-27",
    modified: "2026-11-27",
    readTime: "7 min read",
    lead: "Keep the spreadsheet while one or two people use it, the data is mostly typed in once, and a mistake is cheap to fix. Switch to off the shelf software when a product already does the job, such as accounting or a point of sale. Build custom software when several people depend on the same sheet every day, the same data is typed into more than one place, mistakes cost real money, and no product fits how you work.",
    sections: [
      {
        ...section(
          "Why spreadsheets are the right start",
          "Excel and Google Sheets are the most successful business software ever made, for good reason. They cost little or nothing, everyone can use them, and you can change how they work in a minute without asking anyone. For a new process, a spreadsheet is the fastest way to find out what you actually need.",
          "The problem is not the spreadsheet. It is what happens when a sheet built for one person becomes the system a whole business runs on.",
        ),
      },
      {
        ...section(
          "Seven signs you have outgrown the spreadsheet",
          "One of these is normal. Three or more, every week, means the spreadsheet is now costing more than it saves.",
        ),
        bullets: [
          "Several people edit the same sheet, and someone has overwritten someone else's work.",
          "Nobody is sure which copy is the latest: \"stock FINAL v3\" exists.",
          "The same information is typed twice, into the sheet and into an invoice, a WhatsApp message or another sheet.",
          "A wrong formula or a pasted row has cost money: a wrong price, a missed payment, stock that was not there.",
          "Only one person understands how it works, and the business stops when they travel.",
          "Staff can see figures they should not, such as takings or salaries, because a sheet has no real roles.",
          "Reports take hours at the end of each month because the data has to be cleaned before it can be added up.",
        ],
      },
      {
        ...section(
          "The three options compared",
          "There is a step between a spreadsheet and custom software, and it is often the right one.",
        ),
        table: {
          caption: "A spreadsheet, off the shelf software and custom software compared",
          headers: ["Question", "Spreadsheet", "Off the shelf software", "Custom software"],
          rows: [
            ["Cost to start", "Little or nothing", "A monthly or yearly subscription", "A build fee, then hosting"],
            ["Fits how you work", "Exactly, you built it", "You adapt to it", "Exactly, built for it"],
            ["Several people at once", "Fragile", "Yes, with roles", "Yes, with the roles you define"],
            ["Stops wrong data going in", "Only if someone sets up validation", "Yes, for what it covers", "Yes, every rule you need"],
            ["Talks to MoMo, WhatsApp, other systems", "No, or by hand", "Only the integrations it offers", "Whatever you need"],
            ["Audit trail of who changed what", "Limited", "Usually", "Yes, built in"],
            ["Who you depend on", "The person who built the sheet", "The vendor", "The developer, unless the code and documentation are handed over"],
          ],
        },
      },
      section(
        "Try off the shelf first",
        "If a product already does what your sheet does, use it. Accounting, payroll, a point of sale, a CRM and booking systems are all solved problems, and a subscription costs far less than building the same thing. Configure it properly, move your data in once, and retire the sheet.",
        "Off the shelf stops working when you bend your business around the software: workarounds in a second spreadsheet, a step done by hand because the product cannot do it, or three products that do not share data. That is the point to consider building, and our older post on [when to build custom software](/blog/when-to-build-custom-software) sets out the full test.",
      ),
      {
        ...section(
          "Worked example: MPOS",
          "MPOS, our own point of sale, bookings and stock system, exists because the shops, salons and pharmacies it serves were running on the pattern above: a notebook or a sheet for stock, a separate record of MoMo payments, and tax worked out by hand at the end of the month.",
          "It replaces each of those with something a spreadsheet cannot do safely. Every person signs in with a role, so cashiers sell and only the owner sees the money. Each MoMo transaction ID is recorded for a monthly check against the statement. VAT, NHIL and GETFund are worked out on every receipt. And the till keeps selling when the network drops, then uploads when it returns, which no shared sheet does.",
        ),
        image: {
          src: "/work/manuelpos.webp",
          alt: "MPOS, the point of sale, bookings and stock system for Ghanaian businesses, built and run by Manuel Technologies",
          width: 1200,
          height: 750,
          caption: "MPOS, our own point of sale and stock system for Ghanaian businesses. [See the project](/work/manuelpos).",
          href: "/work/manuelpos",
        },
      },
      section(
        "Start with the one process that hurts",
        "Custom software does not have to replace every sheet at once. The best first build takes the single process that costs the most, usually the one with money in it, and turns it into a small system with proper roles, validation and a record of changes. The rest of the sheets carry on until the evidence says the next one is worth it.",
        "Before any build, write down the steps the sheet handles today, who touches it, and what went wrong in the last three months. That list is the brief, and it is what lets a developer give you a fixed price.",
      ),
      section(
        "Getting help",
        "We build focused business systems that replace the spreadsheet a business has outgrown, and we hand over the code and documentation so you are not tied to us. Send us the sheet you are worried about on our [custom software page](/build/custom-software), and we will tell you plainly whether it needs a product, a build, or just a better spreadsheet.",
      ),
    ],
    conclusion: "A spreadsheet is the right start and the wrong system for a growing team. Move to off the shelf software when a product fits, and build custom software when several people rely on the same data daily, mistakes cost money, and no product fits how you work. Start with the one process that hurts most.",
    faqs: [
      faq("When should a business stop using Excel?", "When several people depend on the same sheet every day, data is typed into more than one place, and mistakes have started to cost money. One person keeping their own records in Excel is fine indefinitely."),
      faq("Is Google Sheets better than Excel for a team?", "For several people editing at once, Google Sheets is usually easier, because everyone works on the same live copy. Neither gives you real roles, so staff who can open the sheet can usually see all of it."),
      faq("Is custom software expensive?", "More than a subscription, less than many expect when it is kept to one process. The right comparison is the build cost against what the spreadsheet costs each year in staff time and mistakes."),
      faq("Can custom software import my existing spreadsheets?", "Yes. Moving the existing data in is a normal part of the build, and cleaning it at the same time is often one of the most valuable steps."),
      faq("What if the developer disappears?", "Insist on owning the code, the hosting account and the documentation from day one. Our terms hand all three over when the final payment clears."),
    ],
    sources: [SOURCES.mpos, SOURCES.terms],
    serviceHref: "/build/custom-software",
    heroImage: {
      src: "/blog/spreadsheet-vs-custom-software.webp",
      alt: "A man in a checked shirt working on a laptop at a wooden table, a printer and papers beside him",
      width: 1200,
      height: 750,
      caption: "Photo by LinkedIn Sales Solutions on [Unsplash](https://unsplash.com/photos/c-xZktTrmJ0). Our own system, MPOS, is shown further down.",
      href: "https://unsplash.com/photos/c-xZktTrmJ0",
    },
  },

  /* ---------------------------------------------------------------------
     Link building. Day 3, 27 November 2026. Evidence is our own research
     benchmarks, described as what we publish. Never claim links earned.
     --------------------------------------------------------------------- */
  {
    slug: "guest-posts-vs-digital-pr-vs-directories",
    cluster: "Search and GEO",
    title: "Guest posts vs digital PR vs directories: which links are worth it?",
    metaTitle: "Guest posts vs digital PR vs directories for links",
    description: "Which kinds of backlinks help a business rank, which ones Google treats as spam, and where a Ghanaian business should spend its link building effort.",
    published: "2026-11-27",
    modified: "2026-11-27",
    readTime: "7 min read",
    lead: "Spend most of your effort on digital PR: publishing something genuinely useful, such as original data or a free tool, and telling journalists and industry sites about it. Use directories only for the few that customers actually use, such as Google Business Profile and your trade association, and treat them as listings, not ranking tricks. Write guest posts only for audiences you want to reach, never to buy keyword links, because Google's own spam policy names links with optimised anchor text in guest posts.",
    sections: [
      {
        ...section(
          "Why links still matter, and which ones",
          "Google finds new pages largely by following links, and its own guide to its ranking systems says it uses how pages link to each other to work out what they are about and which are most helpful. PageRank, one of those systems, has been part of Google since it launched.",
          "Not all links are equal. A single link from a respected news site or industry body in your field is worth more than hundreds from directories nobody visits. And some links count against you: Google's spam policies treat links built to manipulate rankings as link spam.",
        ),
      },
      {
        ...section(
          "The three approaches compared",
          "Each approach has a place. The question is what you get for the effort, and the risk you take on.",
        ),
        table: {
          caption: "Guest posts, digital PR and directories compared",
          headers: ["Question", "Guest posts", "Digital PR", "Directories"],
          rows: [
            ["What it is", "Writing an article for someone else's site", "Publishing something newsworthy and pitching it", "Listing the business on directory sites"],
            ["Link quality", "Varies widely", "Highest: news, industry and education sites", "Mostly low"],
            ["Spam risk", "High when done for keyword links", "Low, the links are given freely", "High for paid or bulk directories"],
            ["Effort", "One article per link", "A large piece of work, then many links from it", "Low"],
            ["Brings customers directly", "Sometimes, if the audience fits", "Yes, through coverage", "Only the directories customers use"],
            ["Lasts", "As long as the article stays up", "Years, if the asset stays useful", "Until the directory goes away"],
          ],
        },
      },
      section(
        "Guest posts: for an audience, not for a link",
        "Google's spam policy lists links with optimised anchor text in guest posts as an example of link spam. A guest post written to place \"best accountant in Accra\" as a link on a blog with no real readers is exactly that, and a site full of them risks being ignored or penalised.",
        "A guest post is still worth writing when the site's readers are your customers. An article for a trade association's newsletter or a respected industry publication puts you in front of the right people, and if the site adds a link, it is a natural one. Google also asks that sponsored links be marked with rel=\"sponsored\" or rel=\"nofollow\", so a site that sells guest posts with followed links is one to avoid.",
      ),
      section(
        "Directories: a handful, chosen by customers",
        "The directories that matter are the ones your customers actually search. For almost every local business that starts with Google Business Profile, which is what appears in Google Maps. After that: your professional body or trade association, the main local business directories, and any industry listing your buyers use.",
        "Keep the name, address and phone number identical on every one, because inconsistent details confuse both customers and search engines. Skip anything that offers hundreds of directory links for a fee. Those links carry almost no value and are the kind Google's spam team targets.",
      ),
      {
        ...section(
          "Digital PR: give people something worth linking to",
          "Journalists, bloggers and industry sites link to things that help their readers: original data, a useful tool, an expert answer. Make one of those, then tell the people who write about your field. One good asset can earn links for years, because people keep finding and citing it.",
          "This is how we build our own. Our [research pages](/research) benchmark the websites of Ghanaian law firms, private hospitals, private schools and real estate firms, measured by us, with the method published. Our [free tools](/free-tools), such as the payment gateway fee calculator, answer questions people ask every day. Both are made to be useful enough that a writer would cite them.",
        ),
        bullets: [
          "Original data: a survey, a benchmark or prices you collect that nobody else publishes.",
          "A free tool or calculator that answers a real question in your field.",
          "An expert answer to a current story, sent quickly to the journalist covering it.",
          "A clear guide that becomes the reference other sites point to.",
        ],
      },
      section(
        "What to do this quarter",
        "Claim and complete Google Business Profile. Add the business to your trade association and two or three directories customers use, with identical details. Then put the rest of the effort into one useful asset in your field, and spend a week telling the right people about it.",
        "We plan and build link earning assets, from research to free tools, and handle the outreach. See our [link building service](/grow/link-building), or tell us your field and we will suggest the asset we would build first.",
      ),
    ],
    conclusion: "Digital PR earns the links that matter, from sites people trust, by giving them something worth citing. Directories are for being found where customers look, not for ranking. Guest posts are for reaching an audience, and become spam the moment they exist only to place a keyword link.",
    faqs: [
      faq("Are guest posts bad for SEO?", "Not in themselves. Guest posts written mainly to place links with optimised anchor text are named in Google's spam policy as link spam. A guest post written for a real audience, with a natural or no link, is fine."),
      faq("Do directory links help SEO?", "A few do, mainly as listings customers use, such as Google Business Profile and trade associations. Bulk or paid directory links carry little value and can count as link spam."),
      faq("What is digital PR?", "Earning coverage and links by publishing something newsworthy or useful, such as original data or a free tool, and pitching it to journalists and industry sites. The links are given freely, which is why they are the most valuable kind."),
      faq("Should I buy backlinks?", "No. Google's spam policies treat buying or selling links that pass ranking credit as link spam. Paid placements should be marked rel=\"sponsored\", which means they do not pass ranking credit anyway."),
      faq("How many backlinks does my business need?", "There is no number. A handful of links from respected sites in your field is worth more than hundreds from irrelevant ones. Focus on whether each link would bring you a customer on its own."),
    ],
    sources: [SOURCES.spamPolicies, SOURCES.qualifyLinks, SOURCES.rankingSystems, SOURCES.howSearchWorks, SOURCES.businessProfile],
    serviceHref: "/grow/link-building",
    heroImage: {
      src: "/blog/guest-posts-vs-digital-pr-vs-directories.webp",
      alt: "A smiling young reporter in glasses holding a microphone on a residential street",
      width: 1200,
      height: 750,
      caption: "Photo by Iwaria Inc. on [Unsplash](https://unsplash.com/photos/1jsk7RhVg-U).",
      href: "https://unsplash.com/photos/1jsk7RhVg-U",
    },
  },

  /* ---------------------------------------------------------------------
     Systems and integrations. Day 4, 28 November 2026. Billing facts from
     Zapier's and Make's own help pages that day. Evidence: our own
     contact form pipeline and the Impresship quote form, stated only as
     PROJECTS in site.ts describes it.
     --------------------------------------------------------------------- */
  {
    slug: "zapier-vs-make-vs-custom-integration",
    cluster: WEB_CLUSTER,
    title: "Zapier vs Make vs a custom integration: which should connect your systems?",
    metaTitle: "Zapier vs Make vs a custom integration",
    description: "When to connect your business tools with Zapier, when with Make or n8n, and when a custom integration is cheaper and safer. How each bills, and where each breaks.",
    published: "2026-11-28",
    modified: "2026-11-28",
    readTime: "8 min read",
    lead: "Use Zapier when the tools you use are on its app list, the workflow is a straight line, and the volume is low: a form to a spreadsheet, a sale to an email. Use Make, or n8n if you want to host it yourself, when the workflow branches, loops over many items, or needs to be cheaper at volume. Build a custom integration when the data is sensitive, the volume is high enough that per task billing hurts, one of the systems has no ready made connector, such as a Ghanaian payment gateway or an older accounting system, or a failure would cost real money.",
    sections: [
      {
        ...section(
          "The three options in one paragraph each",
          "Zapier connects apps without code. A Zap starts with a trigger, such as a new form entry, and runs one or more actions, such as adding a row and sending an email. It bills by tasks: by its own definition, a task is any successful action, so a Zap with three action steps uses three tasks every time it runs.",
          "Make does the same job with a visual canvas, where a workflow, called a scenario, can branch, filter, loop and handle errors in ways that are easier to see. It bills in credits, which for most modules are based on the operations each run performs. n8n is a similar tool that you can also host on your own server, which keeps the data in your own infrastructure and removes per task billing, at the cost of running it yourself.",
          "A custom integration is code written for your systems: a small service that receives a webhook or polls an API, transforms the data, and writes it where it needs to go, with logging, retries and alerts built in. It costs more to start and nothing per run beyond hosting.",
        ),
      },
      {
        ...section(
          "How they compare on the things that decide it",
          "No column wins every row, so start from the workflow, not the tool.",
        ),
        table: {
          caption: "Zapier, Make or n8n, and a custom integration compared",
          headers: ["Question", "Zapier", "Make or n8n", "Custom integration"],
          rows: [
            ["Time to first working version", "Minutes to hours", "Hours", "Days"],
            ["Who can change it", "Anyone careful", "Someone comfortable with logic", "A developer"],
            ["How it bills", "Per task, each successful action", "Make: credits per operation. n8n: free to self host, or a plan", "Hosting only"],
            ["Branches, loops, many items", "Possible, gets expensive", "Strong", "Anything"],
            ["Apps with no ready connector", "Webhooks and HTTP steps", "HTTP modules, more flexible", "Anything with an API"],
            ["Where your data passes", "Zapier's servers", "Make's servers, or your own with n8n", "Your own servers"],
            ["When something fails", "Error emails, replay", "Error routes, replay", "Retries, logs and alerts you define"],
          ],
        },
      },
      {
        ...section(
          "When Zapier is right",
          "Zapier's strength is its app list and how quickly a non developer can make something work.",
        ),
        bullets: [
          "Both apps are on Zapier's list, with the trigger and action you need.",
          "The workflow is a straight line of a few steps.",
          "It runs tens or hundreds of times a month, not tens of thousands.",
          "A missed run is an inconvenience, not a loss of money.",
        ],
      },
      {
        ...section(
          "When Make or n8n is right",
          "Move to Make when the Zap has grown branches, filters and workarounds, or the task count has made the bill uncomfortable. Choose n8n when the data should stay on your own infrastructure and you have someone to look after the server.",
        ),
        bullets: [
          "The workflow has conditions: route a lead by region, skip duplicates, handle a failed payment differently.",
          "It processes lists, such as every order in a day or every row in a sheet.",
          "The volume makes per task billing expensive.",
          "You want the data to stay on your own server, which n8n allows when self hosted.",
        ],
      },
      {
        ...section(
          "When a custom integration is right",
          "Build it when the integration is part of how the business makes money, rather than a convenience.",
        ),
        bullets: [
          "Payments, invoices or stock move through it, and a silent failure costs money.",
          "One system has no connector, such as a Ghanaian payment gateway's webhooks, a government portal or an older accounting package.",
          "The data is personal or regulated, and you need to control where it goes and who can see it.",
          "Volume is high and steady, so a fixed hosting cost beats paying per task.",
          "You need a record of every message: what arrived, what was sent, what failed and why.",
        ],
      },
      {
        ...section(
          "Worked example: two integrations we run",
          "The contact form on this website is a small custom integration. A form sent here is validated on our server, checked for automated abuse, and delivered to our inbox through Resend, an email API, with the reply address set to the person who wrote, so answering the email answers the prospect. The same submission is recorded as a lead in Google Analytics and Meta. It is custom because it handles personal data and because a lost enquiry is lost money.",
          "For Impresship, a freight business shipping from Sharjah and Dubai to 54 African countries, we built a quote form that routes each request to both email and WhatsApp, so the sales team sees it where they actually work. Both are the kind of integration where Zapier would work on day one, and where owning the code pays off once the volume and the stakes grow.",
        ),
        image: {
          src: "/work/impressiful-logistics-home.webp",
          alt: "The Impresship website, with sea and air freight from Sharjah and Dubai to 54 African countries, built by Manuel Technologies",
          width: 1200,
          height: 750,
          caption: "Impresship, built by Manuel Technologies, with a quote form that routes to email and WhatsApp. [See the project](/work/impressiful-logistics).",
          href: "/work/impressiful-logistics",
        },
      },
      section(
        "A sensible path",
        "Start in Zapier or Make to prove the workflow is worth having. When it becomes something the business depends on, or the bill grows, rebuild that one workflow as a custom integration with logging and alerts. The automation tool did its job: it showed you exactly what the integration needs to do.",
        "Tell us which systems need to talk on our [systems and integrations page](/build/systems-integrations), and we will say plainly whether a Zap will do, or whether it is time to own it.",
      ),
    ],
    conclusion: "Zapier suits simple, low volume workflows between apps on its list. Make and n8n suit workflows with branches, lists and volume, and n8n can keep data on your own server. A custom integration suits anything that moves money, handles personal data, or connects a system with no ready connector. Prove the workflow in a tool, then own the ones the business depends on.",
    faqs: [
      faq("Is Make cheaper than Zapier?", "Often, for workflows with many steps or high volume, because the two bill differently: Zapier per successful action, Make in credits based on operations. Compare on your own workflow using both pricing pages, since both change their plans."),
      faq("What is the difference between Zapier and n8n?", "Both connect apps without much code. Zapier is hosted only and bills per task. n8n can be hosted on your own server, which keeps data in your infrastructure and removes per task charges, but someone has to run and update it."),
      faq("Can Zapier connect to Paystack or Hubtel?", "Check Zapier's app list for a current connector. Where none exists, Zapier's webhook and HTTP steps can receive a gateway's webhooks or call its API, though at that point a small custom integration is often more reliable."),
      faq("When is a custom integration worth the cost?", "When the workflow moves money or personal data, when a failure would cost more than the build, when a system has no connector, or when the volume makes per task billing expensive."),
      faq("Do I own a custom integration?", "You should. Insist on the code, the hosting account and the documentation being handed over, so the integration does not depend on one developer."),
    ],
    sources: [SOURCES.zapierTasks, SOURCES.zapierPricing, SOURCES.makeCredits, SOURCES.n8nHosting, SOURCES.n8nLicence],
    serviceHref: "/build/systems-integrations",
    heroImage: {
      src: "/blog/zapier-vs-make-vs-custom-integration.webp",
      alt: "Two developers reading code together on a laptop and a monitor in a shared office",
      width: 1200,
      height: 750,
      caption: "Photo by X (@disruptxn) on [Unsplash](https://unsplash.com/photos/kwzWjTnDPLk). Our own work, Impresship, is shown further down.",
      href: "https://unsplash.com/photos/kwzWjTnDPLk",
    },
  },

  /* ---------------------------------------------------------------------
     Content and branding. Day 4, 28 November 2026. Evidence is our own
     brand system as recorded in CLAUDE.md section 3, stated as fact.
     --------------------------------------------------------------------- */
  {
    slug: "logo-vs-brand-identity",
    cluster: "Proof and planning",
    title: "Logo vs brand identity: what does your business actually need?",
    metaTitle: "Logo vs brand identity: what your business needs",
    description: "A logo is one mark; a brand identity is the system around it. What each includes, which one a business needs at each stage, and what to ask a designer for.",
    published: "2026-11-28",
    modified: "2026-11-28",
    readTime: "7 min read",
    lead: "A new business needs a good logo and three decisions made once: its colours, its typefaces and how it writes. That is a small brand identity, and it is enough. A full identity system, with rules for every format, is worth paying for when several people or suppliers produce material for you, such as staff, printers, a web developer and a social media manager, and things have started to look inconsistent.",
    sections: [
      {
        ...section(
          "The difference in one paragraph each",
          "A logo is a mark: a symbol, a wordmark, or both. It identifies the business on a sign, a receipt, a profile picture or a van. On its own, it says almost nothing about how anything else should look.",
          "A brand identity is the system the logo sits in. It decides which colours the business uses and what each is for, which typefaces, how photos look, how the business writes, and how all of it is applied on a website, a flyer, a WhatsApp catalogue and a shop front. Its purpose is that anything you produce is recognisably yours, whoever made it.",
        ),
      },
      {
        ...section(
          "What each one includes",
          "Ask a designer which column a quote covers. Two quotes with the same price can deliver very different things.",
        ),
        table: {
          caption: "A logo, a starter identity and a full identity system compared",
          headers: ["Included", "Logo only", "Starter identity", "Full identity system"],
          rows: [
            ["The mark, in colour, one colour and reversed", "Usually", "Yes", "Yes"],
            ["Files for print, web and social", "Sometimes", "Yes", "Yes"],
            ["Colour palette with the job of each colour", "No", "Yes", "Yes"],
            ["Typefaces for headings and text", "No", "Yes", "Yes"],
            ["How the business writes: tone and words to avoid", "No", "A short page", "A full guide"],
            ["Photo and illustration style", "No", "Brief notes", "Yes, with examples"],
            ["Templates: social posts, letterhead, flyers", "No", "A few", "A full set"],
            ["Rules for using the mark: space, size, what not to do", "No", "Brief", "Yes"],
          ],
        },
      },
      {
        ...section(
          "What a logo has to survive",
          "A logo is not judged on a large screen in a presentation. It is judged at the size of a WhatsApp profile picture, printed in one colour on a receipt, and embroidered on a shirt. Test it there before approving it.",
        ),
        bullets: [
          "Small: still readable as a profile picture and a browser tab icon.",
          "One colour: still works in black only, and white on a dark background.",
          "Square: fits a square crop for social profiles without losing the name.",
          "Search: Google asks that the logo in a site's Organization markup be at least 112 by 112 pixels and look right on a plain white background.",
        ],
      },
      {
        ...section(
          "Worked example: our own identity",
          "Our own identity is deliberately small, and every part of it has a rule. The mark is an MT monogram drawn as an inline SVG, never stretched, outlined or shadowed. The tagline, Build. Grow. Scale., is always written with full stops, in that order.",
          "The colours each have one job. Purple is the action colour: the mark, links and every button. Teal belongs to the Grow services, amber to Scale, and pink to proof, such as free tools and research. So a colour on our pages always means something, and nobody has to guess which to use. Every text colour is checked against the 4.5 to 1 contrast ratio the WCAG accessibility guidelines set for normal text, so the identity never makes the site harder to read.",
          "We also wrote down how we write: British spelling, no jargon where a plain word works, numbers instead of adjectives, and a short list of banned words. That page does more to keep the brand consistent than the logo does.",
        ),
      },
      section(
        "Which one you need, by stage",
        "Starting out: a strong logo and a starter identity. Decide the colours, the two typefaces and a few writing rules once, and use them everywhere. Spending more before you know your customers is usually wasted, because the brand will change once you do.",
        "Growing: when staff, printers, a web developer and a social media manager all produce material, and the results no longer match, a full identity system pays for itself by removing the guesswork. Rebranding: only when the business has genuinely changed, such as a new market, a merger or a name that no longer fits. A new logo on the same business rarely changes anything a customer notices.",
      ),
      section(
        "What to ask a designer for",
        "Ask for the mark in colour, one colour and reversed, as vector files and as images sized for web and social. Ask for the palette with exact colour values and the job of each colour, the typefaces with their licences, and a one or two page guide. Make sure you own the files and the rights to the design when the final payment is made.",
        "We design identities and the websites, templates and content that carry them. See our [content and branding service](/grow/content-branding), or tell us where your business is and we will say which of the three it needs now.",
      ),
    ],
    conclusion: "A logo is a mark; a brand identity is the system that makes everything you produce look like you. Start with a good logo and a small identity: colours with jobs, two typefaces and writing rules. Invest in a full system when several people produce material for you and it no longer matches.",
    faqs: [
      faq("Is a logo the same as a brand?", "No. A logo is the mark. A brand identity is the system of colours, type, imagery and voice around it, and the brand itself is what customers think of you, which the identity helps shape."),
      faq("Does a small business need a brand identity?", "It needs a small one: the logo, a palette, two typefaces and a few writing rules, decided once. A full identity system can wait until several people are producing material for the business."),
      faq("What files should I get from a logo designer?", "Vector files, such as SVG or PDF, plus PNG or WebP images for web and social, in colour, one colour and reversed. Also the exact colour values and the names of the typefaces, with their licences."),
      faq("When should a business rebrand?", "When the business has genuinely changed, such as a new market, a merger or a name that no longer fits. A rebrand on an unchanged business rarely changes what customers notice."),
      faq("What size should my logo be for Google?", "For Organization structured data, Google asks for a logo image of at least 112 by 112 pixels that looks right on a plain white background."),
    ],
    sources: [SOURCES.googleLogo, SOURCES.wcagContrast],
    serviceHref: "/grow/content-branding",
    heroImage: {
      src: "/blog/logo-vs-brand-identity.webp",
      alt: "A designer working on a layout in Photoshop on a laptop",
      width: 1200,
      height: 750,
      caption: "Photo by Timothy Exodus on [Unsplash](https://unsplash.com/photos/P-t_ABQlPxY).",
      href: "https://unsplash.com/photos/P-t_ABQlPxY",
    },
  },
  /* ---------------------------------------------------------------------
     Web design. Day 5, 30 November 2026. Evidence is Cangaf, a site
     designed around who it serves, with counts from its /work record.
     --------------------------------------------------------------------- */
  {
    slug: "template-vs-custom-website-design",
    cluster: WEB_CLUSTER,
    title: "Template vs custom website design: which does your business need?",
    metaTitle: "Template vs custom website design for a business",
    description: "When a website template is the right call, when a custom design pays for itself, and the hidden costs of each. With a worked example and a checklist for choosing.",
    published: "2026-11-30",
    modified: "2026-11-30",
    readTime: "7 min read",
    lead: "Use a template when the site is small, your offer is simple, and getting online this month matters more than standing out. Choose a custom design when the website has to sell for you: when customers compare you with competitors online, when different customers need different paths, or when the site needs features no template has. Most businesses that outgrow a template do so because the content no longer fits the layout, not because the template looked bad.",
    sections: [
      {
        ...section(
          "The difference in one paragraph each",
          "A template is a ready made design, bought or included with a website builder, that you fill with your own words and photos. The layout, the page types and most of the styling were decided by someone who has never met your customers. That is why it is fast and cheap.",
          "A custom design starts from your business instead. A designer decides which pages exist, what each one has to make a visitor do, and how the site looks, before anything is built. It costs more and takes longer, because those decisions are the work.",
        ),
      },
      {
        ...section(
          "How they compare on the things that decide it",
          "No column wins every row. The right one depends on what the site has to do for the business.",
        ),
        table: {
          caption: "A website template and a custom design compared",
          headers: ["Question", "Template", "Custom design"],
          rows: [
            ["Time to launch", "Days to a few weeks", "Several weeks, depending on size"],
            ["Upfront cost", "Low", "Higher, because the design is made for you"],
            ["Looks like competitors", "Often, since many businesses buy the same template", "No"],
            ["Pages built around your customers", "Only if they fit the template's page types", "Yes, decided first"],
            ["Speed and Core Web Vitals", "Depends on the template, and many load features you never use", "Built to a target from the start"],
            ["Accessibility, such as text contrast", "Varies, and colour changes can break it", "Checked as part of the design"],
            ["Adding a feature later", "Limited to what the template and its plugins allow", "Designed in when needed"],
            ["Who owns the design", "You licence it; others can buy the same one", "You, once paid for"],
          ],
        },
      },
      {
        ...section(
          "When a template is the right answer",
          "A template is a sensible start for a new business that needs to be findable and look credible, and whose customers mostly arrive by referral or WhatsApp. Spending heavily on design before you know what customers ask about is often wasted, because the site will change once you do.",
        ),
        bullets: [
          "The site is five pages or fewer: home, services, about, contact, and perhaps a gallery.",
          "Customers already know you before they visit, so the site confirms rather than persuades.",
          "You need to be online within weeks, on a small budget.",
          "You choose a template that is fast and readable, and you change its colours with care.",
        ],
      },
      {
        ...section(
          "When a custom design pays for itself",
          "A custom design earns its cost when the website is where customers decide whether to contact you. That is usually true once people find you through Google or adverts rather than through people they know.",
        ),
        bullets: [
          "Different customers need different paths, such as landlords and taxi drivers looking for the same accountant.",
          "You compete online with businesses that look alike, and need visitors to remember you.",
          "The site needs real features: calculators, booking, quotes, a catalogue or payments.",
          "Speed matters, because a slow page loses visitors on mobile data before it loads.",
          "Your template's layout no longer fits your content, and every new page is a workaround.",
        ],
      },
      {
        ...section(
          "Worked example: Cangaf",
          "Cangaf is an accountancy practice in Bolton. A template would have given it a home page, a services page and a contact page, and every client would have had to work out for themselves whether the firm was for them. We rebuilt the site around who the practice serves instead.",
          "It has nine pages by client type, from landlords to taxi drivers, thirteen local area pages, eight working tax calculators, a tax glossary and a library of over three hundred articles. Each client type page speaks to one kind of customer and leads to the contact form. No template has that structure, because it comes from knowing the business, not from a theme shop.",
        ),
        image: {
          src: "/work/cangaf.webp",
          alt: "The Cangaf accountancy website, with pages for each type of client, rebuilt by Manuel Technologies",
          width: 1200,
          height: 750,
          caption: "Cangaf, rebuilt by Manuel Technologies around the clients it serves. [See the project](/work/cangaf).",
          href: "/work/cangaf",
        },
      },
      {
        ...section(
          "The hidden costs of each",
          "A template's price is rarely its full cost. Many are built to demo every feature, so they load sliders, animations and scripts the business never uses, and the site is slow on a phone. Google's Core Web Vitals, which measure loading, responsiveness and visual stability, set the bar for a good experience at a Largest Contentful Paint of 2.5 seconds or less. A heavy template can miss that before you add a single photo.",
          "A custom design's hidden cost is the opposite risk: paying for design that was never tied to a goal. Ask what each page is for and what the visitor should do next. If the designer cannot answer, the design is decoration, and a good template would have done as well.",
        ),
      },
      section(
        "How to choose",
        "Start from the job the website has to do. If it only needs to confirm you exist and show how to reach you, a fast, well chosen template is enough. If it has to win customers who are comparing you with others, or needs features a template cannot hold, pay for the design.",
        "We design custom sites and also tell clients when a template will do. See our [web design service](/build/web-design), or send us your current site and we will say which one your business needs now.",
      ),
    ],
    conclusion: "A template suits a small, simple site that needs to be online quickly and cheaply. A custom design suits a site that has to persuade, serve different customers, or carry real features, and it should be tied to a goal on every page. Whichever you choose, check its speed on a phone and its text contrast before you launch.",
    faqs: [
      faq("Is a website template bad for SEO?", "Not by itself. Google ranks pages on their content and experience, not on whether a template was used. A template becomes a problem when it is slow, when its structure does not fit your content, or when it is hard to add the pages people search for."),
      faq("How much more does a custom website design cost than a template?", "It depends on the number of pages and features. Our published price bands for websites in Ghana are on our pricing page, and a template build sits at the lower end."),
      faq("Can I start with a template and go custom later?", "Yes, and it is often sensible. Keep your content, your domain and your page addresses, so the move to a custom design does not lose what the old site had earned in search."),
      faq("Will other businesses have the same template as me?", "Usually. A template is licensed to anyone who buys it, so competitors may use the same layout with different colours."),
      faq("What should a web designer give me before building?", "A list of pages with the purpose of each, a layout for the key pages on mobile and desktop, and the colours and typefaces with their contrast checked."),
    ],
    sources: [SOURCES.webVitals, SOURCES.wcagContrast, SOURCES.rankingSystems],
    serviceHref: "/build/web-design",
    heroImage: {
      src: "/blog/template-vs-custom-website-design.webp",
      alt: "A woman working on a laptop while checking her phone at a table by a window",
      width: 1200,
      height: 750,
      caption: "Photo by Christina @ wocintechchat.com on [Unsplash](https://unsplash.com/photos/LDap559l-MU). Our own work, Cangaf, is shown further down.",
      href: "https://unsplash.com/photos/LDap559l-MU",
    },
  },

  /* ---------------------------------------------------------------------
     Technical SEO. Day 5, 30 November 2026. Platform facts from Shopify,
     WooCommerce and WordPress documentation. Evidence is Impressiful's
     catalogue; its platform is not named because it is not recorded.
     --------------------------------------------------------------------- */
  {
    slug: "shopify-vs-woocommerce-seo",
    cluster: "Search and GEO",
    title: "Shopify vs WooCommerce for SEO: which ranks better?",
    metaTitle: "Shopify vs WooCommerce for SEO, compared",
    description: "Neither platform ranks a store by itself. How Shopify and WooCommerce differ on URLs, sitemaps, robots.txt, speed and payments in Ghana, and which suits which store.",
    published: "2026-11-30",
    modified: "2026-11-30",
    readTime: "8 min read",
    lead: "Neither Shopify nor WooCommerce ranks a store better on its own. Both produce pages Google can crawl and index, and both generate a sitemap. The difference is control. Shopify fixes the shape of your URLs and handles hosting for you. WooCommerce lets you change almost everything, including the parts that can break. For a store selling from Ghana, payments often decide it before SEO does: Shopify Payments is not offered in any African country, while WooCommerce has a Paystack plugin listed on WordPress.org.",
    sections: [
      {
        ...section(
          "The two platforms in one paragraph each",
          "Shopify is a hosted store builder. You pay a monthly plan, Shopify runs the servers, and you design the store with a theme. The platform decides much of the technical structure, which removes work and also removes choices.",
          "WooCommerce is a free, open source plugin that turns a WordPress site into a store. You choose and pay for the hosting, and you can change the URL structure, the theme and the plugins. Its SEO is as good as the setup, which means it can be very good or quietly broken.",
        ),
      },
      {
        ...section(
          "How they compare on the things search engines see",
          "Each row below is checkable in the platform's own documentation, listed in the sources at the end of this article.",
        ),
        table: {
          caption: "Shopify and WooCommerce compared on technical SEO",
          headers: ["Question", "Shopify", "WooCommerce"],
          rows: [
            ["Sitemap", "Generated automatically and updated as products are added", "WordPress generates one at /wp-sitemap.xml since version 5.5, and SEO plugins can replace it"],
            ["Product and collection URLs", "Fixed paths: /products/ and /collections/", "Product and category bases set in Settings, Permalinks"],
            ["robots.txt", "Editable only through a robots.txt.liquid theme template", "Editable through WordPress, plugins or the server"],
            ["Redirects when a URL changes", "Created in the admin; only from URLs that no longer load", "Through a plugin or the server; changing permalinks breaks old links unless redirected"],
            ["Speed", "Hosting is handled; theme and apps decide the rest", "Depends on your hosting, theme and plugins"],
            ["Product structured data", "Usually in the theme", "Usually from WooCommerce or an SEO plugin"],
            ["Built in card payments in Ghana", "Shopify Payments is not available in any African country", "Paystack plugin available on WordPress.org"],
          ],
        },
      },
      {
        ...section(
          "Where Shopify is stronger",
          "Shopify is hard to break. The sitemap updates itself, the hosting is fast and maintained, and there are no plugin updates that can take the store down overnight. For a store owner without a developer, that reliability is worth more than control.",
        ),
        bullets: [
          "You want to run the store yourself without a developer on call.",
          "The catalogue is modest, and the fixed /products/ and /collections/ structure suits it.",
          "You sell mainly outside Ghana, in a country where Shopify Payments is available, or you have a third party gateway that works with Shopify.",
        ],
      },
      {
        ...section(
          "Where WooCommerce is stronger",
          "WooCommerce gives you control of everything Shopify fixes. You can shape URLs around how customers search, edit robots.txt directly, and pair the store with a full WordPress blog. The cost is that someone has to look after hosting, updates and plugins.",
        ),
        bullets: [
          "You need URLs and category structures that match how people search in your market.",
          "Content matters as much as products: guides, comparisons and a blog that link into categories.",
          "You need Mobile Money or card payments through a Ghanaian gateway such as Paystack.",
          "You have a developer, or a care plan, to keep WordPress, WooCommerce and plugins updated and the site fast.",
        ],
      },
      {
        ...section(
          "What actually ranks a store",
          "The platform is the smaller decision. What decides whether a store ranks is the same on both: category pages written for the way people search, product pages with unique descriptions instead of the manufacturer's text, fast pages on a phone, Product structured data so Google can show price and availability, and clean redirects whenever a URL changes.",
          "Google's Product structured data supports two kinds of result: product snippets, for pages where people cannot buy directly, and merchant listings, for pages where they can. Both platforms can output it, but themes and plugins differ, so check a product page in Google's Rich Results Test before launch.",
        ),
      },
      {
        ...section(
          "Worked example: a catalogue of over 1,000 products",
          "Impressiful sells custom branded merchandise across more than 1,000 configurable products in 21 categories, with pricing in several currencies. At that scale the platform choice matters less than the structure: every category needs a page that can rank on its own, every product needs a single canonical address, and the sitemap must list every product without listing the duplicates that filters and variants create.",
          "Technical SEO was part of the engagement, and the order matters on either platform: make those decisions before products are loaded, not after launch when Search Console starts reporting duplicates.",
        ),
        image: {
          src: "/work/impressiful-home.webp",
          alt: "The Impressiful online store, a catalogue of over 1,000 configurable branded products, built by Manuel Technologies",
          width: 1600,
          height: 1000,
          caption: "Impressiful, a catalogue of over 1,000 products in 21 categories, built by Manuel Technologies with technical SEO. [See the project](/work/impressiful).",
          href: "/work/impressiful",
        },
      },
      section(
        "How to choose",
        "If you will run the store alone, sell mostly abroad, and value reliability over control, choose Shopify and spend your effort on category and product content. If you sell in Ghana, need Mobile Money, or want URLs and content shaped around search, choose WooCommerce and budget for someone to keep it fast and updated.",
        "We audit and fix technical SEO on both. See our [technical SEO service](/grow/technical-seo), or send us your store and we will say what is holding it back.",
      ),
    ],
    conclusion: "Shopify and WooCommerce can both rank well, because what ranks a store is its category pages, product content, speed, structured data and redirects. Shopify trades control for reliability, with fixed URL paths and managed hosting. WooCommerce trades reliability for control, and suits Ghanaian stores that need local payments. Choose on payments and who will maintain it, then do the SEO work either way.",
    faqs: [
      faq("Is Shopify or WooCommerce better for SEO?", "Neither is better by itself. Shopify is harder to break but fixes your URL paths. WooCommerce gives full control but depends on your hosting and plugins. The store's content, speed and structure decide rankings on both."),
      faq("Can I change Shopify's /products/ and /collections/ URLs?", "No. They are fixed Shopify paths. You choose the part after them, the handle, for each product and collection."),
      faq("Does Shopify work in Ghana?", "You can run a Shopify store from Ghana, but Shopify Payments is not available in any African country, so you need a third party payment provider. Check that your provider supports Shopify and Mobile Money before you choose."),
      faq("Does WooCommerce create a sitemap?", "WordPress has generated a sitemap at /wp-sitemap.xml since version 5.5, which covers WooCommerce products. SEO plugins often replace it with their own."),
      faq("Will moving from WooCommerce to Shopify hurt my rankings?", "It can, because your URLs change. Map every old product and category address to its new one and set up redirects before switching, then watch Search Console for errors."),
    ],
    sources: [SOURCES.shopifySitemap, SOURCES.shopifyRobots, SOURCES.shopifyRedirects, SOURCES.shopifyPayments, SOURCES.wooPermalinks, SOURCES.wpSitemaps, SOURCES.paystackWoo, SOURCES.productData],
    serviceHref: "/grow/technical-seo",
    heroImage: {
      src: "/blog/shopify-vs-woocommerce-seo.webp",
      alt: "A shopkeeper seated behind a counter of bracelets, carvings and clothing in a crafts shop",
      width: 1200,
      height: 750,
      caption: "Photo by Payam Moin Afshari on [Unsplash](https://unsplash.com/photos/P1I-0jnT3cE). Our own work, Impressiful, is shown further down.",
      href: "https://unsplash.com/photos/P1I-0jnT3cE",
    },
  },
  /* ---------------------------------------------------------------------
     AI agents. Day 6, 2 December 2026. No client AI assistant is on /work,
     so the evidence is a diagram of how one is scoped, and the post says
     so rather than implying a delivered project. OpenAI facts from its
     own help centre and privacy page, checked that day.
     --------------------------------------------------------------------- */
  {
    slug: "chatgpt-vs-custom-ai-assistant",
    cluster: "AI and automation",
    title: "ChatGPT vs a custom AI assistant: which does your business need?",
    metaTitle: "ChatGPT vs a custom AI assistant for a business",
    description: "When staff using ChatGPT is enough, when a business needs its own AI assistant connected to its systems, and what to check about data before either.",
    published: "2026-12-02",
    modified: "2026-12-02",
    readTime: "8 min read",
    lead: "Give staff a business ChatGPT plan when the job is drafting, summarising and answering general questions, and a person checks every result before it goes anywhere. Build a custom AI assistant when the answers must come from your own records, when customers will talk to it directly, or when it has to take actions in your systems, such as checking an order or booking an appointment. The deciding question is not which model is smarter. It is whether the assistant needs your data and your systems to be useful.",
    sections: [
      {
        ...section(
          "The difference in one paragraph each",
          "ChatGPT is a general assistant. Staff type a question or paste a document, and it drafts, summarises, translates or explains. It knows a great deal in general and nothing about your customers, your stock or your prices unless someone pastes them in. It acts only inside the chat window.",
          "A custom AI assistant is software built around a model for one job in your business. It reads from your own records, such as a product list, a policy document or an order system, answers within limits you set, and can take specific actions through tools you approve. It lives where the work happens: on your website, in WhatsApp or inside an internal system.",
        ),
      },
      {
        ...section(
          "How they compare on the things that decide it",
          "Neither wins every row. The right one depends on who will use it and what it needs to reach.",
        ),
        table: {
          caption: "ChatGPT and a custom AI assistant compared for a business",
          headers: ["Question", "ChatGPT (business plan)", "Custom AI assistant"],
          rows: [
            ["Ready to use", "Today", "After a build of weeks, not months, for a narrow job"],
            ["Knows your records", "Only what someone pastes or uploads", "Reads from your systems, kept current"],
            ["Who uses it", "Your staff", "Staff, customers, or both"],
            ["Takes actions in your systems", "No", "Yes, through tools you approve and log"],
            ["Answers limited to your rules", "Only as far as the prompt holds", "Enforced in the software, with a handover to a person"],
            ["Training on your data", "Not by default on OpenAI business plans and the API", "Depends on the model provider and contract you choose"],
            ["Cost", "Per user, per month", "Build cost, then hosting and usage"],
            ["Depends on one vendor's product decisions", "Yes", "Less, because the model can be swapped"],
          ],
        },
      },
      {
        ...section(
          "When ChatGPT is enough",
          "For most small businesses, the first useful AI is staff using a business plan well. Drafting a quote email, summarising a long supplier contract, turning notes into a proposal or writing product descriptions are all jobs where a person reads the result before it is used. That review is what makes a general assistant safe.",
        ),
        bullets: [
          "Staff are the only users, and a person checks every output.",
          "The work is writing, summarising, translating or brainstorming.",
          "No answer depends on live data such as stock levels, prices or order status.",
          "You use a business plan, not personal accounts, so company data is covered by business terms.",
        ],
      },
      {
        ...section(
          "When a custom assistant is worth building",
          "Build one when the assistant has to be right about your business, not just fluent. That usually means it must look things up and stay inside rules.",
        ),
        bullets: [
          "Customers will use it directly, on your website or WhatsApp, with no person checking each reply.",
          "Answers must come from your own data: today's prices, stock, policies, or a customer's order.",
          "It must act: create a booking, log a lead, check a payment, or open a support ticket.",
          "It handles personal data, and you need to control where that data goes and how long it is kept.",
          "The same question arrives hundreds of times a month, so a reliable answer saves real staff time.",
        ],
      },
      {
        ...section(
          "Custom GPTs: the middle option, and its risk",
          "OpenAI's custom GPTs let a business workspace give ChatGPT standing instructions, reference files and connections to outside services, which made them a popular halfway house. OpenAI's help centre now says it plans to retire custom GPTs and move creators to plugins, with standard retirement scheduled for 11 December 2026.",
          "That is the general risk of building on a vendor's product feature rather than on your own software: the vendor decides when it changes. It does not make ChatGPT a bad choice for staff. It does mean anything customer facing, or anything the business depends on, should be built so the model can be changed without rebuilding the assistant.",
        ),
      },
      {
        ...section(
          "How we scope a custom assistant",
          "We do not have a client AI assistant to show on our work page yet, so here is the method instead of a screenshot. Before choosing a model we write down the one job, the records it may read, the actions it may take, the questions it must refuse, and the point where it hands over to a person. Then we test it against real questions, including awkward ones, before anyone outside the business sees it.",
          "Most assistants that disappoint were given too wide a job. One that answers delivery questions from your order system, and passes everything else to a person, beats one that tries to do everything.",
        ),
      },
      section(
        "How to choose",
        "Start with a business ChatGPT plan for staff, and watch which questions they keep pasting the same data into. Those repeated questions are the specification for a custom assistant. If one of them is asked by customers, needs live data, or needs an action in your systems, that is the one to build.",
        "For workflows that do not need judgement at all, a fixed automation is cheaper still; we compare the two in [AI agent or fixed automation](/blog/ai-agent-or-fixed-automation). Or see our [AI agent development service](/scale/ai-agents) and tell us the question your team answers most often.",
      ),
    ],
    conclusion: "ChatGPT on a business plan suits staff work that a person checks: drafting, summarising and explaining. A custom AI assistant suits jobs that need your own data, face customers, or take actions in your systems, and it should be built so the model can be swapped. Use ChatGPT first, then build the assistant around the questions your team keeps answering.",
    faqs: [
      faq("Is it safe to put business data into ChatGPT?", "On OpenAI's business plans and API, OpenAI says it does not train its models on your business data by default. Personal accounts are different, so use a business workspace for company data, and keep sensitive personal data out unless your policy allows it."),
      faq("Can ChatGPT answer questions about my products and prices?", "Only from what you paste or upload, and only as current as that copy. A custom assistant reads from your systems, so it answers with today's prices and stock."),
      faq("Are custom GPTs being discontinued?", "OpenAI's help centre says it plans to retire custom GPTs and move creators to plugins, with standard retirement scheduled for 11 December 2026. Check the current help page before building on them."),
      faq("Can an AI assistant reply to customers on WhatsApp?", "Yes, a custom assistant can, connected through the WhatsApp Business Platform, with limits on what it answers and a handover to a person for anything outside them."),
      faq("How long does a custom AI assistant take to build?", "For one narrow job with clear data, weeks rather than months. Most of the time goes into defining the job, connecting the data and testing it against real questions."),
    ],
    sources: [SOURCES.openaiPrivacy, SOURCES.openaiGpts, SOURCES.whatsappBusiness],
    serviceHref: "/scale/ai-agents",
    heroImage: {
      src: "/blog/chatgpt-vs-custom-ai-assistant.webp",
      alt: "Two colleagues looking at a laptop screen together",
      width: 1200,
      height: 750,
      caption: "Photo by Ninthgrid on [Unsplash](https://unsplash.com/photos/KljeL88lgkk).",
      href: "https://unsplash.com/photos/KljeL88lgkk",
    },
  },

  /* ---------------------------------------------------------------------
     Analytics. Day 6, 2 December 2026. Evidence is our own measurement,
     as set up in src/lib/track.ts, and MPOS's reports, from lib/mpos.ts.
     --------------------------------------------------------------------- */
  {
    slug: "google-analytics-vs-looker-studio-vs-custom-dashboard",
    cluster: "Proof and planning",
    title: "Google Analytics vs Looker Studio vs a custom dashboard",
    metaTitle: "Google Analytics vs Looker Studio vs a custom dashboard",
    description: "What Google Analytics, Looker Studio and a custom dashboard each answer, when a business needs each one, and how to set up the first two properly before paying for the third.",
    published: "2026-12-02",
    modified: "2026-12-02",
    readTime: "8 min read",
    lead: "Google Analytics measures what people do on your website. Looker Studio puts that data, and data from other sources such as Google Ads and Sheets, into one report someone can read. A custom dashboard is worth building when the numbers that matter live in your own systems, such as sales, stock or bookings, and need combining with live data and permissions no report tool handles well. Most businesses should set up the first two properly before paying for the third.",
    sections: [
      {
        ...section(
          "The three in one paragraph each",
          "Google Analytics records events on your website or app: a page view, a click, a form sent. You choose which events matter most and mark them as key events, so you can see how many people complete them and which channels brought those people.",
          "Looker Studio is Google's reporting tool. It connects to data sources, including Google Analytics, Google Ads and Google Sheets through Google's own connectors, and to many others through partner connectors, some of which charge. You build a report once and share a link that stays up to date.",
          "A custom dashboard is software built for your business. It reads from your own database or systems, such as a till, a booking system or an accounts package, calculates the figures the way your business defines them, and shows each person only what their role allows.",
        ),
      },
      {
        ...section(
          "How they compare on the things that decide it",
          "Each tool answers a different question. The mistake is expecting one to answer all three.",
        ),
        table: {
          caption: "Google Analytics, Looker Studio and a custom dashboard compared",
          headers: ["Question", "Google Analytics", "Looker Studio", "Custom dashboard"],
          rows: [
            ["Answers", "What visitors do on the website", "How several sources look side by side", "How the business is doing, from its own records"],
            ["Data from your till, stock or bookings", "No", "Only if exported to a supported source", "Yes, read directly"],
            ["Setup effort", "Tag the site and define key events", "Connect sources and build the report", "A build project"],
            ["Who sees what", "Property level access", "Shared by link or account", "Per role, down to single figures"],
            ["How long detailed data is kept", "Explorations limited by retention: 2 or 14 months on standard properties", "As long as the source keeps it", "As long as you decide"],
            ["Cost", "Free for standard properties", "Google's connectors are free; some partner connectors charge", "Build cost, then hosting"],
          ],
        },
      },
      {
        ...section(
          "When Google Analytics is enough",
          "If the question is where enquiries come from and which pages bring them, Google Analytics answers it, once it is set up to measure enquiries rather than just visits. Most accounts we look at count page views and nothing else.",
        ),
        bullets: [
          "Define the actions that matter, such as a form sent, a WhatsApp tap or a call tap, and mark them as key events.",
          "Use Google's recommended event names where one fits, because they unlock built in reports.",
          "Set data retention to 14 months rather than 2, so explorations can compare a full year.",
          "Look at it weekly, with one question: which pages and channels produced enquiries.",
        ],
      },
      {
        ...section(
          "When to add Looker Studio",
          "Add Looker Studio when the answer needs more than one source, or when someone who will never open Google Analytics needs to see the numbers. A single page showing enquiries by channel, ad spend from Google Ads and cost per enquiry is often the most useful report a small business has.",
        ),
        bullets: [
          "The owner or a manager wants a one page view without learning Google Analytics.",
          "You need website data next to ad spend, or next to a sheet of sales.",
          "The same report is rebuilt by hand every month in a spreadsheet.",
        ],
      },
      {
        ...section(
          "When a custom dashboard pays off",
          "Build one when the figures that run the business are in your own systems and nobody can see them without exporting and pasting. A report tool can display data; it cannot fix data that lives in five places with five definitions of a sale.",
        ),
        bullets: [
          "Sales, stock, bookings or payments live in your own systems, and someone reconciles them by hand.",
          "Different people must see different figures: a branch manager their branch, the owner everything.",
          "The numbers need to be current within minutes, not tomorrow.",
          "You need calculations the business defines, such as tax owed this month or commission per staff member.",
        ],
      },
      {
        ...section(
          "Worked example: what we measure, and what MPOS shows",
          "On this website, every enquiry action is sent to Google Analytics as its own event: a form sent, a newsletter sign up, a call tap and a WhatsApp tap. Each blog post's WhatsApp button records the post it came from, so we can see which articles bring conversations, not just readers. That is Google Analytics set up to answer a business question, at no cost.",
          "MPOS, our point of sale system, is the other end of the scale. Its owner reports are a custom dashboard: only the owner sees the reports and the money, branches are compared side by side, and VAT, NHIL and GETFund are worked out with a monthly breakdown for returns. None of that could come from Google Analytics, because the data is the business's own sales, not website visits.",
        ),
        image: {
          src: "/work/manuelpos.webp",
          alt: "MPOS, the point of sale, bookings and stock system with owner reports, built and run by Manuel Technologies",
          width: 1200,
          height: 750,
          caption: "MPOS, our own point of sale system, where reports are built in and visible only to the owner. [See the project](/work/manuelpos).",
          href: "/work/manuelpos",
        },
      },
      section(
        "How to choose",
        "Set up Google Analytics to measure enquiries first, because it is free and most businesses are not using it properly. Add a Looker Studio report when someone needs the numbers without the tool, or when ad spend and sales need to sit next to website data. Build a custom dashboard when the figures that run the business are in your own systems and reconciling them by hand is costing time or causing arguments.",
        "See our [business insights and analytics service](/scale/analytics), or tell us the one number you wish you could see every morning, and we will say which of the three gets you there.",
      ),
    ],
    conclusion: "Google Analytics measures your website, Looker Studio combines sources into a readable report, and a custom dashboard shows the business from its own records, with live data and per role access. Set up Google Analytics around enquiries first, add Looker Studio when the report needs more sources or a wider audience, and build a dashboard when your own systems hold the numbers that matter.",
    faqs: [
      faq("Is Looker Studio the same as Google Analytics?", "No. Google Analytics collects and reports website and app data. Looker Studio is a reporting tool that can display Google Analytics data alongside other sources such as Google Ads and Google Sheets."),
      faq("How long does Google Analytics keep data?", "On standard properties you can set user and event data retention to 2 or 14 months. Retention affects explorations and funnel reports, not standard aggregated reports. Set it to 14 months so you can compare a full year."),
      faq("What should a small business track in Google Analytics?", "The actions that lead to business: form sends, WhatsApp taps, call taps and purchases, marked as key events, plus which pages and channels produced them."),
      faq("Is Looker Studio free?", "Its Google connectors, such as Google Analytics, Google Ads and Google Sheets, are free to use. Some partner connectors charge, so check before relying on one."),
      faq("When is a custom dashboard worth the cost?", "When the important numbers live in your own systems, someone reconciles them by hand, different people need different views, or the figures must be current within minutes."),
    ],
    sources: [SOURCES.gaEvents, SOURCES.gaRetention, SOURCES.lookerSources, SOURCES.mpos],
    serviceHref: "/scale/analytics",
    heroImage: {
      src: "/blog/google-analytics-vs-looker-studio-vs-custom-dashboard.webp",
      alt: "A team meeting around a table with laptops in an office meeting room",
      width: 1200,
      height: 750,
      caption: "Photo by Christina @ wocintechchat.com on [Unsplash](https://unsplash.com/photos/rg1y72eKw6o). Our own work, MPOS, is shown further down.",
      href: "https://unsplash.com/photos/rg1y72eKw6o",
    },
  },
  /* ---------------------------------------------------------------------
     AI automations. Day 7, 3 December 2026. Complements
     whatsapp-business-automation-ghana, which covers the app and the
     platform; this one decides message by message. Rules from Meta's
     pricing documentation and the WhatsApp Business Messaging Policy.
     --------------------------------------------------------------------- */
  {
    slug: "whatsapp-chatbot-vs-human",
    cluster: "AI and automation",
    title: "WhatsApp chatbot vs a human: what should your business automate?",
    metaTitle: "WhatsApp chatbot vs a human: what to automate",
    description: "Which WhatsApp messages a chatbot should answer, which need a person, and how to hand over between them. Message by message, with the rules Meta sets.",
    published: "2026-12-03",
    modified: "2026-12-03",
    readTime: "7 min read",
    lead: "Automate the WhatsApp messages that have one correct answer: opening hours, prices from a list, order status, delivery areas, booking a slot. Keep a person on the ones that decide a sale or a relationship: negotiating, complaints, custom orders, and anyone who is upset. The best setups do both. The bot answers the routine questions instantly, collects the details, and hands the chat to a person with everything already written down.",
    sections: [
      {
        ...section(
          "The question is per message, not per business",
          "Businesses usually ask whether to get a chatbot. The better question is which messages it should handle. A clothing shop's WhatsApp might be half \"do you have this in size 12\" and \"how much is delivery to Kumasi\", which have one right answer each, and half customers deciding whether to trust a seller they have never met. The first half is where a bot saves hours. The second half is where it loses sales.",
          "Count a week of your own chats before deciding anything. Sort them into questions with one right answer, questions that need a decision, and people who are unhappy. The split tells you how much a bot can take.",
        ),
      },
      {
        ...section(
          "Message by message: bot or person",
          "This is the split we start clients from. Your own week of chats will move some rows.",
        ),
        table: {
          caption: "Which WhatsApp messages to automate and which to keep with a person",
          headers: ["Message", "Who should answer", "Why"],
          rows: [
            ["Opening hours, location, directions", "Bot", "One right answer, asked constantly"],
            ["Price of a listed item, delivery fee by area", "Bot", "Answered from your list, so always current"],
            ["Where is my order?", "Bot, if it can read your orders", "Only useful if it looks up the real status"],
            ["Booking or rescheduling a slot", "Bot", "Reads real availability and confirms instantly"],
            ["Collecting details for a quote", "Bot, then a person", "The bot gathers what you need; a person prices it"],
            ["Discounts and negotiation", "Person", "A judgement about the customer and the margin"],
            ["Custom or unusual orders", "Person", "No list holds the answer"],
            ["Complaints and refunds", "Person", "An upset customer handled by a bot usually gets angrier"],
          ],
        },
      },
      {
        ...section(
          "The rules Meta sets",
          "Automation beyond the free WhatsApp Business app runs on the WhatsApp Business Platform, and two rules shape any bot built on it. First, when a customer messages you, a 24 hour customer service window opens, and it resets each time they message again. Inside it, a bot or a person can reply freely. Outside it, the business can only send pre approved message templates, to customers who have opted in.",
          "Second, the WhatsApp Business Messaging Policy says you may use automation inside the 24 hour window, but you must also offer a prompt, clear and direct way to reach a person: a transfer to a human agent in the chat, a phone number, an email address, a support form, a web page or a shop to visit. A bot with no way out is not just bad service; it breaks the policy.",
          "Meta also charges for some messages, and its pricing changes, so check the current pricing page before you estimate costs. We cover the free app, the platform and the 24 hour rule in more detail in [automating WhatsApp enquiries for a business in Ghana](/blog/whatsapp-business-automation-ghana).",
        ),
      },
      {
        ...section(
          "A good handover is most of the work",
          "The moment a bot passes a chat to a person decides whether the customer feels helped or bounced. Done badly, the customer repeats everything. Done well, the person sees the customer's name, what they asked, the item, the area, and what the bot already said, and picks up mid sentence.",
        ),
        bullets: [
          "Hand over on request: any message asking for a person goes to a person.",
          "Hand over on sentiment: complaints, refunds and angry messages skip the bot's answers.",
          "Hand over on value: large or custom orders go to whoever closes sales.",
          "Tell the customer when a person will reply, and keep to it, especially outside working hours.",
          "Log every handover, so you can see which questions the bot should learn to answer next.",
        ],
      },
      {
        ...section(
          "Worked example: how WhatsApp works in our own products",
          "Every article on this website ends with a WhatsApp button that opens a chat with a message already written, naming the article the reader came from. The first line we see tells us what the person was reading, so the reply starts from their question rather than \"how can I help\". The tap is also recorded in our analytics, so we know which articles start conversations. Nothing about the reply is automated, because these are sales conversations.",
          "MPOS, our point of sale system, takes the other side. Every business on it gets its own page, at an address like yourname.mpos.bz, where customers see the menu or services and send their order or booking on WhatsApp. The routine part, a correct order with the right items and prices, arrives already structured, and the person at the business only has to confirm it.",
        ),
      },
      section(
        "How to start",
        "Count a week of chats. Automate the three questions you answer most that have one right answer, add a clear route to a person, and log every handover. After a month, the handover log tells you what to automate next, and what never should be.",
        "See our [AI automations service](/scale/ai-automations), or send us a typical week of WhatsApp questions and we will tell you which ones a bot can take.",
      ),
    ],
    conclusion: "A WhatsApp chatbot should answer the messages with one right answer, such as hours, listed prices, order status and bookings, and collect details for everything else. A person should handle negotiation, custom orders and complaints. Meta's policy requires a clear route to a person, and a good handover, with the details already gathered, is what makes the whole setup feel like service.",
    faqs: [
      faq("Can a WhatsApp chatbot reply to customers automatically?", "Yes, through the WhatsApp Business Platform, inside the 24 hour customer service window that opens when a customer messages you. Outside that window, only approved message templates can be sent, to customers who have opted in."),
      faq("Does WhatsApp require a way to reach a human?", "Yes. The WhatsApp Business Messaging Policy requires prompt, clear and direct escalation paths, such as a transfer to a human agent in the chat, a phone number, an email address or a support form."),
      faq("Can the free WhatsApp Business app run a chatbot?", "It offers greeting messages, away messages and quick replies, which cover some routine questions. A chatbot that reads your orders or bookings, or answers in full conversations, needs the WhatsApp Business Platform."),
      faq("Should a chatbot handle complaints?", "No. It should recognise a complaint and pass it straight to a person with the details attached. Upset customers handled by a bot usually become more upset."),
      faq("What should I automate first on WhatsApp?", "The three questions you answer most often that have one right answer, usually opening hours, prices from a list and delivery fees, plus collecting the details a person needs to quote."),
    ],
    sources: [SOURCES.waPricing, SOURCES.waPolicy, SOURCES.whatsappBusiness, SOURCES.mpos],
    serviceHref: "/scale/ai-automations",
    heroImage: {
      src: "/blog/whatsapp-chatbot-vs-human.webp",
      alt: "A smiling young woman holding her phone, in black and white",
      width: 1200,
      height: 750,
      caption: "Photo by Hassan Kibwana on [Unsplash](https://unsplash.com/photos/pkrVTwflG-E).",
      href: "https://unsplash.com/photos/pkrVTwflG-E",
    },
  },

  /* ---------------------------------------------------------------------
     GEO. Day 7, 3 December 2026. Complements technical-foundations-for-geo.
     Google's own page says it ignores llms.txt; we publish one anyway for
     other engines, and the post says both. Our robots.txt and llms.txt
     are the evidence, as they are on the live site.
     --------------------------------------------------------------------- */
  {
    slug: "seo-vs-geo",
    cluster: "Search and GEO",
    title: "SEO vs GEO: what changes when AI answers first?",
    metaTitle: "SEO vs GEO: what changes when AI answers first",
    description: "What generative engine optimisation adds to SEO, what it does not, and what Google, OpenAI and the llms.txt proposal actually say. With the setup we run on our own site.",
    published: "2026-12-03",
    modified: "2026-12-03",
    readTime: "8 min read",
    lead: "GEO, generative engine optimisation, is mostly SEO done properly. Google says its AI Overviews and AI Mode are built on its core Search systems, need no special files or markup, and draw on pages that are indexed and eligible for a snippet. What GEO adds is attention to the other engines, such as ChatGPT search and Perplexity: letting their crawlers in, and writing pages that answer a question so clearly that an AI can quote them. If someone sells you GEO as a replacement for SEO, they are selling the wrong thing.",
    sections: [
      {
        ...section(
          "The difference in one paragraph each",
          "SEO, search engine optimisation, is the work of getting pages found, understood and ranked by search engines: crawlable pages, useful content, a fast site, and links from elsewhere. The reward is a position in a list of results that someone clicks.",
          "GEO is the work of getting your business named and cited when an AI tool answers the question directly, in Google's AI Overviews, ChatGPT, Perplexity or Gemini. The reward is a mention or a source link inside the answer, often read by someone who never sees a list of results.",
        ),
      },
      {
        ...section(
          "What changes and what does not",
          "Most of the work is shared. The table separates the shared foundation from what is specific to AI answers.",
        ),
        table: {
          caption: "SEO and GEO compared: shared foundations and what GEO adds",
          headers: ["Area", "SEO", "GEO"],
          rows: [
            ["Crawlable, indexable pages", "Required", "Required: Google's AI features use pages indexed and eligible for a snippet"],
            ["Original, accurate, current content", "Ranks better", "The same: Google advises a unique point of view, such as first hand experience"],
            ["Special AI files or markup for Google", "Not applicable", "Not needed: Google says it ignores llms.txt and needs no special schema"],
            ["Other crawlers", "Mostly Googlebot and Bingbot", "Also OAI-SearchBot for ChatGPT search, and other AI crawlers, allowed in robots.txt"],
            ["What success looks like", "Rankings and clicks", "Being named or linked inside the answer"],
            ["Where to measure", "Search Console performance", "Search Console's generative AI reports, plus referrals from AI tools in analytics"],
          ],
        },
      },
      {
        ...section(
          "What Google says, plainly",
          "Google's guidance on AI features is unusually direct. To be eligible for AI Overviews and AI Mode, a page must be indexed and eligible to show in Search with a snippet. Google says you do not need new machine readable files, AI text files, markup or Markdown; that it ignores llms.txt files; that there is no special schema for generative AI search; and that there is no need to break content into tiny pieces.",
          "It also warns that creating many pages mainly to manipulate rankings or AI responses violates its scaled content abuse policy. So the advice for Google is the advice for good SEO: original, accurate, well organised pages, on a technically sound site.",
        ),
      },
      {
        ...section(
          "What GEO adds beyond Google",
          "Other AI tools find pages their own way, and that is where GEO does real work.",
        ),
        bullets: [
          "Let the right crawlers in. OpenAI says sites that opt out of OAI-SearchBot are not shown in ChatGPT search answers. Blocking GPTBot, its training crawler, is a separate choice.",
          "Tell engines about new pages quickly. IndexNow notifies participating engines, including Bing, Yandex, Naver and Seznam, and a submission to one is shared with all of them. Google does not take part.",
          "Answer the question in the first paragraph. AI answers quote sources that state the answer plainly, with the reasoning after it.",
          "Use comparisons and numbers. Tables, named options and checkable facts are easier to cite than adjectives.",
          "Be consistent about who you are. The same name, location, services and contact details everywhere, so an AI does not confuse you with someone else.",
        ],
      },
      {
        ...section(
          "Worked example: what we run on our own site",
          "Our robots.txt allows all crawlers, and names GPTBot, ClaudeBot, Google-Extended, PerplexityBot and Applebot-Extended explicitly, so AI tools can read and cite the site. Every new article is submitted through IndexNow the day it is published, and the sitemap lists it automatically.",
          "We also publish an llms.txt file, generated from the same data as our navigation and blog, so it lists every service, project and article the moment it exists. Google says it ignores llms.txt, and the file is a proposal rather than an agreed standard, so we treat it as a low cost courtesy to other AI tools, not as a ranking lever. The work that matters is the articles themselves: each one opens with the answer, compares named options, and links the vendor's own documentation, like this one.",
        ),
      },
      section(
        "How to approach it",
        "Fix the SEO foundation first: pages that are crawlable, indexed, fast, and written to answer real questions. Then check robots.txt lets in the AI crawlers you want, submit new pages through IndexNow for Bing and its partners, and rewrite your key pages so the first paragraph answers the question. Measure AI referrals in analytics and Search Console's generative AI reports, and ignore anyone promising a guaranteed AI citation.",
        "For the technical checklist, see [technical foundations for GEO](/blog/technical-foundations-for-geo). Or see our [GEO service](/grow/geo), and we will check whether AI tools can read and cite your site today.",
      ),
    ],
    conclusion: "GEO is not a replacement for SEO; it is SEO extended to AI answers. For Google, the requirements are the same as for Search, and Google says it needs no special files or markup and ignores llms.txt. Beyond Google, GEO means letting AI search crawlers in, notifying engines of new pages, and writing pages that answer the question plainly enough to be quoted.",
    faqs: [
      faq("What is the difference between SEO and GEO?", "SEO gets pages ranked in search results. GEO gets a business named or cited inside AI answers, such as Google's AI Overviews, ChatGPT and Perplexity. GEO builds on SEO rather than replacing it."),
      faq("Do I need llms.txt for Google AI Overviews?", "No. Google says you do not need AI text files or special markup, and that it ignores llms.txt. Other AI tools may read it, so it can be a low cost addition, not a requirement."),
      faq("How do I appear in ChatGPT search?", "Allow OpenAI's OAI-SearchBot in robots.txt. OpenAI says sites that opt out of OAI-SearchBot are not shown in ChatGPT search answers. Then make sure your pages answer questions clearly and are indexed."),
      faq("Does blocking GPTBot remove me from ChatGPT?", "Not from ChatGPT search. GPTBot is OpenAI's training crawler, and blocking it signals your content should not be used for training. OAI-SearchBot, the search crawler, is controlled separately."),
      faq("Can anyone guarantee my business appears in AI answers?", "No. Google says meeting its eligibility conditions does not guarantee inclusion, and no other AI tool promises it either. Treat guarantees as a warning sign."),
    ],
    sources: [SOURCES.googleAiFeatures, SOURCES.openaiBots, SOURCES.indexnow, SOURCES.llmsTxt, SOURCES.spamPolicies],
    serviceHref: "/grow/geo",
    heroImage: {
      src: "/blog/seo-vs-geo.webp",
      alt: "A man seated on a couch reading a website on his phone",
      width: 1200,
      height: 750,
      caption: "Photo by The Jopwell Collection on [Unsplash](https://unsplash.com/photos/S-zlwDH6pSI).",
      href: "https://unsplash.com/photos/S-zlwDH6pSI",
    },
  },
  /* ---------------------------------------------------------------------
     On-page SEO. Day 8, 4 December 2026. Evidence is Accountants for
     Charities, five service pages and over fifty guides, counts from its
     /work record, plus how this blog feeds our own service pages.
     --------------------------------------------------------------------- */
  {
    slug: "blog-post-vs-service-page",
    cluster: "Search and GEO",
    title: "Blog post vs service page: which ranks for what?",
    metaTitle: "Blog post vs service page: which ranks for what",
    description: "Why a service page ranks for buying searches and a blog post for questions, what happens when the two compete, and how to link them so each helps the other rank.",
    published: "2026-12-04",
    modified: "2026-12-04",
    readTime: "7 min read",
    lead: "A service page should rank for searches from people ready to buy, such as \"website design company in Accra\" or \"charity accountant\". A blog post should rank for the questions people ask before they are ready, such as \"how much does a website cost\" or \"do charities need audited accounts\". Each needs its own search to target. When a post and a service page chase the same search, they compete and usually both do worse. The fix is to give each its job, then link the posts to the service page so the questions lead to the sale.",
    sections: [
      {
        ...section(
          "The job of each, in one paragraph",
          "A service page answers one question: can this business do this for me, and how do I start? It names the service, who it is for, what it includes, what it costs or how pricing works, proof that it has been done, and a clear next step. It ranks for searches that name the service, because that is what the page is about.",
          "A blog post answers a question the buyer has on the way to that decision. It explains, compares or estimates, and it earns trust before anyone is ready to talk. It ranks for the question, and at its end it points to the service page for readers who now want it done.",
        ),
      },
      {
        ...section(
          "Which page for which search",
          "Read the search the way the person typed it. The words tell you what stage they are at, and which page should answer.",
        ),
        table: {
          caption: "Which searches a service page should target and which a blog post should target",
          headers: ["Search", "What the person wants", "Page that should rank"],
          rows: [
            ["web design company Accra", "A business to hire", "Service page"],
            ["how much does a website cost in Ghana", "A price range before talking to anyone", "Blog post, linking to the service page"],
            ["charity accountant", "Someone to do the accounts", "Service page"],
            ["do small charities need an audit", "An answer to a rule", "Blog post"],
            ["WordPress vs Webflow", "Help choosing", "Blog post"],
            ["Shopify SEO agency", "Someone to fix their store", "Service page"],
          ],
        },
      },
      {
        ...section(
          "When a post and a service page compete",
          "The common mistake is writing a blog post titled \"Why your business needs web design\" alongside a web design service page. Both are about the same thing, aimed at the same search, and the search engine has to guess which one you mean. Often it switches between them, and neither holds a position.",
          "The fix is not to delete the post but to change its job. Point it at a question the service page does not answer, such as a comparison or a cost, and link it to the service page with words that describe the service. If the post truly duplicates the page, merge the useful parts into the service page and redirect the post's address to it.",
        ),
      },
      {
        ...section(
          "How to link them",
          "Google says every page you care about should have a link from at least one other page on your site, and that anchor text should be descriptive and make sense on its own. That is the mechanism that lets posts help a service page rank: each post that answers a related question links to the service page with words that name the service.",
        ),
        bullets: [
          "Each post links to one service page, in context, with descriptive words such as \"our web design service\", not \"click here\".",
          "Each service page links to the two or three posts that answer its buyers' most common questions.",
          "Posts link to each other where one question leads to the next.",
          "Links are ordinary links in the text, which Google can crawl, not buttons built in script.",
        ],
      },
      {
        ...section(
          "Worked example: Accountants for Charities",
          "Accountants for Charities is built on exactly this split. Five service pages, from SORP accounts to Gift Aid claims, target what trustees search when they need the work done. Over fifty guides answer the questions trustees search before that, and point back to the service that solves them, with a free review route for trustees who are not sure yet.",
          "This blog works the same way for our own services. Every article in this series answers one decision, such as WordPress against Webflow, and ends by linking the one service page it relates to, so a reader who has the answer has a next step.",
        ),
        image: {
          src: "/work/accountants-for-charities.webp",
          alt: "The Accountants for Charities website, with service pages for charity accounts and a library of guides for trustees, built by Manuel Technologies",
          width: 1200,
          height: 750,
          caption: "Accountants for Charities, built by Manuel Technologies: five service pages and over fifty guides that lead to them. [See the project](/work/accountants-for-charities).",
          href: "/work/accountants-for-charities",
        },
      },
      section(
        "How to apply it to your site",
        "List your services and give each one page that targets the search that names it. Then list the questions customers ask before buying, and write one post per question, each linking to its service page. Check Search Console for searches where two of your pages appear in turn, and give one of them a different job.",
        "For how to write the posts themselves, see our [SEO writing guide](/blog/seo-writing-guide). Or see our [on-page SEO service](/grow/on-page-seo), and we will map which of your pages should rank for what.",
      ),
    ],
    conclusion: "A service page ranks for searches from people ready to buy; a blog post ranks for the questions they ask first. Give each page its own search, link every post to its service page with descriptive words, and when two pages compete for one search, change one page's job or merge them. Done that way, the posts bring readers and the service page turns them into enquiries.",
    faqs: [
      faq("Can a blog post rank better than a service page?", "For question searches, yes, and it should. For searches that name a service, a well built service page should rank, because that is what the searcher wants. If a post outranks your service page for a buying search, the service page is usually too thin."),
      faq("What is keyword cannibalisation?", "It is when two pages on the same site target the same search, so the search engine has to choose between them and often neither ranks well. The fix is to give each page a different job, or to merge them and redirect one."),
      faq("How long should a service page be?", "Long enough to answer what a buyer needs: what the service is, who it is for, what is included, how pricing works, proof, and how to start. Length is not the target; missing answers are the problem."),
      faq("Should every blog post link to a service page?", "Every post should link to the one service it relates to, in context, with descriptive words. A post with no related service may still be worth writing, but it should be the exception."),
      faq("How many blog posts does a service page need?", "There is no fixed number. Start with the questions customers ask most often before buying, one post each, and add more as new questions come up in sales conversations."),
    ],
    sources: [SOURCES.linksCrawlable, SOURCES.howSearchWorks, SOURCES.helpfulContent],
    serviceHref: "/grow/on-page-seo",
    heroImage: {
      src: "/blog/blog-post-vs-service-page.webp",
      alt: "A woman writing notes in a notebook at a desk beside her laptop",
      width: 1200,
      height: 750,
      caption: "Photo by Vitaly Gariev on [Unsplash](https://unsplash.com/photos/Ad2TAPEhliE). Our own work, Accountants for Charities, is shown further down.",
      href: "https://unsplash.com/photos/Ad2TAPEhliE",
    },
  },

  /* ---------------------------------------------------------------------
     Programmatic SEO. Day 8, 4 December 2026. Complements
     programmatic-seo-without-thin-content (the how to); this one decides
     when. Evidence is Dementia In Home, counts from its /work record.
     --------------------------------------------------------------------- */
  {
    slug: "programmatic-seo-vs-hand-written-pages",
    cluster: "Search and GEO",
    title: "Programmatic SEO vs hand written pages: when to use each",
    metaTitle: "Programmatic SEO vs hand written pages",
    description: "When generating pages from data beats writing them, when it gets a site penalised, and the test we apply before generating a single page. With a site of over 1,000 generated pages.",
    published: "2026-12-04",
    modified: "2026-12-04",
    readTime: "8 min read",
    lead: "Generate pages from data when you have many genuinely different things to describe, each with its own facts, such as prices by city, products by specification or services by location, and people search for each one. Write pages by hand when the value is judgement, explanation or persuasion, which no template produces. Google does not object to automation itself. It objects to pages made mainly to manipulate rankings, however they are made, so the test is whether each generated page tells the reader something the others do not.",
    sections: [
      {
        ...section(
          "The difference in one paragraph each",
          "Programmatic SEO means building one page template and filling it from a dataset, so a single build produces hundreds or thousands of pages. Each page targets a search such as \"dementia care cost in Tampa\" or \"freight from Dubai to Accra\", and its content comes from the data for that row.",
          "Hand written pages are written one at a time by someone who knows the subject. They cost more per page, but each can explain, compare, argue and answer follow up questions, which is what most service pages and articles need.",
        ),
      },
      {
        ...section(
          "How they compare on the things that decide it",
          "Neither wins every row. The decision turns on whether you have real data that differs from page to page.",
        ),
        table: {
          caption: "Programmatic pages and hand written pages compared",
          headers: ["Question", "Programmatic pages", "Hand written pages"],
          rows: [
            ["Cost per page", "Low once the template and data exist", "High, every page is written"],
            ["Number of pages", "Hundreds or thousands", "Tens"],
            ["What makes each page different", "The data: prices, specifications, locations", "The writing: explanation and judgement"],
            ["Searches it suits", "Many similar searches with different specifics", "Questions, comparisons and decisions"],
            ["Main risk", "Near identical pages that Google treats as scaled content or doorways", "Too few pages to cover what people search"],
            ["Keeping it current", "Update the data, every page updates", "Edit each page"],
          ],
        },
      },
      {
        ...section(
          "Where programmatic goes wrong",
          "Google's spam policies name the two failures. Scaled content abuse is generating many pages mainly to manipulate rankings, and Google says this applies however the content is made. Doorway abuse includes pages aimed at specific cities or regions that funnel users to one page. A set of \"web design in [town]\" pages with the town name swapped and nothing else changed is both.",
          "Google's guidance on helpful content asks the same question from the other side: does the content provide original information, and are you using extensive automation to produce content on many topics? A generated page passes when its data is the original information.",
        ),
      },
      {
        ...section(
          "The test before generating a page",
          "Our own rule is that a programmatic page must carry at least three sentences that are unique to it, and that it differs from its neighbours in data, never in adjectives. If the dataset cannot fill a page that way, the page is not generated.",
        ),
        bullets: [
          "Real searches exist for each page, checked before building, not assumed.",
          "Each row of data has facts a reader would want: a price, a time, a rule, an availability.",
          "Two neighbouring pages, read side by side, tell the reader different things.",
          "Rows with missing data are held back rather than published half empty.",
          "The pages link to each other and to a hand written page that explains the subject.",
        ],
      },
      {
        ...section(
          "Worked example: Dementia In Home",
          "Dementia In Home is a national caregiver matching service in the United States, built on Next.js. It has over a thousand programmatic pages across twenty cities, and each page carries real local pricing. A family searching for care costs in one city gets that city's figures, not a national paragraph with the city name swapped in.",
          "That is what makes it programmatic SEO rather than doorway pages: the data differs, so the pages differ. The site was built so the same template can cover more cities without a rebuild, as long as each new city comes with its own data.",
        ),
        image: {
          src: "/work/dementia-in-home.webp",
          alt: "The Dementia In Home website, a caregiver matching service with local pricing pages across twenty US cities, built by Manuel Technologies",
          width: 1200,
          height: 750,
          caption: "Dementia In Home, built by Manuel Technologies: over 1,000 programmatic pages, each with real local pricing. [See the project](/work/dementia-in-home).",
          href: "/work/dementia-in-home",
        },
      },
      section(
        "How to choose",
        "Use programmatic pages when you have a dataset in which every row is genuinely different and people search for each row. Use hand written pages for your services, your explanations and your comparisons. Most strong sites use both: generated pages for the specifics, hand written pages for the reasoning, linked together.",
        "For how to build generated pages that stay useful, see [programmatic SEO that does not create thin content](/blog/programmatic-seo-without-thin-content). Or see our [programmatic SEO service](/grow/programmatic-seo), and tell us what data you have.",
      ),
    ],
    conclusion: "Programmatic SEO suits many similar searches where each page has its own real data, such as prices by city or products by specification. Hand written pages suit explanation, comparison and persuasion. Google objects to pages made mainly to manipulate rankings however they are produced, so generate a page only when its data tells the reader something its neighbours do not.",
    faqs: [
      faq("Is programmatic SEO against Google's rules?", "No. Google's spam policies target pages made mainly to manipulate rankings, however they are created. Generated pages with genuinely different, useful data for each search are within the rules; near identical pages with a swapped place name are not."),
      faq("What is a doorway page?", "Google describes doorway abuse as pages created to rank for specific, similar searches, including pages targeted at different cities or regions that funnel users to one page."),
      faq("How many programmatic pages should I create?", "As many as you have genuinely different data for, and real searches to match. Hold back any page whose data is missing or the same as its neighbours."),
      faq("Can AI write programmatic pages?", "It can help, but Google's scaled content policy applies however content is made. The value has to come from the data each page carries, not from reworded text."),
      faq("Do programmatic pages need hand written content too?", "Usually a short hand written introduction per template helps, and the set should link to a hand written page that explains the subject in depth."),
    ],
    sources: [SOURCES.spamPolicies, SOURCES.helpfulContent, SOURCES.linksCrawlable],
    serviceHref: "/grow/programmatic-seo",
    heroImage: {
      src: "/blog/programmatic-seo-vs-hand-written-pages.webp",
      alt: "A developer writing code on a laptop, seen from over his shoulder",
      width: 1200,
      height: 750,
      caption: "Photo by Ibrahim Yusuf on [Unsplash](https://unsplash.com/photos/vWJtYRfE_rw), taken in Nairobi. Our own work, Dementia In Home, is shown further down.",
      href: "https://unsplash.com/photos/vWJtYRfE_rw",
    },
  },
];
