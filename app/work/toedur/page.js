"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ModalProvider, ModalTrigger, ModalRoot } from "@/components/Modal";
import { DeviceChipsProvider, DeviceChip, DeviceReadout } from "@/components/DeviceChips";
import TabGroup from "@/components/TabGroup";
import ThemeToggle from "@/components/ThemeToggle";
import PrototypeDock from "@/components/PrototypeDock";

const MODALS = {"m-role":{"eyebrow":"Role","title":"Web Design Manager","body":"<p>Owned the mentor + mentee experience end-to-end. Managed a 3-person design team. Shipped a v1 web app with 200 onboarded mentors.</p>"},"m-industry":{"eyebrow":"Industry","title":"EdTech · Mentorship","body":"<p>Student-to-mentor marketplace. Adjacent: LinkedIn Learning, ADPList, region-specific programs.</p>"},"m-skills":{"eyebrow":"Skills","title":"Marketplace UX · Matching","body":"<p>Marketplace UX · Matching algorithms · Async messaging · Scheduling UX · Profile design.</p>"},"m-timeline":{"eyebrow":"Timeline","title":"8 weeks","body":"<p>March – May 2024 · 8 weeks. Rapid build against a fixed launch window.</p>"},"m-current":{"eyebrow":"Current Problem","title":"Current Problem","body":"<p>Mentorship is high-friction. Students hesitate to \"waste a mentor's time\"; mentors find it hard to filter quality requests. Async-first messaging removes the booking pressure.</p><ul><li>Students didn't know who to ask, what to ask, or when to ask — mentorship had no on-ramp.</li><li>Existing platforms felt transactional (\"book a call\") — students wanted lower-stakes async first.</li><li>Mentors' availability lived on calendars no one could see; back-and-forth scheduling killed momentum.</li><li>No browsing pattern — students bounced from category to category without finding their match.</li></ul>"},"m-why":{"eyebrow":"Why It Matters","title":"Why It Matters","body":"<p>Mentorship isn't a calendar problem; it's a permission problem. The UX has to give students permission to ask, and mentors permission to decline.</p><ul><li>Career outcomes in early adulthood correlate strongly with mentorship access — and it's deeply unequal.</li><li>Mentor supply is the bottleneck in any marketplace; their UX has to feel like a 5-minute commitment, not 5 hours.</li><li>Async-first lowers the activation energy by an order of magnitude — students will message before they'll book.</li></ul>"},"m-validation":{"eyebrow":"Validation","title":"Validation Plan","body":"<p>Two-sided NPS — mentor + mentee — surveyed at 30 days. Conversation completion rate tracked end-to-end.</p><ul><li>Message-send rate: % of profile views that result in an outbound message. Target 12%.</li><li>Mentor reply rate: target 60% reply within 48 hrs.</li><li>Time-to-first-conversation: target &lt; 24 hrs from signup.</li><li>Mentor NPS — easy to filter requests without feeling rude.</li></ul>"},"m-u-01":{"eyebrow":"Segment · Primary","title":"Students","body":"<p>University students, 18–24. Looking for industry context and \"what's next\" guidance.</p>"},"m-u-02":{"eyebrow":"Segment · Supply","title":"Mentors","body":"<p>Industry professionals, 5–20 yrs experience. Want to help but have limited time.</p>"},"m-u-03":{"eyebrow":"Segment · Partner","title":"Universities","body":"<p>Career-services offices using Toedur as their mentorship layer.</p>"},"m-s-0":{"eyebrow":"Screen","title":"Discover · Mentors","body":"<p>One of the eight key surfaces from the shipped product. Designed to async-first messaging.</p>"},"m-s-1":{"eyebrow":"Screen","title":"Mentor profile","body":"<p>One of the eight key surfaces from the shipped product. Designed to discovery without overwhelm.</p>"},"m-s-2":{"eyebrow":"Screen","title":"Conversation","body":"<p>One of the eight key surfaces from the shipped product. Designed to mentor experience that respects time.</p>"},"m-s-3":{"eyebrow":"Screen","title":"Mentor dashboard","body":"<p>One of the eight key surfaces from the shipped product. Designed to async-first messaging.</p>"},"m-s-4":{"eyebrow":"Screen","title":"Onboarding · Student","body":"<p>One of the eight key surfaces from the shipped product. Designed to discovery without overwhelm.</p>"},"m-s-5":{"eyebrow":"Screen","title":"University admin","body":"<p>One of the eight key surfaces from the shipped product. Designed to mentor experience that respects time.</p>"}};

const DEVICE_COPY = {"web":"<strong>Desktop Web</strong> — primary discovery surface. Profile browsing, async messaging, scheduled calls.","mobile":"<strong>Mobile Web</strong> — message-heavy. Optimised for chat reading, quick \"thank you\" replies.","mentor":"<strong>Mentor Dashboard</strong> — request filtering, calendar block-out, reply templates for common questions."};

