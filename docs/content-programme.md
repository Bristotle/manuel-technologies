# Content programme

Started 25 November 2026. Goal: quality enquiries for the agency in 2027.

Every day, two services get one article each on manueltechnologies.com. Each article then becomes social posts, and the URLs are submitted for indexing the same day. In 8 working days every one of the 16 services has a new article, and the cycle starts again.

## Rules for every article

1. **Answer first.** The first paragraph answers the question in the title. AI Overviews and ChatGPT quote that paragraph, so it must stand on its own.
2. **Name a winner per situation.** A comparison that ends on "it depends" teaches nothing. Say which option wins, and for whom.
3. **Facts from the vendor's own page.** Every claim about a tool, platform or law links its source. No rates or audience sizes that go stale.
4. **Our own work as evidence.** At least one screenshot or diagram of something we built or run. Only real work from `/work` or our own products.
5. **Ends on the WhatsApp button.** This is automatic: `PostCta` closes every post with WhatsApp (pre-filled with the article title) and "Get a quote".
6. **House style.** British spelling, no dashes as punctuation, no banned words, serial comma. See CLAUDE.md.

## Formats that win AI answers

| Format | Example title | Why it works |
|---|---|---|
| X vs Y | Flutter vs React Native vs a PWA | Matches how people ask AI to compare |
| Which first | Google Ads vs Meta ads: which first? | Answers a decision, which attracts buyers |
| Cost | How much does a mobile app cost in Ghana? | Highest buying intent of any query |
| Best for | Best CMS for a Ghanaian business website | Cited in "best of" AI answers |
| How to choose | How to choose an SEO agency | Read at the shortlisting stage |
| Signs you need | 5 signs your business needs custom software | Catches people before they start shopping |

## The rotation, cycle 1

| Day | Service | Article | Service | Article |
|---|---|---|---|---|
| 1 ✅ | Mobile apps | Flutter vs React Native vs a PWA | Paid ads | Google Ads vs Meta ads: which first? |
| 2 ✅ | Website development | WordPress vs Webflow vs a custom build | Social media | Instagram vs TikTok vs LinkedIn for a business in Ghana |
| 3 ✅ | Custom software | Spreadsheet vs custom software: when to switch | Link building | Guest posts vs digital PR vs directories |
| 4 ✅ | Systems and integrations | Zapier vs Make vs a custom integration | Content and branding | Logo vs brand identity: what you actually need |
| 5 ✅ | Web design | Template vs custom design | Technical SEO | Shopify vs WooCommerce for SEO |
| 6 ✅ | AI agents | ChatGPT vs a custom AI assistant for your business | Analytics | Google Analytics vs Looker Studio vs a custom dashboard |
| 7 ✅ | AI automations | WhatsApp chatbot vs a human: what to automate | GEO | SEO vs GEO: what changes when AI answers first |
| 8 ✅ | On-page SEO | Blog post vs service page: which ranks for what | Programmatic SEO | Programmatic SEO vs hand written pages |

Cycle 2 repeats the services with the cost and "best for" formats, such as "How much does a mobile app cost in Ghana?"

## The daily routine

1. **Write** the two articles in `src/lib/blog-services-cluster.ts`. Add a diagram in `blog-visuals.ts` where the article has no screenshot.
   - **Hero photo:** a free Unsplash photo of real people, ideally African, at `public/blog/<slug>.webp`. 1200 by 750, under 100KB. Caption it "Photo by <name> on Unsplash", linked to the photo page. Never describe a stock photo as our work, and never name a place the photo was not taken.
2. **Check:** `next build`, the dash grep, and `node scripts/optimise-images.mjs --check`.
3. **Publish:** commit and push to main. Vercel deploys.
4. **Submit for indexing:**
   - Bing and ChatGPT search: `npm run indexnow -- <url> <url>`
   - Google: in Search Console, use URL inspection on each URL, then "Request indexing". The sitemap already lists new posts automatically.
5. **Social:** post the prepared copy on LinkedIn, Facebook, X, Instagram and WhatsApp Status. Each post links to the article, not the homepage.
6. **Measure, weekly:** WhatsApp taps (`click_whatsapp`) and form sends (`generate_lead`) by page in Google Analytics, plus Search Console impressions per post.

## Social copy, day 1

### Flutter vs React Native vs a PWA
https://manueltechnologies.com/blog/flutter-vs-react-native-vs-pwa

