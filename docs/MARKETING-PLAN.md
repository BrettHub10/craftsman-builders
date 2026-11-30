# Craftsman Builders — Winter 2026/27 Marketing Plan

**Goal:** Fill the spring 2027 build calendar. Winter is when people *plan* additions, decks and in-law suites, so the aim is to be the builder they find, trust, and call between now and March.

**How it works:** Google Business Profile and the website bring in free local traffic. Google Ads adds paid traffic you can control. Reviews and real project photos are what turn those visits into calls. Everything below supports one of those three.

---

## Phase 0: Foundations (this week, before spending any ad money)

| # | Task | Who | Status |
|---|------|-----|--------|
| 0.1 | **Confirm where the site is hosted** and that craftsmanbuildersllc.com loads. GitHub Pages is *not* enabled on this repo, so it's hosted somewhere else or not live yet. | Brett | ☐ |
| 0.2 | **Fix the contact form.** The old form only opened the visitor's email app, which silently fails for most phone users and anyone on webmail, so leads were probably being lost. The site now supports Web3Forms (free): sign up at web3forms.com with `info@craftsmanbuildersllc.com`, then paste the key into `CONFIG.web3formsKey` in `script.js`. | Brett | Done (key added) — needs a live test submission |
| 0.3 | **Check that email works end to end.** (a) Send an email to info@ from a personal Gmail and confirm it arrives. (b) Reply from info@ and confirm it lands in the Gmail **inbox**, not spam. (c) Check the DNS records: MX (where mail is delivered), SPF, DKIM and DMARC (anti-spam settings). Without them, Barry's estimates may land in spam. mxtoolbox.com → "Domain Health" checks all of these in one go. (d) Submit the website form and confirm it arrives. | Brett | ☐ |
| 0.4 | **Make sure Barry sees leads quickly.** Forward info@ to his phone's mail app or Gmail. The site promises a reply within one business day, and speed decides most contractor jobs. | Brett + Barry | ☐ |
| 0.5 | **Google Analytics 4**: create a property and paste the `G-…` ID into `CONFIG.ga4Id`. Mark `generate_lead` and `phone_click` as Key Events. The site already sends both events. | Brett | Code done, ID needed |
| 0.6 | **Google Search Console**: verify the domain (DNS TXT record), submit `sitemap.xml`, and request indexing. This also answers "how much traffic do we get?", since it shows search impressions and clicks going back 16 months. | Brett | ☐ |

## Phase 1: Google Business Profile (highest-impact free item)

For "deck builder near me"-type searches, the Map pack listings sit above the website results. GBP is also a major source for AI assistants when they answer "who's a good contractor in Bedford NH".

- Create or claim the profile at business.google.com. Set it up as a **service-area business**, so the street address stays hidden and you list towns instead: Bedford, Manchester, Nashua, Merrimack, Amherst, Goffstown, Hooksett, Londonderry.
- Primary category **General contractor**. Secondary categories: Deck builder, Home builder, Remodeler, Construction company.
- Add every service, the phone number, the website, hours, and **at least 10 real photos** of finished work, plus Barry's photo and the logo.
- Verification is usually a video call or a postcard. Start it now, because it can take 1–2 weeks.
- **Reviews:** ask 5–10 past clients and colleagues who've seen Barry's work for a Google review. Send them the direct review link from GBP. This is the most important trust signal a new LLC has. Reply to every review.
- Post a GBP update every 1–2 weeks (a project photo with 2 sentences). "Winter is the time to plan your spring addition" is a good first post.

## Phase 2: Website upgrades

**Done in this branch:**
- Structured data (`GeneralContractor` + `Person` + `FAQPage` schema) so Google and AI assistants know the business name, services, service area, phone and founder.
- New FAQ section aimed at the questions people ask Google and ChatGPT (permits, NH ADU rules, winter planning, service area).
- `llms.txt`, a plain-text summary written for AI crawlers, plus `robots.txt` and `sitemap.xml`.
- Phone number now clickable everywhere (nav, hero, contact, footer) and tracked as a conversion.
- The contact form now posts to a real backend, with success and error messages and a spam trap.
- Sharper title and meta description (including the town and phone number), Open Graph tags so links look good in texts and Facebook, a canonical URL, faster font loading, image size hints, and an automatic copyright year.

