// ============================================================================
// WIRED DIGITAL BLOG — single source of truth for blog posts.
// Used by the React BlogView AND scripts/prerender.mjs (static HTML for
// Google + AI crawlers). Keep free of JSX / browser APIs.
//
// draft: true  → page is built at its URL for review, but is NOINDEX,
//                hidden from /blog/ and left out of sitemap.xml.
// draft: false → published: listed on /blog/, indexed, added to sitemap.
//
// Inline formatting inside text: **bold** and [link text](/path/)
// ============================================================================

export const BLOG_AUTHOR = {
  name: 'Rob Neilson',
  role: 'Founder & Creative Director, Wired Digital',
  bio: 'Rob has been building websites since 1999, has worked full-time in the music industry since 2015, and runs Wired Digital from Bristol, VA/TN. He designs and codes every site, dashboard and AI chatbot the studio ships.',
  image: '/wired-round-favicon.png'
};

export const BLOG_INDEX = {
  path: '/blog/',
  title: 'Blog: Websites, Local SEO & AI Search | Wired Digital',
  description:
    'Straight answers on website costs, local SEO, AI search and real client results from a Bristol, VA/TN web design studio. Written by Rob Neilson.',
  h1: 'The Wired Digital Blog',
  intro:
    'Plain-English answers about websites, local SEO, AI search and what actually brings in customers, with real numbers from real Tri-Cities projects.'
};