**LinkedIn / Facebook**
> Building an app for your business? Most businesses in Ghana do not need the App Store for their first version.
>
> If your customers reach you by a WhatsApp link, a QR code or an SMS, a progressive web app (PWA) opens straight from that link. No download on mobile data, one codebase, and every update is live the same day.
>
> You need Flutter or React Native when the app must be in the stores or drive hardware like Bluetooth printers.
>
> Our church management product Fold is a PWA, and we explain why in the full comparison:
> https://manueltechnologies.com/blog/flutter-vs-react-native-vs-pwa

**X**
> Flutter, React Native or a PWA for your business app?
>
> Reached by link, mostly forms and payments: PWA.
> Must be in the App Store or drive hardware: Flutter or React Native.
>
> The full comparison, with a real example:
> https://manueltechnologies.com/blog/flutter-vs-react-native-vs-pwa

**WhatsApp Status / Instagram story**
> Does your business app need the App Store? Probably not. Read why: manueltechnologies.com/blog/flutter-vs-react-native-vs-pwa

### Google Ads vs Meta ads
https://manueltechnologies.com/blog/google-ads-vs-meta-ads-ghana

**LinkedIn / Facebook**
> Google Ads or Facebook and Instagram ads: which should your business run first?
>
> If customers already search for what you sell (a plumber in East Legon, a lawyer in Kumasi), start with Google.
> If it sells on looks or nobody knows it exists yet (food, fashion, beauty, events), start with Meta.
>
> Whichever you pick, set up conversion tracking before spending a cedi. Otherwise you are paying for clicks with no idea which became customers.
>
> Full guide, with the exact tracking we run on our own site:
> https://manueltechnologies.com/blog/google-ads-vs-meta-ads-ghana

**X**
> Google Ads catches people already looking.
> Meta ads reach people who are not looking yet.
>
> Start where your customer already is, and track enquiries, not clicks.
>
> https://manueltechnologies.com/blog/google-ads-vs-meta-ads-ghana

**WhatsApp Status / Instagram story**
> Google Ads or Facebook ads first? The answer depends on one question. manueltechnologies.com/blog/google-ads-vs-meta-ads-ghana

## Social copy, day 2

### WordPress vs Webflow vs a custom build
https://manueltechnologies.com/blog/wordpress-vs-webflow-vs-custom-website

**LinkedIn / Facebook**
> WordPress, Webflow or a custom build for your business website?
>
> WordPress: you publish often, the budget is tight, and someone is paid to keep the plugins updated.
> Webflow: a design led marketing site your team edits visually.
> Custom: the site has to do something. Take payments, book, calculate, or connect to your other systems.
>
> One check settles it for many Ghanaian stores: Webflow's checkout runs on Stripe and PayPal, and Stripe sends businesses in Ghana to Paystack instead. So no Mobile Money inside a Webflow store.
>
> The full comparison, with a site we built that runs to over a thousand pages:
> https://manueltechnologies.com/blog/wordpress-vs-webflow-vs-custom-website

**X**
> WordPress, Webflow or custom?
>
> Publish often on a small budget: WordPress.
> Design led site, no payments: Webflow.
> The site has to take MoMo, book or calculate: custom.
>
> https://manueltechnologies.com/blog/wordpress-vs-webflow-vs-custom-website

**WhatsApp Status / Instagram story**
> Building a website? WordPress, Webflow or custom: one question decides it. manueltechnologies.com/blog/wordpress-vs-webflow-vs-custom-website

### Instagram vs TikTok vs LinkedIn
https://manueltechnologies.com/blog/instagram-vs-tiktok-vs-linkedin-ghana

**LinkedIn / Facebook**
> Instagram, TikTok or LinkedIn: where should your business post?
>
> Sell to consumers on looks (food, fashion, beauty, property): Instagram.
> Can make short videos every week and want reach beyond your followers: TikTok.
> Sell to businesses or professionals: LinkedIn.
>
> Pick one, post on a schedule you can keep for a year, and send every post toward WhatsApp. Then judge it by the conversations it starts, not the likes.
>
> Full guide, with the routine we run on our own content:
> https://manueltechnologies.com/blog/instagram-vs-tiktok-vs-linkedin-ghana