function ToedurProcess() {
  const [phase, setPhase] = useState(0);
  const [page, setPage] = useState("home");
  return (
    <section className="proj-section td-hcd" id="process">
      <div className="kicker"><span className="kicker-num">04</span><h2 className="kicker-title">Process · Human-Centred Design</h2></div>
      <p className="ps-sub">Four key pages taken through one HCD loop: map what each audience needs, gather inspiration, wireframe in lo-fi, then ship hi-fi. Pick a phase on the rail, then a page.</p>
      <div className="process-rail">
        <div className="rail-line"><div className="rail-fill" id="railFill" style={{ width: `${(phase / 3) * 100}%` }}></div></div>
        <div className="rail-steps">
          <button type="button" className={phase === 0 ? "rail-step active" : "rail-step"} data-phase="0" onClick={() => setPhase(0)}>Empathise<br /><span>Mind maps</span></button>
          <button type="button" className={phase === 1 ? "rail-step active" : "rail-step"} data-phase="1" onClick={() => setPhase(1)}>Ideate<br /><span>Visual inspiration</span></button>
          <button type="button" className={phase === 2 ? "rail-step active" : "rail-step"} data-phase="2" onClick={() => setPhase(2)}>Prototype<br /><span>Lo-fi wireframes</span></button>
          <button type="button" className={phase === 3 ? "rail-step active" : "rail-step"} data-phase="3" onClick={() => setPhase(3)}>Deliver<br /><span>Hi-fi design</span></button>
        </div>
      </div>
      <div className="hcd-pages" id="hcdPages">
        <button type="button" className={page === "home" ? "hcd-page active" : "hcd-page"} onClick={() => setPage("home")}>Homepage</button>
        <button type="button" className={page === "become" ? "hcd-page active" : "hcd-page"} onClick={() => setPage("become")}>Become an Edur</button>
        <button type="button" className={page === "listing" ? "hcd-page active" : "hcd-page"} onClick={() => setPage("listing")}>Edur Listing</button>
        <button type="button" className={page === "profile" ? "hcd-page active" : "hcd-page"} onClick={() => setPage("profile")}>Edur Profile</button>
      </div>
      <div className="hcd-stage">

        {/* Phase 1 · Empathise — mind maps */}
        <div className={phase === 0 ? "hcd-phase active" : "hcd-phase"} data-phase="0">
          <figure className={page === "home" ? "hcd-fig active" : "hcd-fig"} data-page="home">
            <a className="hcd-img" href="/work/toedur/home-mindmap.jpg" target="_blank" rel="noopener"><img src="/work/toedur/home-mindmap.jpg" alt="Homepage mind map: top nav, value proposition, CTAs, footer, contact form, testimonials and features" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Mind map · Homepage</div>
              <h4>One page, two front doors</h4>
              <p>The homepage map split every visitor into two intents: students who want to find an Edur, and graduates who want to become one. The rest of the IA hangs off those two CTAs.</p>
              <ul>
                <li><b>Top nav:</b> language selection, sign in (manual, Google, Apple, Facebook), Find an Edur → list and profile, Toedur Language, podcast, optional dark mode.</li>
                <li><b>Value proposition:</b> personalised approach, experienced guidance, a supportive community, up-to-date learning, social proof.</li>
                <li><b>Team note:</b> each Edur should present like an advert, with a video, their position, where they studied and a real photo.</li>
              </ul>
              <div className="hcd-chips"><span>Information architecture</span><span>Dual CTA</span><span>Social proof</span></div>
            </figcaption>
          </figure>
          <figure className={page === "become" ? "hcd-fig active" : "hcd-fig"} data-page="become">
            <a className="hcd-img" href="/work/toedur/become-mindmap.jpg" target="_blank" rel="noopener"><img src="/work/toedur/become-mindmap.jpg" alt="Become an Edur mind map: value proposition, process, KYC requirements, verification status and view" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Mind map · Become an Edur</div>
              <h4>Earn trust before asking for documents</h4>
              <p>Becoming an Edur means handing over identity details, so the map puts the why (value proposition and a short process summary) before the ask.</p>
              <ul>
                <li><b>KYC requirements:</b> profile photo, full name, a bio on what motivates you to be an Edur, personal and student email, university and department, date of birth, country of study, nationality.</li>
                <li><b>Verification:</b> explain the process up front, then a status tracker. In progress shows the expected wait, Completed confirms, and Rejected explains why and what to fix.</li>
              </ul>
              <div className="hcd-chips"><span>KYC</span><span>Status tracking</span><span>Supply onboarding</span></div>
            </figcaption>
          </figure>
          <figure className={page === "listing" ? "hcd-fig active" : "hcd-fig"} data-page="listing">
            <a className="hcd-img" href="/work/toedur/listing-mindmap.jpg" target="_blank" rel="noopener"><img src="/work/toedur/listing-mindmap.jpg" alt="Edur listing mind map: card section view, detailed profile, CTA, filter and sort" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Mind map · Edur Listing</div>
              <h4>Decide what a card shows before drawing the grid</h4>
              <p>Before any grid was drawn, the listing map settled what a single Edur card has to answer at a glance.</p>
              <ul>
                <li><b>Card:</b> photo, name, location, language, specialisation, short description, rates, rating, subscriber count.</li>
                <li><b>Card actions:</b> Message and Request meeting on every card, plus a link through to the full profile.</li>
                <li><b>Filter:</b> nationality, country, services, university → department, languages. <b>Sort:</b> popularity, number of reviews, best rating.</li>
              </ul>
              <div className="hcd-chips"><span>Card anatomy</span><span>Filtering</span><span>Discovery</span></div>
            </figcaption>
          </figure>
          <figure className={page === "profile" ? "hcd-fig active" : "hcd-fig"} data-page="profile">
            <a className="hcd-img" href="/work/toedur/profile-mindmap.jpg" target="_blank" rel="noopener"><img src="/work/toedur/profile-mindmap.jpg" alt="Edur profile mind map: My Edur profile and Another Edur profile branches" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Mind map · Edur Profile</div>
              <h4>Two views of the same profile</h4>
              <p>The map separates <em>My Edur profile</em>, seen by the owner, from <em>Another Edur&apos;s profile</em>, seen by a student. Both use the same data for different jobs.</p>
              <ul>
                <li><b>Owner:</b> profile-completion progress, my schedule (pending, complete, upcoming), reviews, edit and share profile.</li>
                <li><b>Visitor:</b> course and university, about, location, badges, rating, specialty, resume, languages, availability status.</li>
                <li><b>Stats card:</b> students, consulting sessions, total hours and honours. <b>Actions:</b> request a meeting (date and time) or send a message.</li>
              </ul>
              <div className="hcd-chips"><span>Role-based views</span><span>Scheduling</span><span>Credibility</span></div>
            </figcaption>
          </figure>
        </div>

        {/* Phase 2 · Ideate — visual inspiration */}
        <div className={phase === 1 ? "hcd-phase active" : "hcd-phase"} data-phase="1">
          <figure className={page === "home" ? "hcd-fig active" : "hcd-fig"} data-page="home">
            <a className="hcd-img" href="/work/toedur/home-inspo.jpg" target="_blank" rel="noopener"><img src="/work/toedur/home-inspo.jpg" alt="Homepage image inspiration gallery: landing pages, illustrations, photography and colour-block layouts" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Visual inspiration · Homepage</div>
              <h4>A wide net, then clusters</h4>
              <p>An image gallery of bold landing pages, illustrated characters, photo-led education sites and colour-block grids, grouped into clusters to find a tone that felt young but still credible.</p>
              <ul>
                <li>Photos of real students over generic illustration.</li>
                <li>Big, confident sans-serif headlines.</li>
                <li>Blocks of solid colour to separate sections.</li>
              </ul>
              <div className="hcd-chips"><span>Tone</span><span>Photography</span><span>Colour blocking</span></div>
            </figcaption>
          </figure>
          <figure className={page === "become" ? "hcd-fig active" : "hcd-fig"} data-page="become">
            <a className="hcd-img" href="/work/toedur/become-inspo.jpg" target="_blank" rel="noopener"><img src="/work/toedur/become-inspo.jpg" alt="Become an Edur visual inspiration: case-study flows, step-based onboarding and confirmation screens" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Visual inspiration · Become an Edur</div>
              <h4>Borrowing from step-by-step flows</h4>
              <p>References for multi-step onboarding: case-study storytelling, stepper layouts and friendly confirmation screens.</p>
              <ul>
                <li>A stepper that always shows where you are.</li>
                <li>Different states for in progress, done and needs attention.</li>
                <li>A warm &quot;thank you&quot; moment once the application is sent.</li>
              </ul>
              <div className="hcd-chips"><span>Stepper</span><span>Status states</span></div>
            </figcaption>
          </figure>
          <figure className={page === "listing" ? "hcd-fig active" : "hcd-fig"} data-page="listing">
            <a className="hcd-img" href="/work/toedur/listing-inspo.jpg" target="_blank" rel="noopener"><img src="/work/toedur/listing-inspo.jpg" alt="Edur listing visual inspiration: mentor directories, course dashboards and team pages" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Visual inspiration · Edur Listing</div>
              <h4>Directory and dashboard patterns</h4>
              <p>Tutor directories, course dashboards and team pages, compared on card density, where the filters sit, and how quickly a face and a rating register.</p>
              <ul>
                <li>Round avatars above the card read as people rather than products.</li>
                <li>Filters across the top, not in a sidebar, to keep three columns.</li>
                <li>Soft, warm card colours keep a dense grid feeling calm.</li>
              </ul>
              <div className="hcd-chips"><span>Card density</span><span>Filter placement</span></div>
            </figcaption>
          </figure>
          <figure className={page === "profile" ? "hcd-fig active" : "hcd-fig"} data-page="profile">
            <a className="hcd-img" href="/work/toedur/profile-current.jpg" target="_blank" rel="noopener"><img src="/work/toedur/profile-current.jpg" alt="Audit of the current Edur grid and profile screens" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Audit · Edur Profile</div>
              <h4>Starting from the current screens</h4>
              <p>Before redesigning, we audited the live Edur grid and profile: rows of identical cards, the same blue button on every card, and a single-column profile where the bio and a photo gallery came before availability and reviews.</p>
              <ul>
                <li>Bring availability and the request action to the top.</li>
                <li>Give each card a clear hierarchy: face, name, rating, then action.</li>
              </ul>
              <div className="hcd-chips"><span>Heuristic audit</span><span>Hierarchy</span></div>
            </figcaption>
          </figure>
        </div>

        {/* Phase 3 · Prototype — lo-fi wireframes */}
        <div className={phase === 2 ? "hcd-phase active" : "hcd-phase"} data-phase="2">
          <figure className={page === "home" ? "hcd-fig active" : "hcd-fig"} data-page="home">
            <a className="hcd-img" href="/work/toedur/home-wire.jpg" target="_blank" rel="noopener"><img src="/work/toedur/home-wire.jpg" alt="Two lo-fi homepage wireframe directions side by side" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Lo-fi · Homepage</div>
              <h4>Two directions, side by side</h4>
              <p>We wireframed two homepages in parallel. One is a classic stacked page: Find your Edur, Why Toedur, About, How it works, Become an Edur, Choose your Edur, Other services, Get in touch. The other is denser, with a yellow accent and podcast and testimonial blocks.</p>
              <ul>
                <li>The second direction won. Its &quot;How Toedur works&quot; strip became the four-step roadmap.</li>
                <li>&quot;Choose your Edur&quot; cards became the photo cards in the hero.</li>
              </ul>
              <div className="hcd-chips"><span>Layout exploration</span><span>Content order</span></div>
            </figcaption>
          </figure>
          <figure className={page === "become" ? "hcd-fig active" : "hcd-fig"} data-page="become">
            <a className="hcd-img" href="/work/toedur/become-wire.jpg" target="_blank" rel="noopener"><img src="/work/toedur/become-wire.jpg" alt="Become an Edur lo-fi wireframe: hero, benefits, requirements, verification process and footer" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Lo-fi · Become an Edur</div>
              <h4>Benefits, then requirements, then verification</h4>
              <p>The page follows the mind map from top to bottom, so trust is built before anything is asked for.</p>
              <ul>
                <li><b>Hero:</b> a &quot;Start&quot; CTA, with Benefits, Facts &amp; info and Process cards underneath.</li>
                <li><b>Requirements:</b> a numbered checklist so applicants know what to prepare.</li>
                <li><b>Verification:</b> In progress, Completed and Rejected states, plus a three-step &quot;How we verify you&quot; timeline.</li>
              </ul>
              <div className="hcd-chips"><span>Progressive disclosure</span><span>Trust</span></div>
            </figcaption>
          </figure>
          <figure className={page === "listing" ? "hcd-fig active" : "hcd-fig"} data-page="listing">
            <a className="hcd-img" href="/work/toedur/listing-wire.jpg" target="_blank" rel="noopener"><img src="/work/toedur/listing-wire.jpg" alt="Edur listing lo-fi wireframes: card grid with filters, and the inline preview state" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Lo-fi · Edur Listing</div>
              <h4>Grid, then an inline preview</h4>
              <p>A signed-in sub-header (My Edurs, Find Edurs, Saved Edurs), a search and filter bar, then a three-column card grid. Each card has a heart to save and Message and Schedule buttons.</p>
              <ul>
                <li>A sort popover offers popularity, number of views and rating.</li>
                <li>&quot;See more&quot; opens an inline preview with the Edur&apos;s intro video, without leaving the page.</li>
              </ul>
              <div className="hcd-chips"><span>Save for later</span><span>Inline preview</span><span>Pagination</span></div>
            </figcaption>
          </figure>
          <figure className={page === "profile" ? "hcd-fig active" : "hcd-fig"} data-page="profile">
            <a className="hcd-img" href="/work/toedur/profile-wire.jpg" target="_blank" rel="noopener"><img src="/work/toedur/profile-wire.jpg" alt="Edur profile lo-fi wireframes: three owner header options and the visitor profile" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Lo-fi · Edur Profile</div>
              <h4>Owner and visitor layouts</h4>
              <p>Three header options for <em>My Edur profile</em>, each with a completion bar and prompts to add a photo, resume and media. Below them sit a resume timeline, a schedule calendar and reviews.</p>
              <ul>
                <li>The visitor view adds a sticky <b>Free meeting request</b> card.</li>
                <li>Availability uses a calendar with time slots and a time-zone label, so students can book without messaging back and forth.</li>
              </ul>
              <div className="hcd-chips"><span>Completion nudges</span><span>Booking</span></div>
            </figcaption>
          </figure>
        </div>

        {/* Phase 4 · Deliver — hi-fi */}
        <div className={phase === 3 ? "hcd-phase active" : "hcd-phase"} data-phase="3">
          <figure className={page === "home" ? "hcd-fig active" : "hcd-fig"} data-page="home">
            <a className="hcd-img" href="/work/toedur/web-hero.jpg" target="_blank" rel="noopener"><img src="/work/toedur/web-hero.jpg" alt="Hi-fi homepage hero: Join Toedur community" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Hi-fi · Homepage</div>
              <h4>Join Toedur community</h4>
              <p>The two CTAs from the mind map, Become an Edur and Log in, lead the hero. Edur cards with a country flag and rating answer &quot;who are these people?&quot; right away, and the Other Services chips work as a second navigation.</p>
              <a className="hcd-link" href="#screens">See every hi-fi screen ↓</a>
            </figcaption>
          </figure>
          <figure className={page === "become" ? "hcd-fig active" : "hcd-fig"} data-page="become">
            <a className="hcd-img" href="/work/toedur/web-become.jpg" target="_blank" rel="noopener"><img src="/work/toedur/web-become.jpg" alt="Hi-fi Become an Edur module" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Hi-fi · Become an Edur</div>
              <h4>Benefits on a calm surface</h4>
              <p>The lo-fi order survives: a value statement, real Edur photos, then a pale-yellow benefits card with one navy Become an Edur button. It is the only light module in a dark switcher, which makes the supply ask stand out.</p>
              <a className="hcd-link" href="#screens">See every hi-fi screen ↓</a>
            </figcaption>
          </figure>
          <figure className={page === "listing" ? "hcd-fig active" : "hcd-fig"} data-page="listing">
            <a className="hcd-img" href="/work/toedur/s2-edurs.jpg" target="_blank" rel="noopener"><img src="/work/toedur/s2-edurs.jpg" alt="Hi-fi Edurs and Toedur module" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Hi-fi · Edur Listing</div>
              <h4>Edurs and Toedur</h4>
              <p>The card anatomy from the map, with photo, name, country and an arrow into the profile, set in a curated row. A description panel and a review strip carry the &quot;benefits&quot; layer the wireframe kept below the fold.</p>
              <a className="hcd-link" href="#screens">See every hi-fi screen ↓</a>
            </figcaption>
          </figure>
          <figure className={page === "profile" ? "hcd-fig active" : "hcd-fig"} data-page="profile">
            <a className="hcd-img" href="/work/toedur/s2-team.jpg" target="_blank" rel="noopener"><img src="/work/toedur/s2-team.jpg" alt="Hi-fi profile cards in the Meet our team module" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
            <figcaption className="hcd-copy">
              <div className="hcd-eyebrow">Hi-fi · Edur Profile</div>
              <h4>One profile card, used everywhere</h4>
              <p>The profile anatomy (portrait, country flag, rating and a name bar) became a single card component. It is used for Edurs in the hero, in the listing and in Meet our team, so a person looks the same wherever they appear.</p>
              <a className="hcd-link" href="#design-system">See the component in the design system ↓</a>
            </figcaption>
          </figure>
        </div>
      </div>

      <h3 className="ps-title" style={{ marginTop: '40px' }}>Moodboard · Playground</h3>
      <p className="ps-sub">A shared FigJam board where the team voted on palette, type, logo and navigation before any hi-fi work. Click any board to open it at full size.</p>
      <div className="td-mood">
        <a className="hcd-img" href="/work/toedur/moodboard.jpg" target="_blank" rel="noopener"><img src="/work/toedur/moodboard.jpg" alt="Playground moodboard for website ideas: logo exploration, colour palettes, typography, accessibility and navigation ideas" loading="lazy" /><span className="zoom">Open full size ↗</span></a>
        <div className="td-mood-row">
          <a className="td-mood-card" href="/work/toedur/mood-color.jpg" target="_blank" rel="noopener"><img src="/work/toedur/mood-color.jpg" alt="Colour palette and typography exploration" loading="lazy" /><div className="td-mood-cap"><b>Colour &amp; type exploration</b><span>Eight primary, secondary and tertiary trios, voted on with hearts and thumbs. The type had to feel modern, legible, professional, accessible and bold.</span></div></a>
          <a className="td-mood-card" href="/work/toedur/mood-logo.jpg" target="_blank" rel="noopener"><img src="/work/toedur/mood-logo.jpg" alt="Logo exploration sketches" loading="lazy" /><div className="td-mood-cap"><b>Logo exploration</b><span>From a lowercase &quot;t&quot; monogram to graduate-cap and helmet ideas. The final mark is a single bold T in a roundel.</span></div></a>
          <div className="td-mood-card td-mood-note">
            <div className="hcd-eyebrow">What moved forward</div>
            <h4>Trust, made warm</h4>
            <ul>
              <li><b>Mood words:</b> trust, professionalism, stability, modern, clean, vibrant, confident.</li>
              <li><b>Colour:</b> the voted orange and yellow accents became Toedur Yellow, and the deep blues became Midnight Navy.</li>
              <li><b>Type:</b> Poppins, for headlines and UI.</li>
              <li><b>Navigation:</b> clear labels, a sticky nav bar, search with autocomplete, and a visible active state.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ToedurScreens() {
  const [tab, setTab] = useState("0");
  const tabsRef = useRef(null);
  function jump(id) {
    setTab(id);
    tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return (
  <section className="proj-section" id="screens">
      <div className="kicker"><span className="kicker-num">05</span><h2 className="kicker-title">Screens &amp; Prototypes</h2></div>
      <p className="ps-sub">The full hi-fi website, one section at a time. Every screen fits on screen without scrolling. Use the chips to move between them.</p>
      <div className="scr-tabs" id="scrTabs" ref={tabsRef}><button type="button" className={tab === "0" ? "scr-tab active" : "scr-tab"} onClick={() => setTab("0")}>Full homepage</button><button type="button" className={tab === "1" ? "scr-tab active" : "scr-tab"} onClick={() => setTab("1")}>Hero</button><button type="button" className={tab === "2" ? "scr-tab active" : "scr-tab"} onClick={() => setTab("2")}>Roadmap · 4 steps</button><button type="button" className={tab === "3" ? "scr-tab active" : "scr-tab"} onClick={() => setTab("3")}>Find an Edur</button><button type="button" className={tab === "4" ? "scr-tab active" : "scr-tab"} onClick={() => setTab("4")}>Become an Edur</button><button type="button" className={tab === "5" ? "scr-tab active" : "scr-tab"} onClick={() => setTab("5")}>Episodes</button><button type="button" className={tab === "6" ? "scr-tab active" : "scr-tab"} onClick={() => setTab("6")}>Testimonials &amp; team</button><button type="button" className={tab === "7" ? "scr-tab active" : "scr-tab"} onClick={() => setTab("7")}>Community &amp; contact</button></div>
      <div className="scr-stage">
        <div className={tab === "0" ? "scr-pane active" : "scr-pane"} data-scr="0">
          <div className="scr-browser">
            <div className="scr-bar"><i></i><i></i><i></i><div className="scr-url">toedur.com</div></div>
            <div className="td-full">
              <img className="td-shot" src="/work/toedur/web-full.jpg" alt="The full Toedur homepage from hero to footer" />
              <div className="td-index">
                <div className="td-index-h">On this page · 7 sections</div>
                <button type="button" onClick={() => jump("1")}><span className="n">01</span><span><b>Hero · Join Toedur community</b><small>Value proposition, two CTAs, rated Edur cards and service chips.</small></span><span className="go">View →</span></button>
                <button type="button" onClick={() => jump("2")}><span className="n">02</span><span><b>Roadmap · Launch pad → Guided path</b><small>A four-step student journey shown as a stacked card deck.</small></span><span className="go">View →</span></button>
                <button type="button" onClick={() => jump("3")}><span className="n">03</span><span><b>Find an Edur</b><small>A curated row of Edur cards with a description panel.</small></span><span className="go">View →</span></button>
                <button type="button" onClick={() => jump("4")}><span className="n">04</span><span><b>Become an Edur</b><small>Benefits and a single CTA for future Edurs.</small></span><span className="go">View →</span></button>
                <button type="button" onClick={() => jump("5")}><span className="n">05</span><span><b>Episodes · Toedur Podcast</b><small>Featured host, a waveform player and top-voted episodes.</small></span><span className="go">View →</span></button>
                <button type="button" onClick={() => jump("6")}><span className="n">06</span><span><b>Testimonials &amp; Meet our team</b><small>Social proof, then the faces behind Toedur.</small></span><span className="go">View →</span></button>
                <button type="button" onClick={() => jump("7")}><span className="n">07</span><span><b>Community, contact &amp; footer</b><small>Slack and Discord invites, a contact form and map, and the yellow footer.</small></span><span className="go">View →</span></button>
              </div>
            </div>
          </div>
          <div className="scr-cap"><span className="scr-cap-t">Full homepage</span><span className="scr-cap-m">Desktop · 1440</span><span className="scr-cap-d">The whole page at a glance. Sections 02–05 sit in one switcher module (Roadmap · Find an Edur · Become an Edur · Episodes), so the page stays short while the content stays deep.</span></div>
        </div>
        <div className={tab === "1" ? "scr-pane active" : "scr-pane"} data-scr="1">
          <div className="scr-browser">
            <div className="scr-bar"><i></i><i></i><i></i><div className="scr-url">toedur.com</div></div>
            <div className="td-shot-wrap"><img className="td-shot" src="/work/toedur/web-hero.jpg" alt="Toedur homepage hero" loading="lazy" /></div>
          </div>
          <div className="scr-cap"><span className="scr-cap-t">Hero · Join Toedur community</span><span className="scr-cap-m">Desktop · 1440</span><span className="scr-cap-d">A soft gradient background, one bold promise and two CTAs: Become an Edur (navy) and Log in (outline). Real Edur cards with a country flag and rating show social proof before any scrolling, and the Other Services chips act as a second navigation.</span></div>
        </div>
        <div className={tab === "2" ? "scr-pane active" : "scr-pane"} data-scr="2">
          <div className="scr-browser">
            <div className="scr-bar"><i></i><i></i><i></i><div className="scr-url">toedur.com/#roadmap</div></div>
            <div className="td-steps">
              <figure><img src="/work/toedur/web-step1.jpg" alt="Roadmap step 1: Launch pad" loading="lazy" /><figcaption>01 · Launch pad</figcaption></figure>
              <figure><img src="/work/toedur/web-step2.jpg" alt="Roadmap step 2: Matchmaker" loading="lazy" /><figcaption>02 · Matchmaker</figcaption></figure>
              <figure><img src="/work/toedur/web-step3.jpg" alt="Roadmap step 3: Strategic Plan" loading="lazy" /><figcaption>03 · Strategic Plan</figcaption></figure>
              <figure><img src="/work/toedur/web-step4.jpg" alt="Roadmap step 4: Guided path" loading="lazy" /><figcaption>04 · Guided path</figcaption></figure>
            </div>
          </div>
          <div className="scr-cap"><span className="scr-cap-t">Roadmap · 4 steps</span><span className="scr-cap-m">Desktop · 1440</span><span className="scr-cap-d">The student journey (Launch pad, Matchmaker, Strategic Plan, Guided path) as a stacked deck of cards. Each step has its own colour stripe, so progress is easy to read and the next step is always one click away.</span></div>
        </div>
        <div className={tab === "3" ? "scr-pane active" : "scr-pane"} data-scr="3">
          <div className="scr-browser">
            <div className="scr-bar"><i></i><i></i><i></i><div className="scr-url">toedur.com/find-an-edur</div></div>
            <div className="td-shot-wrap dark"><img className="td-shot" src="/work/toedur/web-edurs.jpg" alt="Edurs and Toedur module" loading="lazy" /></div>
          </div>
          <div className="scr-cap"><span className="scr-cap-t">Find an Edur</span><span className="scr-cap-m">Desktop · 1440</span><span className="scr-cap-d">Edurs and Toedur: Edur cards (photo, name, country) with a description panel and a &quot;review with benefits&quot; strip. Built from the Edur Listing mind map, with the card anatomy settled before the filters.</span></div>
        </div>
        <div className={tab === "4" ? "scr-pane active" : "scr-pane"} data-scr="4">
          <div className="scr-browser">
            <div className="scr-bar"><i></i><i></i><i></i><div className="scr-url">toedur.com/become-an-edur</div></div>
            <div className="td-shot-wrap"><img className="td-shot" src="/work/toedur/web-become.jpg" alt="Become an Edur module" loading="lazy" /></div>
          </div>
          <div className="scr-cap"><span className="scr-cap-t">Become an Edur</span><span className="scr-cap-m">Desktop · 1440</span><span className="scr-cap-d">The pitch to future Edurs, on the only light surface in the switcher: real Edurs, a benefits list and a single Become an Edur CTA, in the same order as the lo-fi page.</span></div>
        </div>
        <div className={tab === "5" ? "scr-pane active" : "scr-pane"} data-scr="5">
          <div className="scr-browser">
            <div className="scr-bar"><i></i><i></i><i></i><div className="scr-url">toedur.com/podcast</div></div>
            <div className="td-shot-wrap dark"><img className="td-shot" src="/work/toedur/web-podcast.jpg" alt="Toedur Podcast episodes module" loading="lazy" /></div>
          </div>
          <div className="scr-cap"><span className="scr-cap-t">Episodes · Toedur Podcast</span><span className="scr-cap-m">Desktop · 1440</span><span className="scr-cap-d">A featured host portrait, a waveform player, episode details and Top Voted Episodes. Students can hear from Edurs before sending a first message.</span></div>
        </div>
        <div className={tab === "6" ? "scr-pane active" : "scr-pane"} data-scr="6">
          <div className="scr-browser">
            <div className="scr-bar"><i></i><i></i><i></i><div className="scr-url">toedur.com/about</div></div>
            <div className="td-shot-wrap"><img className="td-shot" src="/work/toedur/web-team.jpg" alt="Testimonials and Meet our team" loading="lazy" /></div>
          </div>
          <div className="scr-cap"><span className="scr-cap-t">Testimonials &amp; Meet our team</span><span className="scr-cap-m">Desktop · 1440</span><span className="scr-cap-d">Rotating testimonials with avatars, then Meet our team over a line-art city skyline. The team uses the same profile card as Edurs.</span></div>
        </div>
        <div className={tab === "7" ? "scr-pane active" : "scr-pane"} data-scr="7">
          <div className="scr-browser">
            <div className="scr-bar"><i></i><i></i><i></i><div className="scr-url">toedur.com/contact</div></div>
            <div className="td-shot-wrap"><img className="td-shot" src="/work/toedur/web-contact.jpg" alt="Join our community, Connect with Toedur form and footer" loading="lazy" /></div>
          </div>
          <div className="scr-cap"><span className="scr-cap-t">Community, contact &amp; footer</span><span className="scr-cap-m">Desktop · 1440</span><span className="scr-cap-d">Slack and Discord invites, a Connect with Toedur form next to the address, phone and map, and a yellow footer with the sitemap and a newsletter sign-up.</span></div>
        </div>
      </div>
    </section>
  );
}

export default function ToedurPage() {
  return (
    <ModalProvider modals={MODALS}>
      <main className="container project-page">

        <header className="proj-header">
          <div className="case-meta">
            <span className="case-pill">Case Study · 2024</span>
            <span className="case-pill subtle">5 min read</span>
          </div>
          <h1 className="h-block-title">Toedur Web App</h1>
          <p className="proj-tagline">A mentorship platform connecting university students to industry mentors — discovery, matching, scheduling, and async messaging in one calm, low-pressure surface.</p>
          <div className="proj-tags"><span className="pill">UI/UX</span><span className="pill">Education</span><span className="pill">Mentorship</span><span className="pill">Matching UX</span><span className="pill">Async Messaging</span><span className="pill">Research</span><span className="pill">Web App</span></div>
        </header>

        <section className="hero-mockup td-hero">
              <div className="hero-mockup-grid web-grid">
                <div className="hero-browser"><div className="browser-frame"><div className="bf-bar"><span></span><span></span><span></span><div className="bf-url">toedur.com</div></div><div className="bf-shot"><img src="/work/toedur/hero.jpg" alt="Toedur homepage hero: 'Join Toedur community' headline with Become an Edur and Log in buttons, rated Edur profile cards, a podcast card and Other Services chips" fetchPriority="high" /></div></div></div>
              </div>
              <PrototypeDock>
                <div className="proto-pop-h">Prototypes</div>
                <a className="is-pending" aria-disabled="true"><span className="pl-dot"></span>Toedur Web App — coming soon</a>
                <a className="is-pending" aria-disabled="true"><span className="pl-dot"></span>Toedur Mentor Dashboard — coming soon</a>
              </PrototypeDock>
          </section>

        <section className="proj-section" id="info">
          <div className="kicker"><span className="kicker-num">01</span><h2 className="kicker-title">Project Info</h2></div>
          <p className="ps-sub">Scope, role, and the runway we operated on.</p>
          <div className="info-grid">
            <ModalTrigger modalKey="m-role" className="info-card clickable">
              <div className="info-eyebrow">Role</div>
              <div className="info-h">Web Design Manager</div>
              <div className="info-d">UI/UX · Education · Mentorship · Matching UX</div>
              <div className="info-more">Tap to expand →</div>
            </ModalTrigger>
            <ModalTrigger modalKey="m-industry" className="info-card clickable">
              <div className="info-eyebrow">Industry</div>
              <div className="info-h">EdTech · Mentorship</div>
              <div className="info-d">Student mentorship marketplace</div>
              <div className="info-more">Tap to expand →</div>
            </ModalTrigger>
            <ModalTrigger modalKey="m-skills" className="info-card clickable">
              <div className="info-eyebrow">Skills</div>
              <div className="info-h">Marketplace UX · Matching</div>
              <div className="info-d">HCD, IA, Prototyping, Testing, Systems.</div>
              <div className="info-more">Tap to expand →</div>
            </ModalTrigger>
            <ModalTrigger modalKey="m-timeline" className="info-card clickable">
              <div className="info-eyebrow">Timeline</div>
              <div className="info-h">8 weeks</div>
              <div className="info-d">2024 · Mentors onboarded.</div>
              <div className="info-more">Tap to expand →</div>
            </ModalTrigger>
          </div>
        </section>

        <section className="proj-section" id="challenge">
          <div className="kicker"><span className="kicker-num">02</span><h2 className="kicker-title">Challenge &amp; Hypothesis</h2></div>
          <p className="ps-sub">Three lenses: what's broken, why it matters, how we'll know it's fixed.</p>
          <div className="three-up">
            <ModalTrigger modalKey="m-current" as="article" className="three-card clickable">
              <div className="three-num">A</div>
              <h3 className="three-h">Current Problem</h3>
              <ul className="three-list"><li>Students didn't know who to ask, what to ask, or when to ask — mentorship had no on-ramp.</li><li>Existing platforms felt transactional ("book a call") — students wanted lower-stakes async first.</li><li>Mentors' availability lived on calendars no one could see; back-and-forth scheduling killed momentum.</li><li>No browsing pattern — students bounced from category to category without finding their match.</li></ul>
              <span className="three-cta">Read full diagnosis →</span>
            </ModalTrigger>
            <ModalTrigger modalKey="m-why" as="article" className="three-card clickable">
              <div className="three-num">B</div>
              <h3 className="three-h">Why It Matters</h3>
              <ul className="three-list"><li>Career outcomes in early adulthood correlate strongly with mentorship access — and it's deeply unequal.</li><li>Mentor supply is the bottleneck in any marketplace; their UX has to feel like a 5-minute commitment, not 5 hours.</li><li>Async-first lowers the activation energy by an order of magnitude — students will message before they'll book.</li></ul>
              <span className="three-cta">See the impact case →</span>
            </ModalTrigger>
            <ModalTrigger modalKey="m-validation" as="article" className="three-card clickable">
              <div className="three-num">C</div>
              <h3 className="three-h">Validation Plan</h3>
              <ul className="three-list"><li>Message-send rate: % of profile views that result in an outbound message. Target 12%.</li><li>Mentor reply rate: target 60% reply within 48 hrs.</li><li>Time-to-first-conversation: target &lt; 24 hrs from signup.</li><li>Mentor NPS — easy to filter requests without feeling rude.</li></ul>
              <span className="three-cta">See test plan →</span>
            </ModalTrigger>
          </div>
        </section>

        <section className="proj-section" id="users-devices">
          <h3 className="ps-title">Users &amp; Devices</h3>
          <p className="ps-sub">Channels we designed for and the segments they serve.</p>
          <div className="users-grid">
            <DeviceChipsProvider copy={DEVICE_COPY} defaultDevice="web">
              <div className="ud-block">
                <div className="ud-block-h">Devices &amp; Channels</div>
                <div className="device-chips">
                  <DeviceChip device="web" className="dchip"><div className="dchip-ico">🖥</div><div className="dchip-l">Desktop Web</div></DeviceChip>
                  <DeviceChip device="mobile" className="dchip"><div className="dchip-ico">📱</div><div className="dchip-l">Mobile Web</div></DeviceChip>
                  <DeviceChip device="mentor" className="dchip"><div className="dchip-ico">🎓</div><div className="dchip-l">Mentor Dashboard</div></DeviceChip>
                </div>
                <DeviceReadout />
              </div>
            </DeviceChipsProvider>
            <div className="ud-block">
              <div className="ud-block-h">Target Users</div>
              <div className="user-list">
                <ModalTrigger modalKey="m-u-01" as="button" className="user-row clickable">
                  <span className="user-num">01</span><span className="user-name">Students</span><span className="user-tag">Primary</span>
                </ModalTrigger>
                <ModalTrigger modalKey="m-u-02" as="button" className="user-row clickable">
                  <span className="user-num">02</span><span className="user-name">Mentors</span><span className="user-tag">Supply</span>
                </ModalTrigger>
                <ModalTrigger modalKey="m-u-03" as="button" className="user-row clickable">
                  <span className="user-num">03</span><span className="user-name">Universities</span><span className="user-tag">Partner</span>
                </ModalTrigger>
              </div>
            </div>
          </div>
        </section>

        <section className="proj-section" id="results">
          <div className="kicker"><span className="kicker-num">03</span><h2 className="kicker-title">Results &amp; Solution</h2></div>
          <p className="ps-sub">Headline outcomes — primary KPIs followed by the secondary lifts.</p>
          <div className="results-split">
            <div className="results-side">
              <div className="rs-h">Primary</div>
              <div className="impact-strip primary-strip">
                <div className="istat lift"><div className="n">+47%</div><div className="l">Message Send Rate</div></div>
                <div className="istat lift"><div className="n">64%</div><div className="l">Mentor Reply Rate</div></div>
                <div className="istat lift"><div className="n">18h</div><div className="l">First Conversation</div></div>
                <div className="istat lift"><div className="n">+52</div><div className="l">Mentor NPS</div></div>
              </div>
            </div>
            <div className="results-side">
              <div className="rs-h">Secondary</div>
              <div className="impact-strip secondary-strip">
                <div className="istat lift"><div className="n">200</div><div className="l">Mentors Onboarded</div></div>
                <div className="istat lift"><div className="n">8w</div><div className="l">Build Timeline</div></div>
                <div className="istat lift"><div className="n">60%</div><div className="l">Async-First Sessions</div></div>
                <div className="istat lift"><div className="n">3</div><div className="l">Universities Live</div></div>
              </div>
            </div>
          </div>
          <h3 className="ps-title" style={{ marginTop: '36px' }}>Solution Pillars</h3>
          <p className="ps-sub">Click a pillar to see the tactics underneath it.</p>
          <div className="pillars">
            <details className="pillar" open>
              <summary>
                <span className="pillar-num">01</span>
                <span className="pillar-h">Async-first messaging</span>
                <span className="pillar-toggle">+</span>
              </summary>
              <div className="pillar-body">
                <div className="pillar-col"><div className="pillar-col-h">No booking required to message</div><p>Students can ask a question; mentor replies on their schedule.</p></div>
                <div className="pillar-col"><div className="pillar-col-h">Templates for mentors</div><p>Decline-with-suggestion, "ask me again in 2 weeks", "here's a resource".</p></div>
                <div className="pillar-col"><div className="pillar-col-h">Conversation, not chat</div><p>Threaded by topic, not chronologically. Closeable when resolved.</p></div>
              </div>
            </details>
            <details className="pillar">
              <summary>
                <span className="pillar-num">02</span>
                <span className="pillar-h">Discovery without overwhelm</span>
                <span className="pillar-toggle">+</span>
              </summary>
              <div className="pillar-body">
                <div className="pillar-col"><div className="pillar-col-h">5 mentor cards at a time</div><p>No infinite scroll. Curated batches with a "show me more" beat.</p></div>
                <div className="pillar-col"><div className="pillar-col-h">Profile-first matching</div><p>Mentors write what they help with, not what they've done.</p></div>
                <div className="pillar-col"><div className="pillar-col-h">Saved for later</div><p>Bookmark mentors without obligation. Reminder nudge 7 days later.</p></div>
              </div>
            </details>
            <details className="pillar">
              <summary>
                <span className="pillar-num">03</span>
                <span className="pillar-h">Mentor experience that respects time</span>
                <span className="pillar-toggle">+</span>
              </summary>
              <div className="pillar-body">
                <div className="pillar-col"><div className="pillar-col-h">Pause &amp; unpause</div><p>Mentors can pause incoming requests with a single click. No guilt.</p></div>
                <div className="pillar-col"><div className="pillar-col-h">Quality filter</div><p>Students self-tag their question type before sending — auto-grouped for mentors.</p></div>
                <div className="pillar-col"><div className="pillar-col-h">Calendar block-out</div><p>Sync with Google/Apple calendar — no manual availability management.</p></div>
              </div>
            </details>
          </div>
        </section>

        <ToedurProcess />

        <ToedurScreens />

        <section className="proj-section td-ds" id="design-system">
            <h3 className="ps-title">Design System</h3>
            <p className="ps-sub">Tokens and components taken from the shipped website and its section modules. Click a tab to inspect each one.</p>
            <TabGroup
              id="dsTabs"
              tabClassName="ds-tab"
              paneClassName="ds-pane"
              tabs={[
                { id: 'color', label: 'Color · Light + Dark' },
                { id: 'type', label: 'Typography' },
                { id: 'spacing', label: 'Spacing & Layout' },
                { id: 'icons', label: 'Iconography' },
                { id: 'comp', label: 'Components' },
                { id: 'patterns', label: 'Patterns' },
                { id: 'posters', label: 'Posters' },
              ]}
            >
              <TabGroup.Pane id="color">
              <ThemeToggle>
                {(isDark) => (
              <div className={isDark ? "color-board is-dark" : "color-board"} id="colorBoard">
                <div className="td-c-group">
                  <div className="td-c-h">Brand</div>
                  <div className="td-c-row">
                    <div className="cs"><div className="cs-swatch" style={{ background: '#FFC640' }}></div><div className="cs-meta"><div className="cs-name">Toedur Yellow</div><div className="cs-hex">#FFC640<small>Header, footer, highlights</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#FAC426' }}></div><div className="cs-meta"><div className="cs-name">Action Yellow</div><div className="cs-hex">#FAC426<small>Active tab, secondary CTA</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#000E2B' }}></div><div className="cs-meta"><div className="cs-name">Midnight Navy</div><div className="cs-hex">#000E2B<small>Primary CTA, logo</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#02050A' }}></div><div className="cs-meta"><div className="cs-name">Ink</div><div className="cs-hex">#02050A<small>Headlines, body</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#21201E' }}></div><div className="cs-meta"><div className="cs-name">Charcoal</div><div className="cs-hex">#21201E<small>Dark section surface</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#F283A3' }}></div><div className="cs-meta"><div className="cs-name">Bubblegum</div><div className="cs-hex">#F283A3<small>Promo cards</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#4070F8' }}></div><div className="cs-meta"><div className="cs-name">Link Blue</div><div className="cs-hex">#4070F8<small>Inline links, form submit</small></div></div></div>
                  </div>
                </div>
                <div className="td-c-group">
                  <div className="td-c-h">Roadmap steps</div>
                  <div className="td-c-row">
                    <div className="cs"><div className="cs-swatch" style={{ background: '#005683' }}></div><div className="cs-meta"><div className="cs-name">01 · Ocean</div><div className="cs-hex">#005683<small>Launch pad</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#4F5902' }}></div><div className="cs-meta"><div className="cs-name">02 · Olive</div><div className="cs-hex">#4F5902<small>Matchmaker</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#9470DC' }}></div><div className="cs-meta"><div className="cs-name">03 · Lavender</div><div className="cs-hex">#9470DC<small>Strategic Plan</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#F1C1AD' }}></div><div className="cs-meta"><div className="cs-name">04 · Peach</div><div className="cs-hex">#F1C1AD<small>Guided path</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: '#EE6632' }}></div><div className="cs-meta"><div className="cs-name">Ember</div><div className="cs-hex">#EE6632<small>Step-4 accent, alerts</small></div></div></div>
                  </div>
                </div>
                <div className="td-c-group">
                  <div className="td-c-h">Gradients</div>
                  <div className="td-c-row">
                    <div className="cs"><div className="cs-swatch" style={{ background: 'var(--td-aurora)' }}></div><div className="cs-meta"><div className="cs-name">Aurora</div><div className="cs-hex">#E9F2FF → #FBE4F7 → #FFF3E6<small>Hero background</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: 'var(--td-sunrise)' }}></div><div className="cs-meta"><div className="cs-name">Sunrise</div><div className="cs-hex">#FFC640 → #F8BC5A<small>Header bar</small></div></div></div>
                    <div className="cs"><div className="cs-swatch" style={{ background: 'var(--td-wave)' }}></div><div className="cs-meta"><div className="cs-name">Waveform</div><div className="cs-hex">#E8799A → #E0832F<small>Podcast player</small></div></div></div>
                  </div>
                </div>
              </div>
                )}
              </ThemeToggle>
              </TabGroup.Pane>

              <TabGroup.Pane id="type">
              <div className="ds-grid">
                <div className="ds-block td-type-hero">
                  <div className="ds-meta">Typeface · Google Fonts</div>
                  <div className="aa">Aa</div>
                  <div><strong className="td-font" style={{ fontSize: '22px' }}>Poppins</strong><div className="dim" style={{ fontSize: '13px', marginTop: '2px' }}>Headlines, UI and body. Picked on the moodboard for being modern, legible and bold.</div></div>
                  <div className="td-weights"><span style={{ fontWeight: '400' }}>Regular 400</span><span style={{ fontWeight: '500' }}>Medium 500</span><span style={{ fontWeight: '600' }}>SemiBold 600</span><span style={{ fontWeight: '700' }}>Bold 700</span><span style={{ fontWeight: '800' }}>ExtraBold 800</span></div>
                </div>
                <div className="ds-block">
                  <div className="ds-meta">Type scale · desktop</div>
                  <div className="td-scale">
                    <div className="td-scale-row"><span className="k">Display<br />72 / 800</span><span className="v" style={{ fontSize: '40px', fontWeight: '800', letterSpacing: '-.03em', lineHeight: '1' }}>Join Toedur</span></div>
                    <div className="td-scale-row"><span className="k">H1<br />48 / 700</span><span className="v" style={{ fontSize: '30px', fontWeight: '700' }}>Edurs and Toedur</span></div>
                    <div className="td-scale-row"><span className="k">H2<br />32 / 700</span><span className="v" style={{ fontSize: '24px', fontWeight: '700' }}>Become an Edur</span></div>
                    <div className="td-scale-row"><span className="k">H3<br />24 / 600</span><span className="v" style={{ fontSize: '20px', fontWeight: '600' }}>Launch pad</span></div>
                    <div className="td-scale-row"><span className="k">Body L<br />18 / 400</span><span className="v" style={{ fontSize: '17px' }}>Find your Edur and start your journey.</span></div>
                    <div className="td-scale-row"><span className="k">Body<br />16 / 400</span><span className="v" style={{ fontSize: '15px' }}>Message first, book when you&apos;re ready.</span></div>
                    <div className="td-scale-row"><span className="k">Button<br />16 / 500</span><span className="v" style={{ fontSize: '15px', fontWeight: '500' }}>Become an Edur</span></div>
                    <div className="td-scale-row"><span className="k">Caption<br />12 / 500</span><span className="v" style={{ fontSize: '12px', fontWeight: '500' }}>Step 01 · Firstname Lastname · 4.9</span></div>
                  </div>
                </div>
              </div>
              </TabGroup.Pane>

              <TabGroup.Pane id="spacing">
              <div className="ds-grid spacing-grid">
                <div className="ds-block"><div className="ds-meta">Spacing scale · 8-pt grid</div><div className="space-stack"><div className="sp" style={{ width: '4px' }}><span>4</span></div><div className="sp" style={{ width: '8px' }}><span>8</span></div><div className="sp" style={{ width: '16px' }}><span>16</span></div><div className="sp" style={{ width: '24px' }}><span>24</span></div><div className="sp" style={{ width: '32px' }}><span>32</span></div><div className="sp" style={{ width: '48px' }}><span>48</span></div><div className="sp" style={{ width: '64px' }}><span>64</span></div><div className="sp" style={{ width: '120px' }}><span>120</span></div></div></div>
                <div className="ds-block"><div className="ds-meta">Radius scale · inputs 8 · cards 16 · step cards 24 · buttons and chips are pills</div><div className="radius-row"><div className="rad" style={{ borderRadius: '8px' }}><span>8</span></div><div className="rad" style={{ borderRadius: '16px' }}><span>16</span></div><div className="rad" style={{ borderRadius: '24px' }}><span>24</span></div><div className="rad" style={{ borderRadius: '999px' }}><span>999</span></div></div></div>
                <div className="ds-block" style={{ gridColumn: '1/-1' }}><div className="ds-meta">Layout · 1440 desktop · 12 columns · 24 gutter · 150 side margin</div><div className="td-grid12"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
              </div>
              </TabGroup.Pane>

              <TabGroup.Pane id="icons">
              <div className="icon-grid">
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg></div><span>Profile</span></div>
                <div className="ic"><div className="ic-svg ic-dot"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg></div><span>Messages</span></div>
                <div className="ic"><div className="ic-svg ic-dot"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg></div><span>Alerts</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg></div><span>Language</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg></div><span>Dark mode</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></div><span>Go to</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><path d="m6 6 6 6-6 6M12 6l6 6-6 6"/></svg></div><span>More info</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></div><span>Rating</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></div><span>Search</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/></svg></div><span>Save Edur</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></div><span>Schedule</span></div>
                <div className="ic"><div className="ic-svg"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></div><span>Podcast</span></div>
              </div>
              <p className="ps-sub" style={{ marginTop: '14px' }}>Outline style, 1.6 px stroke, 24 px grid, always with a text label. Unread states get an Ember dot. On dark surfaces, arrows sit inside yellow circles.</p>
              </TabGroup.Pane>

              <TabGroup.Pane id="comp">
              <div className="ds-grid">
                <div className="ds-block td-comp"><div className="ds-meta">Buttons</div>
                  <div className="td-row"><span className="td-btn navy">Become an Edur</span><span className="td-btn outline">Log in</span></div>
                  <div className="td-row"><span className="td-btn yellow">Listen now</span><span className="td-btn yellow">🎧 Top voted episodes</span></div>
                  <div className="td-row"><span className="td-btn blue">Submit</span><span className="td-circ">↗</span><span className="td-circ light">→</span></div>
                </div>
                <div className="ds-block td-comp"><div className="ds-meta">Announcement, chips &amp; step pills</div>
                  <span className="td-announce"><b>New</b>Toedur Podcast is now live! 🎉 ›</span>
                  <div className="td-row"><span className="td-chip">Language</span><span className="td-chip">Podcast</span><span className="td-chip">How it works</span><span className="td-chip">FAQ</span></div>
                  <div className="td-row"><span className="td-steppill">Step 01</span><span className="td-steppill">Step 02</span><span className="td-steppill ember">Step 04</span></div>
                </div>
                <div className="ds-block td-comp"><div className="ds-meta">Section switcher</div>
                  <div className="td-switch"><span className="on">Roadmap</span><span>Find an Edur</span><span>Meet our team</span><span>Episodes</span></div>
                  <div className="td-switch"><span>Roadmap</span><span>Find an Edur</span><span>Meet our team</span><span className="on">Episodes</span></div>
                </div>
                <div className="ds-block td-comp"><div className="ds-meta">Header · nav bar</div>
                  <div className="td-nav"><span className="logo-t">T</span><span className="lk"><b>Home</b><span>About Us</span><span>Podcast</span></span><span className="ghost">Log in</span><span className="cta">Become an Edur</span></div>
                </div>
              </div>
              <div className="td-spec">
                <figure><img src="/work/toedur/comp-edur-card.jpg" alt="Edur card component" loading="lazy" /><figcaption><b>Edur card</b><span>Portrait, country flag, star rating and a frosted name bar.</span></figcaption></figure>
                <figure><img src="/work/toedur/comp-language-card.jpg" alt="Service card component" loading="lazy" /><figcaption><b>Service card</b><span>A photo with a yellow label chip and an arrow, linking to Toedur Language.</span></figcaption></figure>
                <figure><img src="/work/toedur/comp-badge.jpg" alt="Free meeting request rotating badge" loading="lazy" /><figcaption><b>Meeting badge</b><span>A rotating &quot;free meeting request&quot; ring around a yellow arrow button.</span></figcaption></figure>
                <figure className="dark"><img src="/work/toedur/comp-podcast.jpg" alt="Podcast player component" loading="lazy" /><figcaption><b>Podcast player</b><span>Waveform scrubber with time left, episode details and yellow action tags.</span></figcaption></figure>
              </div>
              </TabGroup.Pane>

              <TabGroup.Pane id="patterns">
              <div className="td-pattern">
                <figure><div className="deck"><img src="/work/toedur/s2-step1.jpg" alt="Roadmap step 01" loading="lazy" /><img src="/work/toedur/s2-step2.jpg" alt="Roadmap step 02" loading="lazy" /><img src="/work/toedur/s2-step3.jpg" alt="Roadmap step 03" loading="lazy" /><img src="/work/toedur/s2-step4.jpg" alt="Roadmap step 04" loading="lazy" /></div><figcaption><b>Roadmap deck</b><span>Active card in front, the other steps as coloured stripes. A large step number, two action rows, and arrow buttons that pick up each step&apos;s colour.</span></figcaption></figure>
                <figure><img src="/work/toedur/s2-edurs.jpg" alt="Edurs and Toedur pattern" loading="lazy" /><figcaption><b>Edurs module</b><span>Photo cards, a description panel and navy and yellow call-out tiles, on a Charcoal surface.</span></figcaption></figure>
                <figure><img src="/work/toedur/s2-team.jpg" alt="Meet our team pattern" loading="lazy" /><figcaption><b>Team carousel</b><span>Profile cards in a carousel, a black-and-white hero portrait, and line-art skyline illustration.</span></figcaption></figure>
                <figure><img src="/work/toedur/s2-episodes.jpg" alt="Episodes pattern" loading="lazy" /><figcaption><b>Episodes</b><span>A featured portrait with a yellow outline, three guest thumbnails and the podcast player.</span></figcaption></figure>
              </div>
              </TabGroup.Pane>

              <TabGroup.Pane id="posters">
              <div className="poster-grid">
                <div className="poster p1"><div className="p-eyebrow">TOEDUR</div><div className="p-h">Join Toedur community</div><div className="p-foot">toedur.com</div></div>
                <div className="poster p2"><div className="p-eyebrow">FOR GRADUATES</div><div className="p-h">Become an Edur</div><div className="p-foot">Share what you know</div></div>
                <div className="poster p3"><div className="p-eyebrow">NEW</div><div className="p-h">Toedur Podcast is now live</div><div className="p-foot">Szn 2 · Ep 12</div></div>
              </div>
              </TabGroup.Pane>
            </TabGroup>
          </section>

        <section className="proj-section" id="outcome">
          <div className="kicker"><span className="kicker-num">06</span><h2 className="kicker-title">Conclusion · Outcome</h2></div>
          <p className="ps-sub">Success metrics measured against the validation plan from Section 02.</p>
          <div className="outcome-grid">
            <div className="oc-card"><div className="oc-n">+47%</div><div className="oc-l">Message send rate</div><div className="oc-d">Profile views → messages</div></div>
            <div className="oc-card"><div className="oc-n">64%</div><div className="oc-l">Mentor reply rate</div><div className="oc-d">Within 48 hrs</div></div>
            <div className="oc-card"><div className="oc-n">200</div><div className="oc-l">Mentors onboarded</div><div className="oc-d">In 8 weeks</div></div>
            <div className="oc-card"><div className="oc-n">+52</div><div className="oc-l">Mentor NPS</div><div className="oc-d">"Light to help" segment</div></div>
          </div>
        </section>

        <section className="proj-section" id="reflection">
          <div className="kicker"><span className="kicker-num">07</span><h2 className="kicker-title">Reflection &amp; Learnings</h2></div>
          <ul className="ps-list">
            <li>Mentorship isn't a marketplace; it's a permission slip. Async-first messaging gave both sides permission.</li>
            <li>Mentor UX is mentee UX — make mentors feel respected and they reply faster, which makes mentees happier.</li>
            <li>Five cards at a time beat infinite scroll on every conversion metric we tracked.</li>
            <li>Templates for mentors weren't a feature, they were the feature.</li>
          </ul>
        </section>

        <section className="proj-section">
          <div className="section-head" style={{ marginTop: '12px' }}>
            <h2 className="h-section" style={{ fontSize: 'clamp(28px,4vw,42px)' }}>Other Projects</h2>
            <Link href="/projects" className="btn btn-ghost">View all projects <span className="arrow-icon"></span></Link>
          </div>
          <div className="other-grid">
            <Link href="/work/fortune-ecash" className="project-card">
              <div className="thumb"><img src="/phone-card.png" alt="" /></div>
              <div className="row"><span className="title">Fortune eCash App</span><span className="btn">View <span className="arrow-icon"></span></span></div>
              <div className="tags"><span className="pill">UI/UX</span><span className="pill">Fintech</span><span className="pill">Research</span><span className="pill">Marketing</span></div>
            </Link>
            <Link href="/work/pikabox" className="project-card">
              <div className="thumb"><img src="/phone-card.png" alt="" /></div>
              <div className="row"><span className="title">PikaBox App</span><span className="btn">View <span className="arrow-icon"></span></span></div>
              <div className="tags"><span className="pill">UI/UX</span><span className="pill">Marketplace</span><span className="pill">Design System</span><span className="pill">Prototyping</span></div>
            </Link>
            <Link href="/work/agriflow" className="project-card">
              <div className="thumb"><img src="/phone-card.png" alt="" /></div>
              <div className="row"><span className="title">AgriFlow App</span><span className="btn">View <span className="arrow-icon"></span></span></div>
              <div className="tags"><span className="pill">UI/UX</span><span className="pill">AgriTech</span><span className="pill">Field Research</span><span className="pill">Localisation</span></div>
            </Link>
          </div>
        </section>

      </main>

      <ModalRoot />
    </ModalProvider>
  );
}