**Needs Barry's input, before ads go live:**
1. **Real project photos.** This is the single biggest weakness: the portfolio section is all grey placeholders, and paid visitors will bounce off it. Even phone photos of 6–10 past jobs (from Gifford Construction, All American or Stabile, where it's fine to show them) are far better than placeholders. Is the hero house photo his work? If it's stock, replace it.
2. **"Licensed & Insured" claim.** New Hampshire has no statewide general-contractor license. Unless Barry holds a specific license, change this to "Fully Insured", and list the carrier/coverage if possible. Overstating it is a liability and a Google Ads policy risk.
3. **The career timeline** says "2018 – Present, Senior PM at Stabile Companies" and also "Now, Founder". Clients will wonder whether this is a side business. Decide on the framing (e.g. "2018–2025").
4. **The service-area towns** listed in the schema and FAQ are my best guess for a Bedford base. Confirm or edit them.
5. **2–3 testimonials** with first name + town.

**Next website build (Phase 2b, once photos exist):**
- Separate pages for each service (e.g. `/home-additions-nh/`, `/deck-builder-bedford-nh/`, `/in-law-suites-nh/`). A single-page site can only rank for one topic. Separate pages also give each ad group a matching landing page, which raises the Quality Score and lowers what you pay per click.
- A real portfolio/gallery page with captions ("12×16 composite deck, Bedford NH").
- One or two helpful articles that AI assistants and Google like to cite: "What does a home addition cost in southern NH (2027)?" and "NH ADU rules by town: what to know before building an in-law suite."
- Design refresh ideas, based on what works for contractor sites: a sticky "Call / Free Estimate" bar on mobile, before/after photo sliders, a review strip with Google stars near the top, and a "How it works" 4-step process section (Consult → Estimate → Permits → Build).

## Phase 3: Google Ads (start once Phase 0 tracking is working)

**Setup:** Create the account in **Expert mode** at ads.google.com. Skip the "Smart campaign" wizard, which wastes budget on contractors. Link it to GA4 and import the conversions, or use the Ads tag: paste `AW-…` and the conversion labels into `CONFIG` in `script.js`. Barry's card goes in billing. Brett can be added as an admin.

**Campaign 1: Search, "High-intent projects"**
- Location: about 20–25 mi radius around Bedford, set to "**Presence**: people in or regularly in" (not "interest in"). Otherwise you pay for clicks from Florida.
- Budget: **$25–35/day** to start (~$750–1,000/mo). Home-improvement clicks in southern NH cost roughly $6–15 each, so expect about 3–6 leads a month at the start, improving as the campaign learns. One addition job pays for years of ads.
- Bidding: **Maximize Clicks with a ~$12 max CPC cap** for the first 2–4 weeks. Switch to Maximize Conversions once there are 15+ conversions.
- Ad groups, in phrase/exact match:
  - Additions: "home addition contractor nh", "home addition builder", "room addition near me", "add a bedroom addition"
  - In-law: "in law suite builder", "adu builder nh", "in law apartment addition"
  - Decks: "deck builder", "deck contractor bedford nh", "composite deck installation". Lower the bids until about February, then push them for the spring rush.
  - Remodel: "basement finishing nh", "kitchen remodel contractor manchester nh"
- Negative keywords (searches to exclude): jobs, careers, salary, diy, how to build, plans, home depot, lowes, free, rental, mobile home, permit form, osha
- Assets: call asset with the (603) number (track calls as conversions), sitelinks to each section, callouts ("35+ Years in NH", "Free Estimates", "Permits Handled"), structured snippets with the services, and an image asset (needs real photos).
- **Winter message:** "Plan your spring addition now and be first on the schedule. Free estimate."

**Campaign 2 (consider): Google Local Services Ads**, the "Google Guaranteed" pay-per-lead listings above the regular ads. Check whether "General Contractor" is offered for the Bedford NH area. It needs a background check and proof of insurance, and it works best once the GBP has reviews.

**Weekly 15-minute check:** look at the Search Terms report and add negatives for irrelevant searches, then review cost per lead and lead quality. Tell Brett which leads were real jobs.

## Phase 4: Ongoing and cheap

- Listings with consistent name, phone and town everywhere: Bing Places (import from GBP), Apple Business Connect, Houzz, Nextdoor business page, Facebook page, the BBB, and a local chamber (Bedford/Greater Manchester). Consistent listings help both Map rankings and AI answers.
- Nextdoor and local Facebook groups: Barry posting a finished project with photos works very well for contractors.
- Ask every finished client for a Google review, plus permission to photograph the job.
- Every month, ask ChatGPT, Gemini and Google AI Mode "best contractor for a home addition in Bedford NH" and note whether Craftsman Builders shows up. That's the GEO scorecard.

## Timeline

| When | Milestone |
|------|-----------|
| Week of Dec 1 | Phase 0 done, GBP created and verification started, photos collected from Barry |
| Mid-Dec | Site content fixes (photos, insurance wording, timeline), first reviews in, ads account built |
| Late Dec / early Jan | Ads go live (Search campaign 1) |
| Jan–Feb | Service pages and gallery built; weekly ad tuning; GBP posts |
| March | Raise deck/outdoor bids for the spring push; consider LSA |

## Numbers to watch (monthly)

Calls and form leads (GA4 Key Events), cost per lead in Ads, GBP calls and direction requests, Search Console clicks, number of Google reviews, and leads → estimates → signed jobs (keep a simple sheet).