**X**
> Instagram for products that sell on looks.
> TikTok for reach through video.
> LinkedIn for selling to businesses.
>
> Pick one, and measure conversations, not followers.
>
> https://manueltechnologies.com/blog/instagram-vs-tiktok-vs-linkedin-ghana

**WhatsApp Status / Instagram story**
> Instagram, TikTok or LinkedIn for your business? Here is how to choose. manueltechnologies.com/blog/instagram-vs-tiktok-vs-linkedin-ghana

## Social copy, day 3

### Spreadsheet vs custom software
https://manueltechnologies.com/blog/spreadsheet-vs-custom-software

**LinkedIn / Facebook**
> Is your business run on a spreadsheet?
>
> That is the right start. It stops being right when several people edit the same sheet, nobody knows which copy is the latest, the same data is typed twice, and a wrong cell has already cost money.
>
> Before building anything, check whether a product already does the job. If it does not, build for the one process that hurts most, not everything at once.
>
> The seven signs, and how our own system MPOS replaced the notebook and the sheet for Ghanaian shops:
> https://manueltechnologies.com/blog/spreadsheet-vs-custom-software

**X**
> Signs you have outgrown the spreadsheet:
>
> "stock FINAL v3" exists.
> Only one person understands it.
> Staff can see the takings.
> A wrong cell has cost you money.
>
> When to switch, and to what:
> https://manueltechnologies.com/blog/spreadsheet-vs-custom-software

**WhatsApp Status / Instagram story**
> Is a spreadsheet still running your business? Seven signs it is time to switch. manueltechnologies.com/blog/spreadsheet-vs-custom-software

### Guest posts vs digital PR vs directories
https://manueltechnologies.com/blog/guest-posts-vs-digital-pr-vs-directories

**LinkedIn / Facebook**
> Not every backlink helps your website. Some count against it.
>
> Google's own spam policy names links with keyword anchor text in guest posts as link spam. Bulk directory links carry almost no value.
>
> What works: publish something genuinely useful, such as original data or a free tool, and tell the journalists and industry sites that cover your field. One good asset can earn links for years.
>
> Full comparison, with how we build our own research pages:
> https://manueltechnologies.com/blog/guest-posts-vs-digital-pr-vs-directories

**X**
> Guest posts for keyword links: spam, by Google's own policy.
> Directories: only the few customers use.
> Digital PR: the links that matter.
>
> https://manueltechnologies.com/blog/guest-posts-vs-digital-pr-vs-directories

**WhatsApp Status / Instagram story**
> Buying backlinks for your website? Read this first. manueltechnologies.com/blog/guest-posts-vs-digital-pr-vs-directories

## Social copy, day 4

### Zapier vs Make vs a custom integration
https://manueltechnologies.com/blog/zapier-vs-make-vs-custom-integration

**LinkedIn / Facebook**
> Zapier, Make or a custom integration to connect your business systems?
>
> Zapier: a few straight steps, low volume, both apps on its list.
> Make or n8n: branches, lists and volume, and n8n can run on your own server.
> Custom: it moves money or personal data, a system has no connector, or a failed run costs real money.
>
> The sensible path: prove the workflow in a tool, then own the ones your business depends on.
>
> Full comparison, with two integrations we run:
> https://manueltechnologies.com/blog/zapier-vs-make-vs-custom-integration

**X**
> Zapier bills per successful action. Make bills in credits. A custom integration bills only for hosting.
>
> Which one fits depends on volume, and on what a failure would cost.
>
> https://manueltechnologies.com/blog/zapier-vs-make-vs-custom-integration

**WhatsApp Status / Instagram story**
> Paying more every month for Zapier? Here is when to own the integration instead. manueltechnologies.com/blog/zapier-vs-make-vs-custom-integration

### Logo vs brand identity
https://manueltechnologies.com/blog/logo-vs-brand-identity

**LinkedIn / Facebook**
> A logo is a mark. A brand identity is the system around it: colours with a job each, two typefaces, and rules for how you write.
>
> A new business needs a good logo and those three decisions made once. A full identity system pays off later, when staff, printers and freelancers all make material for you and it no longer matches.
>
> Before approving any logo, test it as a WhatsApp profile picture and in one colour on a receipt.
>
> What to ask a designer for, and how our own identity works:
> https://manueltechnologies.com/blog/logo-vs-brand-identity