export const BLOG_POSTS = [
  // --------------------------------------------------------------------------
  {
    slug: 'happy-holidays-2026-thank-you-wired-digital',
    draft: false,
    title: 'Happy Holidays from Bristol, VA/TN | Wired Digital',
    description:
      'Holiday thank you from Rob Neilson in Bristol, VA/TN—grateful for Tri-Cities & music clients since 1999 and 2026 partners Fast Track, Vision & App4That.',
    h1: 'Happy Holidays from Wired Digital — Thank You to Every Client Since 1999 & Our 2026 Partners',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    readMinutes: 4,
    cover: '/blog-holiday-thank-you-2026.jpg',
    coverAlt: 'Snowy winter evening over Appalachian mountains and glowing golden holiday lights on a historic downtown main street in Bristol',
    tags: ['Holidays', 'Bristol VA/TN', 'Tri-Cities', 'Community', '2026'],
    related: ['city-bristol', 'case-fasttrack', 'case-teamvision', 'case-ringgerlaw'],
    blocks: [
      {
        type: 'p',
        text: 'As 2026 winds down here in **[Bristol, VA/TN](/bristol-tn-va-web-design/)**, I wanted to pause the code, step away from the editing timeline for a minute, and simply say **thank you**.'
      },
      {
        type: 'p',
        text: 'When I started Wired Digital back in **1999**, I had no idea how many incredible business owners, record labels, artists, and neighbors I would get to build alongside over the next 27 years. Whether you trusted me with your very first website two decades ago in Jackson, TN, sent us footage for a music video or lyric video sometime since **2015**, or sat down with me across **Bristol, [Johnson City](/johnson-city-tn-web-design/), [Kingsport](/kingsport-tn-web-design/), and [Abingdon](/abingdon-va-web-design/)** since we made Bristol home in **2022**—every single project, phone call, and referral means more than I can put into words.'
      },
      {
        type: 'callout',
        text: '**From our Bristol studio to your home and business:** Wishing everyone across the Tri-Cities, Southwest Virginia, West Tennessee, and the music community a peaceful Christmas, a joyful holiday season, and an unforgettable 2027.'
      },
      { type: 'h2', text: 'A Special Thank You to Our 2026 Clients & Partners' },
      {
        type: 'p',
        text: '2026 was a milestone year for Wired Digital—not because of buzzwords, but because of the real people and local businesses who trusted us to build real tools that work every single day:'
      },
      {
        type: 'ul',
        items: [
          '**Fast Track Automotive (2528 Volunteer Pkwy, Bristol, TN):** Thank you for trusting us with your dealership website and custom live admin dashboard. Seeing local Tri-Cities shoppers browse, click, and submit credit applications in real time has been one of the highlights of our year ([read the 30-day case study](/blog/fast-track-automotive-first-30-days/)).',
          '**Team Vision LLC (Downtown Bristol):** Thank you for partnering with us on your website modernization and 24/7 AI tenant assistant here along State Street and downtown Bristol. It is always a privilege working with local folks investing right here in our community ([view the project](/work/team-vision/)).',
          '**App4That Holdings (Bristol, TN):** Grateful to partner together right here in Bristol building native iOS and cloud-AI software—and even more excited for everything we are shipping together in 2027.',
          '**Ringger Law (Jackson, TN):** Working with hometown folks in West Tennessee where Wired Digital got its start in 1999 is always special. Thank you for trusting us with your web platform, 24/7 AI intake triage, and attorney CRM ([view the project](/work/ringger-law/)).',
          '**Our Music Industry Partners & Artists:** Thank you to Primary Wave, every label, manager, and artist who kept our 4K music video and lyric video suite rolling all year long.'
        ]
      },
      { type: 'h2', text: 'Looking Ahead to 2027 in the Tri-Cities' },
      {
        type: 'p',
        text: 'Technology moves faster every year—from sub-second custom websites and live owner dashboards to 24/7 AI assistants and [Generative SEO (GEO)](/blog/generative-seo-geo-tri-cities/). One thing will never change at Wired Digital: **no middlemen, no account managers, and no bloat—you work directly with me from start to finish.**'
      },
      {
        type: 'p',
        text: 'Thank you again for being part of the Wired Digital story for 27 years and counting. Have a warm, safe, and happy holiday season—and whenever you are ready to build something great in 2027 across Bristol, Johnson City, Kingsport, Abingdon, Elizabethton, or Jonesborough, you know where to reach me at **731-616-5121**.'
      },
      {
        type: 'p',
        text: '— **Rob Neilson**, Founder & Creative Director, Wired Digital (Bristol, VA/TN)'
      }
    ],
    faqs: [
      {
        q: 'Is Wired Digital taking on new Tri-Cities web design projects for early 2027?',
        a: 'Yes. We are booking website redesigns, 24/7 AI chatbots, custom live dashboards and remote music video edits for Q1 2027 across Bristol, Johnson City, Kingsport and Abingdon. Call or text Rob directly at 731-616-5121 to grab a spot.'
      },
      {
        q: 'How does Wired Digital work with local Bristol, Johnson City, Kingsport and Abingdon businesses?',
        a: 'We are based right in Bristol, VA/TN and meet in person or by video across the Tri-Cities and Southwest Virginia—flat-rate pricing, zero mandatory monthly retainers, and direct communication with Rob from kickoff to launch.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  {
    slug: 'why-slow-template-websites-lose-leads',
    draft: false,
    title: 'Why Slow Websites Lose Tri-Cities Leads | Wired Digital',
    description:
      'How 4-second WordPress and Wix templates lose Bristol, Johnson City, Kingsport and Abingdon mobile buyers—and how sub-second custom builds fix it.',
    h1: 'Why Slow Legacy Template Websites Are Quietly Costing Tri-Cities Businesses Leads',
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    readMinutes: 5,
    cover: '/blog-web-speed-modernization.jpg',
    coverAlt: 'Slow legacy blocks transforming into a fast modern frosted-glass phone and browser illustration for Wired Digital in Bristol TN',
    tags: ['Web Performance', 'Website Redesign', 'Tri-Cities', 'Bristol TN', 'Kingsport TN'],
    related: ['view-web-design', 'city-bristol', 'city-kingsport', 'city-abingdon'],
    blocks: [
      {
        type: 'p',
        text: 'Most business owners judge their own website on a fast office computer over office Wi-Fi. Your customers rarely see it that way. Across **[Bristol](/bristol-tn-va-web-design/), [Johnson City](/johnson-city-tn-web-design/), [Kingsport](/kingsport-tn-web-design/) and [Abingdon](/abingdon-va-web-design/)**, **roughly 70% of local buyers** visit your site on a phone—often on cellular signal along Volunteer Parkway, Fort Henry Drive, State of Franklin, or Main Street. If your site takes four or five seconds to load, half of those buyers tap the back button before they ever see your phone number.'
      },
      {
        type: 'callout',
        text: '**Short answer:** Heavy WordPress page builders and drag-and-drop templates load dozens of scripts and plugins on every tap. Replacing that bloat with a hand-built, edge-cached site drops load times to **under one second**, improves Google Core Web Vitals, and stops silent mobile bounce-offs across the Tri-Cities.'
      },
      { type: 'h2', text: 'What actually slows down older Tri-Cities websites' },
      {
        type: 'p',
        text: 'Even a site that looks "modern" on desktop can be crawling underneath. When we audit local business websites in **Bristol TN/VA, Johnson City, Kingsport, Elizabethton, Jonesborough and Washington County, VA**, the same culprits show up almost every time:'
      },
      {
        type: 'ol',
        items: [
          '**Plugin pileups.** A typical small-business WordPress site carries 15 to 30 plugins—sliders, form builders, security layers, popups and page builders—each injecting extra code and slowing down every page load.',
          '**Uncompressed hero photos.** Uploading a 6 MB photo straight from a camera or phone forces every mobile visitor to download a giant file before the top of the page appears.',
          '**Cheap shared hosting.** Crowded shared servers often take a full second or more just to start responding before the browser can even begin drawing your site.',
          '**Layout shifts on phones.** Buttons jumping around while ads, banners or fonts finish loading make visitors mis-tap and leave.'
        ]
      },
      { type: 'h2', text: 'Legacy template vs. modern edge-hosted build' },
      {
        type: 'table',
        head: ['Performance & ownership factor', 'Typical WordPress / Wix Template', 'Hand-Built Edge Site (Wired Digital)'],
        rows: [
          ['Mobile load time', '3.0 – 5.5 seconds', 'Under 1 second (sub-0.4s cached)'],
          ['Plugin updates & breakages', 'Constant updates & security patches', 'Zero third-party plugins to break'],
          ['AI & Google crawlability', 'Cluttered HTML, missing schema', 'Clean static prerendered HTML + JSON-LD'],
          ['Code ownership', 'Tied to platform or paid themes', '100% owned by your business'],
          ['Monthly cost', 'Often $50–$150/mo agency retainer', 'Flat-rate build, zero mandatory retainer']
        ]
      },
      { type: 'h2', text: 'Speed is also a local Google Map Pack and AI-search signal' },
      {
        type: 'p',
        text: 'Google measures real-world mobile speed through **Core Web Vitals** (especially Largest Contentful Paint—how fast your main content appears on screen). In competitive Tri-Cities searches—contractors in Kingsport, medical practices in Johnson City, hospitality in Abingdon, or dealerships in Bristol—faster sites earn better engagement, lower bounce rates, and cleaner crawl efficiency from both Googlebot and AI crawlers.'
      },
      {
        type: 'p',
        text: 'Just as important, when you modernize an older site the right way, you do **not** lose the search equity you already earned. Every legacy URL gets mapped with clean 301 permanent redirects so Google transfers your existing authority straight to the new, faster pages.'
      },
      { type: 'h2', text: 'How to check your own site in 30 seconds' },
      {
        type: 'p',
        text: 'Pull your website up on your phone right now—off Wi-Fi—and tap through two or three pages like a new customer would. Notice how long you wait for images, menus and your phone button to become clickable.'
      },
      {
        type: 'p',
        text: 'If you want exact numbers, run your URL through the free checker on our [AI Web & SEO page](/web-design/), browse our [Tri-Cities website pricing guide](/blog/website-cost-tri-cities/), or call or text Rob at **731-616-5121**. I will tell you straight whether a quick tune-up will do the trick or if a clean rebuild will pay for itself faster.'
      }
    ],
    faqs: [
      {
        q: 'Will rebuilding my WordPress or Wix site hurt my Tri-Cities Google rankings?',
        a: 'No—when done properly, it improves them. We audit your top-performing pages, preserve the local content that works, and put permanent 301 redirects in place from old URLs to new ones so search equity transfers cleanly.'
      },
      {
        q: 'How fast should a local Bristol or Johnson City business website load on a phone?',
        a: 'Ideally in under 1.5 seconds—and modern static/edge-hosted builds routinely paint the first screen in well under 1 second, even on cellular connections around the Tri-Cities.'
      },
      {
        q: 'How much does a full website modernization cost in the Tri-Cities?',
        a: 'Most small and mid-size local business redesigns in Bristol, Johnson City, Kingsport and Abingdon run $1,850 to $3,500 flat-rate, or $3,500 to $6,500 if you add a 24/7 custom-trained AI chatbot and dedicated city landing pages.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  {
    slug: 'ai-advancements-local-business-2026',
    draft: false,
    title: '2026 AI Tools for Tri-Cities Businesses | Wired Digital',
    description:
      'Practical 2026 AI breakthroughs for Bristol, Johnson City, Kingsport and Abingdon businesses: 24/7 AI chatbots, live dashboards and faster sites.',
    h1: '2026 AI Advancements That Actually Help Tri-Cities Businesses (Without the Hype)',
    datePublished: '2026-11-26',
    dateModified: '2026-11-26',
    readMinutes: 6,
    cover: '/blog-ai-advancements-2026.jpg',
    coverAlt: 'Dark glass AI core connecting to frosted glass dashboard and assistant widgets for Tri-Cities businesses by Wired Digital',
    tags: ['AI', 'AI Chatbots', 'Tri-Cities', 'Bristol TN/VA', 'Johnson City TN'],
    related: ['view-ai-chatbots', 'view-custom-dashboards', 'city-bristol', 'city-johnson-city'],
    blocks: [
      {
        type: 'p',
        text: 'If you listen to tech headlines, AI is either about to run your entire company overnight or it is a passing fad. Neither is true. Building custom websites, apps, chatbots and dashboards in **[Bristol](/bristol-tn-va-web-design/)** and across **[Johnson City](/johnson-city-tn-web-design/), [Kingsport](/kingsport-tn-web-design/) and [Abingdon](/abingdon-va-web-design/)** every day gives you a clear view of what actually works right now—and what is still just noise.'
      },
      {
        type: 'callout',
        text: '**Short answer:** The biggest AI shift in 2026 for Tri-Cities businesses is not gimmicky auto-generated content. It is **focused, custom-trained tools**—24/7 assistants that know your exact business, live owner dashboards that surface real buyer intent, and faster custom software that local businesses could never afford a few years ago.'
      },
      { type: 'h2', text: '1. Custom-trained 24/7 AI assistants (not generic chat bubbles)' },
      {
        type: 'p',
        text: 'Early website chatbots were painful to use. They gave robotic answers, got stuck in loops, and frustrated customers into leaving. In 2026, lightweight AI assistants trained specifically on your services, inventory, pricing rules and FAQs are a completely different animal for local contractors, medical practices along State of Franklin, dealerships on Volunteer Parkway, and downtown offices:'
      },
      {
        type: 'ul',
        items: [
          '**They answer real questions at 10:30 PM on a Sunday** when your office is closed—whether someone is checking commercial space availability in downtown Bristol, asking about urgent legal deadlines, or getting a quick estimate range.',
          '**They stay on-rails.** A well-built assistant is restricted to your verified business facts so it never invents policies or prices.',
          '**They capture warm leads cleanly.** Instead of forcing a visitor through a 12-field form, the assistant answers two or three questions naturally and texts or emails you their name, number and full conversation transcript.'
        ]
      },
      { type: 'h2', text: '2. Custom software and live dashboards at small-business pricing' },
      {
        type: 'p',
        text: 'One of the quietest—and biggest—breakthroughs of 2026 is how fast experienced engineers can now ship bespoke business tools. Features that used to require a $50,000 software agency budget and six months of meetings can now be built cleanly in weeks:'
      },
      {
        type: 'ul',
        items: [
          '**Private live admin dashboards** that show what shoppers click, which vehicles or services get the most interest, and when new applications arrive (see our [Fast Track Automotive 30-day live dashboard breakdown](/blog/fast-track-automotive-first-30-days/)).',
          '**Smart intake and triage workflows** that automatically sort urgent leads from general questions so your team calls the hottest prospects first.',
          '**Native mobile and cloud-AI apps** built around real family or business needs—like the work we do alongside our Bristol partner studio, App4That Holdings.'
        ]
      },
      { type: 'h2', text: '3. AI-powered local search discovery (GEO)' },
      {
        type: 'p',
        text: 'Tri-Cities buyers are no longer just typing two keywords into Google—they are having full conversations with Google AI Overviews, ChatGPT, Gemini and Perplexity. Local businesses in Bristol, Johnson City, Kingsport and Abingdon that organize their websites with clean static HTML, structured Schema.org data, clear pricing and an /llms.txt file are showing up as the recommended local choice while older template sites disappear from view. We broke down the full playbook in our [Generative SEO (GEO) guide](/blog/generative-seo-geo-tri-cities/).'
      },
      { type: 'h2', text: 'What is still mostly hype (skip these)' },
      {
        type: 'p',
        text: 'Not everything stamped "AI" is worth your money. In 2026, we still tell Tri-Cities clients to skip:'
      },
      {
        type: 'table',
        head: ['Skip this', 'Why'],
        rows: [
          ['Mass AI-spun blog spam', 'Google and AI search engines ignore generic filler—one honest post with real local numbers beats fifty generic articles.'],
          ['Bloated SaaS subscriptions', 'Paying $200–$500/month forever for generic tools you only use 10% of drains margin fast.'],
          ['Untrained chatbots bolted onto old sites', 'If a bot is not trained on your exact services and connected to your lead workflow, it hurts trust instead of helping.']
        ]
      },
      { type: 'h2', text: 'The bottom line for 2026 and heading into 2027' },
      {
        type: 'p',
        text: 'You do not need ten different AI subscriptions to stay ahead in the Tri-Cities. You need a fast website that Google and AI assistants trust, a clean way to answer and capture visitors after hours, and real visibility into what is bringing in calls.'
      },
      {
        type: 'p',
        text: 'Want to talk through what actually makes sense for your Bristol, Johnson City, Kingsport or Abingdon business—without a sales pitch? Check out our [24/7 AI Chatbots](/ai-chatbots/) and [Custom Dashboards](/custom-dashboards/) pages, or call or text Rob directly at **731-616-5121**.'
      }
    ],
    faqs: [
      {
        q: 'Are AI chatbots worth it for a Tri-Cities service business?',
        a: 'Yes—when trained on your exact services, pricing rules and service areas across Bristol, Johnson City, Kingsport and Abingdon. Most local businesses miss leads after 5 PM and on weekends; a focused 24/7 assistant answers common questions immediately and sends qualified leads straight to your phone.'
      },
      {
        q: 'Will an AI assistant make up wrong answers about my business?',
        a: 'Not when built properly. We restrict each assistant to your verified business facts and set clear handoff rules so unusual questions go straight to you.'
      },
      {
        q: 'How much does it cost to add a custom AI assistant or dashboard in Bristol or Johnson City?',
        a: 'A growth website with a 24/7 custom-trained AI chatbot typically runs $3,500 to $6,500 flat-rate, and custom platforms with a live admin dashboard typically run $5,500 to $12,000+ flat-rate with zero mandatory monthly retainers.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  {
    slug: 'generative-seo-geo-tri-cities',
    draft: false,
    title: 'Generative SEO (GEO) for Tri-Cities Businesses | Wired',
    description:
      'How Google AI Overviews, ChatGPT and Perplexity recommend Bristol, Johnson City, Kingsport and Abingdon businesses—and how to get cited first.',
    h1: 'What Is Generative SEO (GEO) — And Why Tri-Cities Businesses Need It',
    datePublished: '2026-11-12',
    dateModified: '2026-11-12',
    readMinutes: 6,
    cover: '/blog-geo-ai-search.jpg',
    coverAlt: 'Generative SEO and AI search data pathways over Appalachian mountains for Tri-Cities businesses by Wired Digital',
    tags: ['GEO', 'AI Search', 'Local SEO', 'Tri-Cities', 'Bristol TN/VA'],
    related: ['view-web-design', 'view-full-service-marketing', 'city-bristol', 'city-johnson-city'],
    blocks: [
      {
        type: 'p',
        text: 'For twenty years, getting found online meant one thing: showing up in Google\'s ten blue links. Today, a growing share of local buyers in **[Bristol, TN & VA](/bristol-tn-va-web-design/), [Johnson City](/johnson-city-tn-web-design/), [Kingsport](/kingsport-tn-web-design/) and [Abingdon, VA](/abingdon-va-web-design/)** never scroll through ten links at all. They ask Google AI Overviews, ChatGPT, Perplexity or Siri a direct question like "who builds custom websites in Bristol TN?" or "best pre-owned car dealer on Volunteer Parkway"—and call whoever the AI recommends first.'
      },
      {
        type: 'callout',
        text: '**Short answer:** **Generative Engine Optimization (GEO)** is the practice of structuring your website, data and local Tri-Cities business reputation so AI assistants can verify who you are, understand what you do, and confidently recommend you by name.'
      },
      { type: 'h2', text: 'How AI search is different from old-school SEO' },
      {
        type: 'p',
        text: 'Traditional SEO focused heavily on repeating keywords and chasing backlinks. AI answer engines still care about strong local authority, but they read your website much more like a researcher checking facts before making a referral:'
      },
      {
        type: 'table',
        head: ['What matters', 'Traditional SEO', 'Generative SEO (GEO)'],
        rows: [
          ['Goal', 'Rank on page 1 of Google links', 'Get cited and recommended directly inside AI answers'],
          ['How crawlers read', 'Keywords, title tags and backlinks', 'Structured entities, verified facts, FAQs and real proof'],
          ['Hidden pricing', 'Common ("call for a quote")', 'Hurts visibility—AI prefers clear ranges and plain answers'],
          ['Technical layer', 'Basic meta tags and sitemap', 'Full Schema.org JSON-LD graph, static HTML and /llms.txt']
        ]
      },
      {
        type: 'p',
        text: 'If an AI crawler lands on a slow template website full of vague marketing buzzwords and zero structured data, it cannot verify your services, your cities or your track record—so it skips you and recommends a competitor whose site gives clear answers.'
      },
      { type: 'h2', text: 'The 5 building blocks of a GEO-ready Tri-Cities website' },
      {
        type: 'p',
        text: 'When we build or modernize a site at Wired Digital, GEO is baked into the foundation—not bolted on later as an expensive add-on:'
      },
      {
        type: 'ol',
        items: [
          '**Clean, crawlable HTML for AI bots.** Many modern JavaScript sites look blank to AI crawlers like OAI-SearchBot, GPTBot, PerplexityBot and ClaudeBot. Prerendering every service, city and case-study page as fast static HTML ensures every crawler reads 100% of your content on the first pass.',
          '**A connected Schema.org JSON-LD entity graph.** Behind the scenes, structured data explicitly tells search and AI engines your legal name, founder, founding year, phone number, exact service areas (Bristol 37620/24201, Johnson City 37601, Kingsport 37660, Abingdon 24210, Elizabethton and Jonesborough), Google Business Profile map link, and live work examples.',
          '**A dedicated /llms.txt manifest.** Think of /llms.txt as a clean executive summary written specifically for AI models—laying out your core services, transparent pricing, real client results and direct contact info in one structured file.',
          '**Straight answers and FAQ blocks.** People talk to AI in full questions. Publishing clear pricing ranges, turnaround times and real answers (like our [Tri-Cities website pricing guide](/blog/website-cost-tri-cities/)) gives AI engines exact facts they can quote verbatim.',
          '**Consistency everywhere your business appears.** Your website, Google Business Profile, social channels and local directories should agree on your exact name, phone number, cities served and core services.'
        ]
      },
      { type: 'h2', text: 'Does GEO replace Google SEO in Bristol, Johnson City & Kingsport?' },
      {
        type: 'p',
        text: 'No—they reinforce each other. Google still drives the majority of local phone calls across Northeast Tennessee and Southwest Virginia, especially through the Google Map Pack. The good news is that the exact same engineering that earns AI citations—fast mobile load speeds, clean city and service pages, real local case studies and structured schema—also pushes you higher in classic Google Search.'
      },
      { type: 'h2', text: 'How to tell if your current website is invisible to AI' },
      {
        type: 'p',
        text: 'Try this 30-second test today: open ChatGPT, Perplexity and Google on your phone and ask for the best provider of your main service in Bristol, Johnson City, Kingsport or Abingdon. If your business does not show up—or if the AI gets your services, hours or location wrong—your website is not feeding search engines the structured signals they look for.'
      },
      {
        type: 'p',
        text: 'If you want to see how your current site scores on speed, Google SEO and AI readability, try the free diagnostic on our [AI Web & SEO page](/web-design/), or call or text me directly at **731-616-5121**. I will give you an honest look at what is holding your site back and how to fix it.'
      }
    ],
    faqs: [
      {
        q: 'What is the difference between Local SEO and GEO?',
        a: 'Local SEO helps your website rank in traditional Google search results and the local Map Pack. GEO (Generative Engine Optimization) structures your site and business data so AI platforms like Google AI Overviews, ChatGPT and Perplexity can accurately cite and recommend your business.'
      },
      {
        q: 'Do small businesses in Bristol, Johnson City, Kingsport and Abingdon really need GEO yet?',
        a: 'Yes. Local buyers across the Tri-Cities are already using AI Overviews at the top of Google and asking ChatGPT for local recommendations. Getting your site structured now gives you a major head start while most local competitors are still running unoptimized template sites.'
      },
      {
        q: 'What is an llms.txt file?',
        a: 'An /llms.txt file is a plain-text guide hosted on your website that gives AI assistants a clean, accurate summary of your business, services, service areas, pricing and key pages so they do not have to guess.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  {
    slug: 'website-cost-tri-cities',
    draft: false,
    title: 'How Much Does a Website Cost in the Tri-Cities? (2026)',
    description:
      'Real 2026 website pricing for Bristol, Johnson City, Kingsport and Abingdon businesses: what freelancers, agencies and custom studios charge, and why.',
    h1: 'How Much Does a Website Cost in the Tri-Cities? (2026 Pricing Guide)',
    datePublished: '2026-10-27',
    dateModified: '2026-10-27',
    readMinutes: 7,
    cover: '/wired-og-seal-2026.jpg',
    coverAlt: 'Wired Digital, Bristol VA/TN web design studio',
    tags: ['Pricing', 'Website Design', 'Tri-Cities'],
    related: ['view-web-design', 'city-bristol', 'city-johnson-city', 'city-kingsport'],
    blocks: [
      {
        type: 'p',
        text: 'It is the first question almost every business owner asks me, and it is the one most web designers avoid answering in public. So here is a straight answer for businesses in **Bristol, Johnson City, Kingsport and Abingdon**, based on what I quote and what I see other options charging around the region.'
      },
      {
        type: 'callout',
        text: '**Short answer:** most small and mid-size Tri-Cities businesses should expect to spend **$1,850 to $6,500** for a professionally built website. Simple template sites can cost less; custom software like live dashboards or AI tools costs more.'
      },
      { type: 'h2', text: 'Typical website prices in the Tri-Cities' },
      {
        type: 'p',
        text: 'These are typical ranges, not quotes. Every project is different, but this is the landscape a local business owner is shopping in:'
      },
      {
        type: 'table',
        head: ['Option', 'Typical price', 'What you usually get'],
        rows: [
          ['DIY builder (Wix, Squarespace)', '$200 – $600 / year', 'You build it yourself from a template. Monthly fees never stop.'],
          ['Freelancer', '$800 – $2,500', 'A template-based site, often WordPress. Quality varies a lot.'],
          ['Local agency', '$2,500 – $6,000+', 'A designed site, usually WordPress, often with a monthly retainer.'],
          ['Custom studio (like us)', '$1,850 – $6,500', 'Hand-built, fast site with local SEO and AI-search setup included.'],
          ['Custom software / dashboards', '$5,500 – $25,000+', 'Live admin dashboards, AI chatbots, booking or inventory systems.']
        ]
      },
      { type: 'h2', text: 'What actually drives the price' },
      {
        type: 'p',
        text: 'Two websites can look similar on a phone and be thousands of dollars apart. The difference is almost always in these five things:'
      },
      {
        type: 'ol',
        items: [
          '**Number of pages.** A 5-page site for a contractor is a different job than a 25-page site for a medical practice with a page for every service.',
          '**Custom design vs. template.** A template is cheaper up front. A custom design fits your brand and is usually much faster on phones.',
          '**Writing.** If you supply the words, it costs less. If the words need to be written and organized for Google, that is real work.',
          '**Features.** Quote forms, booking, online payments, an AI chatbot or a live admin dashboard each add cost, and each can pay for itself.',
          '**SEO setup.** Page titles, structured data, Google Business Profile alignment and AI-search setup take time. Cheap sites usually skip all of it.'
        ]
      },
      { type: 'h2', text: 'What we charge, and what is included' },
      {
        type: 'p',
        text: 'I publish my pricing because I think you should know the range before you ever pick up the phone. Every project is quoted flat-rate after a free consultation, with **no forced monthly retainer**.'
      },
      {
        type: 'ul',
        items: [
          '**Local Launch & Website Modernization: $1,850 – $3,500.** A custom, mobile-first site (or a rebuild of an outdated one) with local SEO and AI-search structure built in.',
          '**Growth Website + 24/7 AI Chatbot: $3,500 – $6,500.** A larger site plus an AI assistant trained on your business that answers questions and captures leads after hours.',
          '**Custom Platform + Live Admin Dashboard: $5,500 – $12,000+.** Everything above, plus a private dashboard that shows visitors, clicks, calls and leads in real time.'
        ]
      },
      {
        type: 'p',
        text: 'For a real example of that top tier, see how a [live dashboard worked for Fast Track Automotive in Bristol](/blog/fast-track-automotive-first-30-days/).'
      },
      { type: 'h2', text: 'The hidden costs to ask about' },
      {
        type: 'p',
        text: 'The build price is only part of the picture. Before you sign with anyone, ask about these:'
      },
      {
        type: 'ul',
        items: [
          '**Hosting.** Fast modern hosting for a small site is often very cheap. Be cautious of $50–$150 per month "hosting" that is really a retainer.',
          '**Plugin and theme renewals.** WordPress sites often depend on paid plugins that renew every year.',
          '**Who owns the site.** Make sure you own your domain and your code. Some builders and agencies make it hard to leave.',
          '**Updates.** Find out what small text and photo changes cost after launch.',
          '**Redesign cost.** A cheap site that needs replacing in two years is not cheap.'
        ]
      },
      { type: 'h2', text: 'Is a cheap website worth it?' },
      {
        type: 'p',
        text: 'Sometimes, yes. If you are just starting out and mostly need a phone number and hours online, a simple site is fine. But for most established businesses, the website is the first impression for nearly every new customer. A slow, outdated site quietly sends people to the competitor down the road, and you never find out it happened.'
      },
      {
        type: 'p',
        text: 'The right question is not "what is the cheapest website?" It is "what will bring in enough new customers to pay for itself?" For most Tri-Cities businesses I work with, one or two extra jobs a month covers the whole project within the first year.'
      },
      { type: 'h2', text: 'How to get an accurate quote' },
      {
        type: 'p',
        text: 'Have these ready and any designer can give you a real number instead of a guess:'
      },
      {
        type: 'ul',
        items: [
          'Your current website address, if you have one',
          'The services you want people to find you for',
          'The cities or areas you serve',
          'Features you know you need (quote form, booking, chatbot, payments)',
          'Your timeline'
        ]
      },
      {
        type: 'p',
        text: 'If you are in Bristol, Johnson City, Kingsport or Abingdon and want a straight quote, call or text me at **731-616-5121** or use the project form below. I will tell you honestly which tier you need, even if it is the smallest one.'
      }
    ],
    faqs: [
      {
        q: 'How much does a small business website cost in Bristol, TN?',
        a: 'Most small businesses in Bristol and the Tri-Cities spend between $1,850 and $6,500 for a professionally built website. Simple template sites cost less, and custom features like dashboards or AI chatbots cost more.'
      },
      {
        q: 'Do I have to pay a monthly fee for my website?',
        a: 'Not with Wired Digital. Projects are flat-rate with no forced retainer. You will still have small hosting and domain costs, and optional monthly SEO or marketing support is available.'
      },
      {
        q: 'How long does a website take to build?',
        a: 'Most custom websites launch in 2 to 4 weeks. Sites with a live admin dashboard or AI chatbot usually take 3 to 6 weeks.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  {
    slug: 'fast-track-automotive-first-30-days',
    draft: false,
    title: 'Fast Track Automotive: 30 Days of Live Dashboard Data',
    description:
      'What a new dealership website and live admin dashboard showed in its first 30 days in Bristol, TN: 2,751+ visits, 1,719 vehicle clicks and 47 credit apps.',
    h1: 'Fast Track Automotive: What 30 Days of Live Dashboard Data Showed',
    datePublished: '2026-10-27',
    dateModified: '2026-10-27',
    readMinutes: 6,
    cover: '/fasttrack-admin-dash.jpg',
    coverAlt: 'Fast Track Automotive live admin dashboard built by Wired Digital',
    tags: ['Case Study', 'Dashboards', 'Automotive', 'Bristol TN'],
    related: ['case-fasttrack', 'view-custom-dashboards', 'city-bristol'],
    blocks: [
      {
        type: 'p',
        text: '[Fast Track Automotive](https://www.fasttrackbristoltn.com/) is a pre-owned dealership at 2528 Volunteer Parkway in Bristol, TN. Like most independent lots, they had a website that showed their inventory but told them almost nothing about what shoppers were actually doing on it.'
      },
      {
        type: 'p',
        text: 'We built them two things: a fast, mobile-first showroom website, and a private admin dashboard that shows live shopper activity. Here is what the first 30 days of data looked like, and what it taught us.'
      },
      { type: 'h2', text: 'The numbers from the first 30 days' },
      {
        type: 'table',
        head: ['Metric', 'First 30 days'],
        rows: [
          ['Tracked visits', '2,751+'],
          ['Visitor actions (clicks, taps, form steps)', '4,591'],
          ['Vehicle clicks', '1,719'],
          ['Financing clicks', '164'],
          ['Online credit applications', '47'],
          ['Tracked phone calls from the site', '15'],
          ['Shoppers on mobile', 'About 70%']
        ]
      },
      {
        type: 'callout',
        text: '**47 credit applications in 30 days** means 47 people who were serious enough to hand over their information, and the dealership saw each one the moment it came in.'
      },
      { type: 'h2', text: 'What the dashboard shows the owner' },
      {
        type: 'p',
        text: 'The dashboard is not a generic analytics report. It is built around the questions a dealer actually asks:'
      },
      {
        type: 'ul',
        items: [
          '**Live click stream.** Every vehicle view, phone tap and credit-app step as it happens, with a sound alert for new leads.',
          '**Hottest vehicles on the lot.** A live ranking of the units shoppers click most, across 39 vehicles in inventory.',
          '**Hourly traffic.** When shoppers are actually browsing, so staffing and follow-up can match.',
          '**Lead tracking.** Calls, credit applications, QR window-flyer scans and even fuel-calculator use, all in one place.',
          '**CSV export.** One click to hand lead data to the sales team.'
        ]
      },
      { type: 'h2', text: 'Three things the data taught us' },
      { type: 'h3', text: '1. Phones are the showroom' },
      {
        type: 'p',
        text: 'About 70% of shoppers browsed on a phone. That is why the site was designed mobile-first, with big tap targets, fast-loading photos and the call button always within reach. A desktop-first dealer site loses most of its audience before the first photo loads.'
      },
      { type: 'h3', text: '2. The most-clicked vehicles are not always the ones you expect' },
      {
        type: 'p',
        text: 'The live ranking put a Jeep Wrangler Unlimited at the top and an F-150 XLT right behind it. Seeing real demand helps decide which vehicles to feature, which to price aggressively and which to put on social media.'
      },
      { type: 'h3', text: '3. Speed of follow-up matters more than volume' },
      {
        type: 'p',
        text: 'A credit application is most valuable in the first few minutes. Instant alerts mean the team can call while the shopper is still on the site, instead of finding the lead in an inbox hours later.'
      },
      { type: 'h2', text: 'Why a custom dashboard instead of off-the-shelf tools' },
      {
        type: 'p',
        text: 'General analytics tools are built for marketers, not car dealers. They report sessions and bounce rates. A custom dashboard reports the things that sell cars: which vehicles, which shoppers, which leads and how fast. There are also no per-seat software fees, because the dashboard belongs to the dealership.'
      },
      { type: 'h2', text: 'Could this work for your business?' },
      {
        type: 'p',
        text: 'The same approach works anywhere customers browse before they buy: other dealerships, equipment rentals, real estate, contractors with project galleries, or any business with a catalog of products or services. The dashboard is built around whatever your "inventory" is.'
      },
      {
        type: 'p',
        text: 'Projects with a custom live dashboard typically run **$5,500 to $12,000+**. You can see the full breakdown in [how much a website costs in the Tri-Cities](/blog/website-cost-tri-cities/), or read more about [custom dashboards](/custom-dashboards/).'
      }
    ],
    faqs: [
      {
        q: 'What does a dealership admin dashboard track?',
        a: 'The Fast Track dashboard tracks live visitor activity, vehicle clicks, financing clicks, credit applications, phone calls, QR flyer scans and hourly traffic, and ranks the most-viewed vehicles on the lot.'
      },
      {
        q: 'Does a custom dashboard have monthly software fees?',
        a: 'There are no per-seat software fees. The dashboard is built for and owned by the business; ongoing hosting and database costs are usually small.'
      }
    ]
  }
];

// ---------------------------------------------------------------- helpers
export const blogPostPath = (post) => `/blog/${post.slug}/`;

export const publishedPosts = () =>
  BLOG_POSTS.filter((p) => !p.draft).sort((a, b) =>
    b.datePublished.localeCompare(a.datePublished)
  );

export const findPostBySlug = (slug) => BLOG_POSTS.find((p) => p.slug === slug) || null;

export function parseBlogPath(pathname = '') {
  const m = String(pathname).match(/^\/blog(?:\/([a-z0-9-]+))?\/?$/i);
  if (!m) return null;
  return { slug: m[1] || null };
}

const escHtml = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Escapes text, then converts **bold** and [text](url) to HTML. */
export function renderInline(text = '') {
  return escHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const external = /^https?:\/\//i.test(href);
      return `<a href="${href}"${
        external ? ' target="_blank" rel="noopener noreferrer"' : ''
      }>${label}</a>`;
    });
}

export const stripInline = (text = '') =>
  String(text)
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** Renders a post's blocks to an HTML string (shared by React + prerender). */
export function renderBlocksHtml(blocks = []) {
  return blocks
    .map((b) => {
      switch (b.type) {
        case 'h2':
          return `<h2>${escHtml(b.text)}</h2>`;
        case 'h3':
          return `<h3>${escHtml(b.text)}</h3>`;
        case 'p':
          return `<p>${renderInline(b.text)}</p>`;
        case 'callout':
          return `<div class="blog-callout"><p>${renderInline(b.text)}</p></div>`;
        case 'ul':
          return `<ul>${b.items.map((i) => `<li>${renderInline(i)}</li>`).join('')}</ul>`;
        case 'ol':
          return `<ol>${b.items.map((i) => `<li>${renderInline(i)}</li>`).join('')}</ol>`;
        case 'table':
          return `<div class="blog-table-wrap"><table><thead><tr>${b.head
            .map((h) => `<th>${escHtml(h)}</th>`)
            .join('')}</tr></thead><tbody>${b.rows
            .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
            .join('')}</tbody></table></div>`;
        default:
          return '';
      }
    })
    .join('\n');
}

export function formatPostDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[m - 1]} ${d}, ${y}`;
}

// ------------------------------------------------------- full page markup
// One renderer for both the React BlogView and the static prerender, so the
// HTML crawlers read is identical to what visitors see.
import { getSeoPageById } from './seoPages.js';

const PHONE = '731-616-5121';
const PHONE_HREF = 'tel:+17316165121';

function postCardHtml(post) {
  return `
      <a class="blog-card" href="${blogPostPath(post)}">
        <img class="blog-card-img" src="${post.cover}" alt="${escHtml(post.coverAlt)}" loading="lazy" decoding="async" />
        <div class="blog-card-body">
          <span class="blog-meta">${formatPostDate(post.datePublished)} • ${post.readMinutes} min read</span>
          <h2 class="blog-card-title">${escHtml(post.h1)}</h2>
          <p>${escHtml(post.description)}</p>
          <span class="blog-card-more">Read the post →</span>
        </div>
      </a>`;
}

export function renderBlogIndexHtml() {
  const posts = publishedPosts();
  const list = posts.length
    ? `<div class="blog-grid">${posts.map(postCardHtml).join('')}</div>`
    : `<p class="blog-empty">New posts are on the way. In the meantime, call or text Rob at <a href="${PHONE_HREF}">${PHONE}</a>.</p>`;
  return `
  <div class="blog-shell">
    <nav class="seo-intro-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> › <span aria-current="page">Blog</span></nav>
    <header class="blog-index-head">
      <span class="seo-intro-eyebrow">Wired Digital • Bristol, VA/TN</span>
      <h1 class="seo-intro-h1">${escHtml(BLOG_INDEX.h1)}</h1>
      <p class="seo-intro-lead">${escHtml(BLOG_INDEX.intro)}</p>
    </header>
    ${list}
  </div>`;
}

export function renderBlogPostHtml(post) {
  const related = (post.related || [])
    .map((id) => getSeoPageById(id))
    .filter(Boolean)
    .map((p) => `<li><a href="${p.path}">${escHtml(p.h1)}</a></li>`)
    .join('');
  const faqs = (post.faqs || []).length
    ? `
      <section class="seo-intro-faqs blog-faqs">
        <h2>Common questions</h2>
        ${post.faqs.map((f) => `<details><summary>${escHtml(f.q)}</summary><p>${escHtml(f.a)}</p></details>`).join('\n        ')}
      </section>`
    : '';
  const draftBanner = post.draft
    ? `<div class="blog-draft-banner">DRAFT FOR REVIEW: not listed on the blog and hidden from Google until published.</div>`
    : '';
  const updated =
    post.dateModified && post.dateModified !== post.datePublished
      ? ` • Updated ${formatPostDate(post.dateModified)}`
      : '';

  return `
  <article class="blog-shell blog-article">
    ${draftBanner}
    <nav class="seo-intro-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/blog/">Blog</a> › <span aria-current="page">${escHtml(post.tags[0] || 'Post')}</span></nav>
    <header class="blog-post-head">
      <div class="blog-tags">${post.tags.map((t) => `<span class="seo-intro-eyebrow">${escHtml(t)}</span>`).join('')}</div>
      <h1 class="seo-intro-h1">${escHtml(post.h1)}</h1>
      <p class="blog-meta">By <strong>${escHtml(BLOG_AUTHOR.name)}</strong> • ${formatPostDate(post.datePublished)}${updated} • ${post.readMinutes} min read</p>
    </header>
    <img class="blog-cover" src="${post.cover}" alt="${escHtml(post.coverAlt)}" decoding="async" />
    <div class="blog-body">
      ${renderBlocksHtml(post.blocks)}
    </div>
    ${faqs}
    <aside class="blog-author">
      <img src="${BLOG_AUTHOR.image}" alt="${escHtml(BLOG_AUTHOR.name)}" width="56" height="56" loading="lazy" />
      <div>
        <strong>${escHtml(BLOG_AUTHOR.name)}</strong>
        <span>${escHtml(BLOG_AUTHOR.role)}</span>
        <p>${escHtml(BLOG_AUTHOR.bio)}</p>
      </div>
    </aside>
    ${related ? `<nav class="blog-related" aria-label="Related pages"><h2>Related</h2><ul>${related}</ul></nav>` : ''}
    <div class="blog-cta">
      <p><strong>Have a project in mind?</strong> Get a straight answer and a flat-rate quote.</p>
      <div class="seo-intro-actions">
        <a class="btn-wired-yellow" href="#direct-contact-card">START A PROJECT</a>
        <a class="btn-wired-outline" href="${PHONE_HREF}">CALL OR TEXT ${PHONE}</a>
      </div>
    </div>
  </article>`;
}