**X**
> Your logo will mostly be seen at the size of a WhatsApp profile picture.
>
> Test it there before you approve it.
>
> Logo vs brand identity, and which one you need now:
> https://manueltechnologies.com/blog/logo-vs-brand-identity

**WhatsApp Status / Instagram story**
> Logo or full brand identity: what does your business actually need? manueltechnologies.com/blog/logo-vs-brand-identity

## Social copy, day 5

### Template vs custom website design
https://manueltechnologies.com/blog/template-vs-custom-website-design

**LinkedIn / Facebook**
> Template or custom website design?
>
> A template suits a small site that needs to be online this month, for customers who already know you.
> A custom design pays off when the site has to win strangers: people comparing you on Google, different customers needing different pages, or features no template holds.
>
> Most businesses outgrow a template because their content stops fitting the layout, not because it looked bad.
>
> Full comparison, with a site we rebuilt around the clients it serves:
> https://manueltechnologies.com/blog/template-vs-custom-website-design

**X**
> Your competitors may have bought the same website template as you.
>
> When a template is enough, and when a custom design pays for itself:
> https://manueltechnologies.com/blog/template-vs-custom-website-design

**WhatsApp Status / Instagram story**
> Template or custom website: which does your business need? manueltechnologies.com/blog/template-vs-custom-website-design

### Shopify vs WooCommerce for SEO
https://manueltechnologies.com/blog/shopify-vs-woocommerce-seo

**LinkedIn / Facebook**
> Shopify or WooCommerce: which ranks better on Google?
>
> Neither, by itself. Both generate a sitemap and both can rank. The difference is control.
> Shopify fixes your URL paths and runs the hosting for you.
> WooCommerce lets you change everything, including the parts that can break.
>
> For a store selling from Ghana, payments often decide it first: Shopify Payments is not offered in any African country.
>
> What actually ranks a store, on either platform:
> https://manueltechnologies.com/blog/shopify-vs-woocommerce-seo

**X**
> Shopify vs WooCommerce for SEO: the platform is the smaller decision.
>
> Category pages, unique product copy, speed, structured data and redirects decide whether a store ranks.
>
> https://manueltechnologies.com/blog/shopify-vs-woocommerce-seo

**WhatsApp Status / Instagram story**
> Selling online from Ghana? Shopify or WooCommerce, and which one Google prefers. manueltechnologies.com/blog/shopify-vs-woocommerce-seo

## Social copy, day 6

### ChatGPT vs a custom AI assistant
https://manueltechnologies.com/blog/chatgpt-vs-custom-ai-assistant

**LinkedIn / Facebook**
> ChatGPT or your own AI assistant?
>
> ChatGPT on a business plan is enough when staff draft, summarise and explain, and a person checks every result.
> A custom assistant is worth building when customers use it directly, when answers must come from your own prices, stock or orders, or when it has to act: book, log a lead, check a payment.
>
> One more reason to own it: OpenAI says it is retiring custom GPTs, with standard retirement scheduled for 11 December 2026. Anything your business depends on should not depend on one vendor's feature.
>
> Full comparison:
> https://manueltechnologies.com/blog/chatgpt-vs-custom-ai-assistant

**X**
> The questions your team keeps pasting into ChatGPT are the specification for your own AI assistant.
>
> When ChatGPT is enough, and when to build:
> https://manueltechnologies.com/blog/chatgpt-vs-custom-ai-assistant

**WhatsApp Status / Instagram story**
> ChatGPT or your own AI assistant: which does your business need? manueltechnologies.com/blog/chatgpt-vs-custom-ai-assistant

### Google Analytics vs Looker Studio vs a custom dashboard
https://manueltechnologies.com/blog/google-analytics-vs-looker-studio-vs-custom-dashboard

**LinkedIn / Facebook**
> Google Analytics, Looker Studio or a custom dashboard?
>
> Google Analytics tells you what visitors do on your website.
> Looker Studio puts that beside ad spend and sales sheets in one report anyone can open.
> A custom dashboard shows the business from its own records: sales, stock and bookings, live, with each person seeing only their part.
>
> Most businesses should get the first one right before paying for the third. Start by measuring enquiries, not visits.
>
> Full comparison, with how we measure our own site:
> https://manueltechnologies.com/blog/google-analytics-vs-looker-studio-vs-custom-dashboard

**X**
> Google Analytics keeps detailed exploration data for only 2 months unless you change one setting to 14.
>
> That and when you actually need a custom dashboard:
> https://manueltechnologies.com/blog/google-analytics-vs-looker-studio-vs-custom-dashboard

**WhatsApp Status / Instagram story**
> Google Analytics, Looker Studio or a custom dashboard? Which one your business needs. manueltechnologies.com/blog/google-analytics-vs-looker-studio-vs-custom-dashboard

## Social copy, day 7

### WhatsApp chatbot vs a human
https://manueltechnologies.com/blog/whatsapp-chatbot-vs-human

**LinkedIn / Facebook**
> Should a chatbot answer your WhatsApp?
>
> Some of it. Automate the messages with one right answer: opening hours, listed prices, delivery fees, order status, bookings.
> Keep a person on the ones that decide a sale: negotiation, custom orders, complaints.
>
> And WhatsApp's own policy requires a clear way to reach a human. A bot with no way out is not just bad service, it breaks the rules.
>
> Message by message, which to automate:
> https://manueltechnologies.com/blog/whatsapp-chatbot-vs-human

**X**
> Count a week of your WhatsApp chats before buying a chatbot.
>
> Questions with one right answer: automate. Decisions and complaints: a person.
>
> https://manueltechnologies.com/blog/whatsapp-chatbot-vs-human

**WhatsApp Status / Instagram story**
> Chatbot or a person on your WhatsApp? Which messages to automate. manueltechnologies.com/blog/whatsapp-chatbot-vs-human

### SEO vs GEO
https://manueltechnologies.com/blog/seo-vs-geo

**LinkedIn / Facebook**
> SEO vs GEO: what changes when AI answers first?
>
> Less than you are being sold. Google says its AI Overviews run on its core Search systems, need no special files or markup, and that it ignores llms.txt.
>
> What GEO does add: letting AI search crawlers in (OpenAI says sites that block OAI-SearchBot are not shown in ChatGPT search answers), telling engines about new pages fast, and writing pages that answer the question plainly enough to be quoted.
>
> What Google, OpenAI and the llms.txt proposal actually say, and the setup we run:
> https://manueltechnologies.com/blog/seo-vs-geo

**X**
> Google says it ignores llms.txt.
>
> GEO is SEO extended to AI answers, not a replacement for it:
> https://manueltechnologies.com/blog/seo-vs-geo

**WhatsApp Status / Instagram story**
> SEO or GEO: what actually changes when AI answers first? manueltechnologies.com/blog/seo-vs-geo

## Social copy, day 8

### Blog post vs service page
https://manueltechnologies.com/blog/blog-post-vs-service-page

**LinkedIn / Facebook**
> Should your blog post or your service page rank?
>
> Both, for different searches.
> "Web design company Accra" is someone ready to hire: that is the service page's job.
> "How much does a website cost in Ghana" is someone not ready yet: that is a blog post, linking to the service page.
>
> When a post and a service page chase the same search, they compete and both usually do worse.
>
> Which page for which search, and how to link them:
> https://manueltechnologies.com/blog/blog-post-vs-service-page

**X**
> Your blog post and your service page might be competing for the same Google search.
>
> Give each its own job:
> https://manueltechnologies.com/blog/blog-post-vs-service-page

**WhatsApp Status / Instagram story**
> Blog post or service page: which should rank for what? manueltechnologies.com/blog/blog-post-vs-service-page

### Programmatic SEO vs hand written pages
https://manueltechnologies.com/blog/programmatic-seo-vs-hand-written-pages

**LinkedIn / Facebook**
> 1,000 pages from one template, or 20 written by hand?
>
> Generate pages when every one has its own real data: prices by city, products by specification. Write by hand when the value is explanation and judgement.
>
> Google's spam policies do not object to automation. They object to pages made mainly to rank, however they are made. Town name swapped, nothing else changed: that is a doorway page.
>
> Our test before generating a page, and a site with over 1,000 that pass it:
> https://manueltechnologies.com/blog/programmatic-seo-vs-hand-written-pages

**X**
> Programmatic SEO is not the problem. Swapping a town name and changing nothing else is.
>
> https://manueltechnologies.com/blog/programmatic-seo-vs-hand-written-pages

**WhatsApp Status / Instagram story**
> Programmatic SEO or hand written pages: when to use each. manueltechnologies.com/blog/programmatic-seo-vs-hand-written-pages
