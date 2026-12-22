import Image from "next/image";
import type { ReactNode } from "react";
import Header from "@/components/Header";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const bookingHref = "mailto:hello@danielakinsella.com?subject=Speaking%20inquiry";

const stats = [
  { value: "600", suffix: "+", text: "engineers reached by the agentic engineering training I co-designed." },
  { value: "4", suffix: "", text: "teams adopted the email-to-data platform I founded, in its first six months." },
  { value: "0", suffix: "", text: "production disruptions replacing 20-year-old print systems at The Times." },
  { value: "27", suffix: "yrs", text: "of software engineering, from web agencies to The New York Times." },
];

const offers = [
  {
    title: "A keynote for your event",
    text:
      "For conferences, company summits and all-hands with a mixed audience. I explain what is changing now that people outside engineering build their own software, and what a company has to do about it.",
    fit: "Product, design, analytics and engineering in the same room.",
  },
  {
    title: "A technical talk or live demo",
    text:
      "For engineering conferences and internal engineering events. Real architecture and real numbers from systems that run in production, with a live demo where it fits.",
    fit: "Engineers, platform teams and engineering leaders.",
  },
  {
    title: "A hands-on workshop for your team",
    text:
      "Your people build and run agents themselves. Based on the agentic engineering training I co-designed at The Times, and on my daily work helping people who are not engineers build their own tools.",
    fit: "Engineering teams, and the analysts and operators who are starting to build.",
  },
];

const talks = [
  {
    format: "Talk",
    title: "Make it grown-up",
    subtitle: "From a personal GitHub repo to a governed production system",
    text:
      "The tool somebody built on a Friday now runs every morning, and other people depend on it. I cover how to decide when a personal-use agent has to become an enterprise system, and what it needs by then: guardrails, staging, observability, cost governance and a named owner.",
    audience: "Engineering leaders and platform teams",
  },
  {
    format: "Live demo",
    title: "What’s your workflow?",
    subtitle: "An email-to-data platform in production",
    text:
      "I build the smallest version live, then show how the production platform runs on AWS Bedrock and AgentCore, and why it spread to four teams in six months.",
    audience: "Engineers who want to ship their first agent",
  },
  {
    format: "Talk",
    title: "Modernizing 20-year-old systems with coding agents",
    subtitle: "Zero production downtime, about six months",
    text:
      "How we replaced undocumented print production systems, including a third-party planner we had to reverse-engineer without source access, and how coding agents cut the timeline nearly in half.",
    audience: "Teams sitting on legacy systems nobody wants to touch",
  },
  {
    format: "Talk or workshop",
    title: "Build the thing that does the thing",
    subtitle: "Automation for people who are not engineers",
    text:
      "Don’t ask AI to do the thing. Ask it to build you the thing that does the thing. A practical session on turning a task you repeat every week into a tool that runs without you.",
    audience: "Analysts, operations and business teams",
  },
];

// AWS re:Invent 2026 session recording, starting where Daniela's part begins (43:18).
const reinventVideoHref = "https://www.youtube.com/watch?v=zWPIcWVcoVQ&t=2598s";

const appearances: { event: string; date: string; format: string; title: string; videoHref?: string }[] = [
  {
    event: "AWS re:Invent 2026, Las Vegas (AIM369, with AWS)",
    date: "December 3, 2026",
    format: "Talk",
    title: "Automate your business processes with workflow agents on AgentCore",
    videoHref: reinventVideoHref,
  },
  {
    event: "Internal product summit at a large technology company",
    date: "October 21, 2026",
    format: "Keynote",
    title: "Everyone is coding now! How AI is changing who builds",
  },
  {
    event: "LDX3 New York, LeadDev",
    date: "September 15, 2026",
    format: "Live demo",
    title: "What’s your workflow? An email-to-data platform in production",
  },
  {
    event: "The New York Times",
    date: "Multiple sessions, 2026",
    format: "Internal talks",
    title: "AI Enablement Workshop",
  },
];

const teamOutcomes = [
  {
    title: "Agents and subagents, hands-on",
    text:
      "How to structure agent and subagent work, the part of our engineering-wide training that I own. People build and run agents themselves.",
  },
  {
    title: "Guidelines your leadership can adopt",
    text:
      "I was among the first at The Times to test agentic coding, and co-authored the guidelines that informed leadership’s adoption decision.",
  },
  {
    title: "A path from experiment to production",
    text:
      "Clear criteria for when a personal-use agent has to become an enterprise-maintained system, and the reference architectures to get it there.",
  },
  {
    title: "Something that lasts after the day",
    text:
      "Reference architectures, reusable plugins and office hours, so the work continues once the workshop is over.",
  },
];

const work = [
  {
    result: "Four teams in six months",
    title: "Email-to-data platform",
    text:
      "I founded the platform on AWS Bedrock and AgentCore. It spread to four teams in six months, and one workflow surfaced 21% more items than the manual process.",
  },
  {
    result: "Zero production disruption",
    title: "Replacing 20-year-old print systems",
    text:
      "I led three major replacements of undocumented systems behind the nightly print run, delivered in parallel. For one, a third-party planner, I reverse-engineered the behavior with no source access, defined the architecture and wrote much of the code. Coding agents cut that timeline nearly in half, to about six months.",
  },
  {
    result: "600+ engineers reached",
    title: "Agentic engineering training and guidelines",
    text:
      "I co-authored the guidelines that informed leadership’s decision to adopt agentic coding, and co-designed the engineering-wide training, where I own agent and subagent architecture.",
  },
  {
    result: "Every run audited and costed",
    title: "Secure LLM access in CI",
    text:
      "A CI on-ramp for least-privilege, audit-trailed LLM access with per-run cost tracking. On top of it I operate agents for code review, issue resolution, documentation and self-healing dependency maintenance.",
  },
  {
    result: "Governed by default",
    title: "AI solution catalog",
    text:
      "A catalog of AI solutions with guardrails, staging, observability, cost governance and a clear ownership and maintenance model, hardened for security, least-privilege access and auditability.",
  },
];

const career = [
  {
    period: "Aug 2026 – Present",
    role: "Principal Engineer, AI Automation & Agentic Systems",
    company: "The New York Times",
    note: "Production platforms and engineering standards for enterprise AI automation. I also co-lead the Enterprise GenAI initiative.",
  },
  {
    period: "Dec 2023 – Aug 2026",
    role: "Staff Software Engineer, Co-Lead of the Enterprise GenAI Initiative",
    company: "The New York Times",
    note: "Enterprise Technology, supporting the systems behind the newspaper’s nightly print production.",
  },
  {
    period: "2018 – 2023",
    role: "Tech Lead & Senior Software Engineer",
    company: "Patch.com",
    note: "A news platform serving 20+ million monthly users, on TypeScript, Node.js, React and AWS serverless.",
  },
  {
    period: "2007 – 2018",
    role: "Founder and lead developer",
    company: "HelloPlugin, Berlin, and NameFace, New York",
    note: "An eight-engineer web shop building for Mercedes-Benz, Adidas, Electronic Arts and Deutsche Telekom, then a facial-recognition startup.",
  },
  {
    period: "1999 – 2007",
    role: "Engineering and product leadership",
    company: "Pixelpark, GFKL Financial Services, GameDuell",
    note: "Including Director of Project Management at GameDuell, scaling the team from 10 to 30+ engineers.",
  },
];

const skillCategories = [
  { title: "AI enablement", skills: ["Claude Code SDK", "MCP", "Agentic workflows", "RAG", "AWS Bedrock", "AWS AgentCore", "Strands Agents", "LLM integration"] },
  { title: "Languages & frameworks", skills: ["TypeScript", "Node.js", "Python", "React", "Next.js", "SQL", "Bash"] },
  { title: "AWS & serverless", skills: ["Lambda", "Step Functions", "EventBridge", "SQS", "SNS", "DynamoDB", "RDS", "S3", "IAM"] },
  { title: "Infrastructure & CI/CD", skills: ["Terraform", "GitHub Actions", "HashiCorp Vault", "Fastly", "CloudWatch", "Datadog"] },
];

const shortBio =
  "Daniela Kinsella is a Principal Engineer at The New York Times, where she works on AI automation and agentic systems on the AI Enablement team. She builds the platforms and standards that turn AI experiments into secure, observable production systems, and co-designed agentic engineering training that has reached more than 600 engineers. She has 27 years of software engineering experience and speaks about how AI is changing who builds software.";

const familyPhotos = [
  { src: "/images/family/with-dog.jpg", alt: "Daniela Kinsella outdoors with a curly brown dog" },
  { src: "/images/family/cat-and-dog-laptop.jpg", alt: "A long-haired cat resting its paws on a laptop next to a curly brown dog" },
  { src: "/images/family/with-kitten-and-dog.jpg", alt: "Daniela Kinsella with a black and white cat and a curly brown dog" },
  { src: "/images/family/with-cat.jpg", alt: "Daniela Kinsella holding a gray tabby cat" },
];

const organizerFacts = [
  { label: "Formats", value: "Keynotes, conference talks, internal engineering events and hands-on workshops." },
  { label: "Languages", value: "English and German." },
  { label: "Based in", value: "Jersey City, NJ, in the New York area." },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function SectionHeading({ eyebrow, id, children, className = "" }: { eyebrow: string; id?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 id={id} className="text-3xl sm:text-4xl md:text-5xl font-black leading-[1.08] tracking-tight max-w-4xl">{children}</h2>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://danielakinsella.com/#person",
  name: "Daniela Kinsella",
  url: "https://danielakinsella.com",
  image: "https://danielakinsella.com/images/story/portrait.jpg",
  jobTitle: "Principal Engineer",
  description:
    "Principal Engineer at The New York Times on the AI Enablement team. Keynote speaker and workshop lead on agentic engineering, enterprise AI automation and how AI is changing who builds software.",
  email: "mailto:hello@danielakinsella.com",
  worksFor: {
    "@type": "Organization",
    name: "The New York Times",
    url: "https://www.nytimes.com/",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jersey City",
    addressRegion: "NJ",
    addressCountry: "US",
  },
  knowsLanguage: ["en", "de"],
  knowsAbout: [
    "AI enablement",
    "Agentic engineering",
    "Agentic systems",
    "AI workflow automation",
    "AI governance",
    "Legacy system modernization",
    "AWS serverless architecture",
    "Engineering team enablement",
    "Public speaking",
  ],
  sameAs: [
    "https://www.linkedin.com/in/danielakinsella/",
    "https://github.com/danielakinsella",
    "https://www.instagram.com/danielakinsella/",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://danielakinsella.com/#website",
  url: "https://danielakinsella.com",
  name: "Daniela Kinsella",
  description:
    "Keynotes, technical talks and hands-on workshops on agentic engineering and enterprise AI, by a Principal Engineer at The New York Times.",
  inLanguage: "en-US",
  about: { "@id": "https://danielakinsella.com/#person" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd, websiteJsonLd]) }}
      />
      <Header />
      <main>

      {/* Hero */}
      <section className="pt-16 min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-center w-full">
          <div>
            <p className="text-xl md:text-2xl font-black tracking-tight mb-5">
              <span className="text-accent">Principal Engineer</span>
              <span className="text-dim mx-2.5">·</span>
              <span className="text-muted">The New York Times</span>
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.02] tracking-tight mb-7">
              Everyone is coding now. <span className="text-accent">I help make it grown-up.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted font-medium leading-relaxed max-w-xl mb-9">
              I&rsquo;m Daniela Kinsella. I give keynotes and technical talks, and I run hands-on workshops that get teams
              building with AI agents. Everything I teach comes from systems I run in production on the AI Enablement
              team at The New York Times.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={bookingHref}
                className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-ink font-bold hover:bg-white transition-colors"
              >
                Book me for your event
              </a>
              <a
                href="#talks"
                className="inline-flex items-center px-6 py-3 rounded-full border-2 border-white/25 text-white font-bold hover:border-accent hover:text-accent transition-colors"
              >
                See the talks
              </a>
            </div>
          </div>
          <div className="relative md:justify-self-end w-full max-w-sm md:max-w-md">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src="/images/story/portrait.jpg"
                alt="Daniela Kinsella"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-paper text-ink px-4 py-2 rounded-sm shadow-xl">
              <p className="font-black leading-tight">Daniela Kinsella</p>
              <p className="text-xs text-panel font-semibold">Keynotes, talks and workshops</p>
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section aria-label="Results" className="border-y border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {stats.map((s) => (
            <div key={s.text}>
              <p className="text-5xl md:text-6xl font-black text-accent leading-none mb-3">
                {s.value}
                <span className="text-2xl md:text-3xl align-top ml-1">{s.suffix}</span>
              </p>
              <p className="text-sm font-semibold text-muted leading-snug">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What I can do for you */}
      <section id="offer" aria-labelledby="offer-heading" className="py-24 md:py-32 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="What I can do for you" id="offer-heading" className="mb-14">
            For your event, your engineers, <span className="text-accent">and the people who just started building.</span>
          </SectionHeading>

          <ul className="border-t border-white/15">
            {offers.map((o) => (
              <li key={o.title} className="border-b border-white/15 py-9 md:py-11 grid md:grid-cols-[0.9fr_1.1fr] gap-4 md:gap-16">
                <h3 className="text-2xl md:text-3xl font-black leading-[1.12] tracking-tight">{o.title}</h3>
                <div>
                  <p className="text-lg text-muted font-medium leading-relaxed max-w-xl">{o.text}</p>
                  <p className="mt-4 font-semibold max-w-xl">
                    <span className="text-accent">Works well for: </span>
                    {o.fit}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Talks */}
      <section id="talks" aria-labelledby="talks-heading" className="py-24 md:py-32 bg-panel scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="Talks" id="talks-heading" className="mb-14">
            What I talk about.
          </SectionHeading>

          {/* Signature keynote */}
          <article className="bg-paper text-ink rounded-sm p-8 md:p-12 grid md:grid-cols-[1.35fr_0.65fr] gap-10 md:gap-16">
            <div>
              <p className="font-extrabold mb-3">Keynote</p>
              <h3 className="text-3xl md:text-5xl font-black leading-[1.05] tracking-tight mb-2">Everyone is coding now!</h3>
              <p className="text-xl md:text-2xl font-black text-panel-light leading-tight mb-7">How AI is changing who builds</p>
              <p className="text-lg text-panel font-medium leading-relaxed max-w-xl mb-4">
                An editor at The Times, not an engineer, built a tool with AI. And it worked. This now happens all the time:
                marketing, finance, product and design teams are coding. Until now, if you had an idea for a tool, you needed
                an engineer. Not anymore.
              </p>
              <p className="text-lg text-panel font-medium leading-relaxed max-w-xl">
                This keynote is about what happens to a company when building software stops being exclusive: what to
                encourage, what to worry about, and who makes the result safe to depend on. I tell it through my own career,
                which has been through this kind of shift before.
              </p>
            </div>
            <dl className="md:border-l md:border-ink/15 md:pl-10 space-y-6 self-center">
              <div>
                <dt className="text-sm font-extrabold text-panel-light mb-1">Who it&rsquo;s for</dt>
                <dd className="font-bold leading-snug">Mixed audiences: product, design, analytics and engineering.</dd>
              </div>
              <div>
                <dt className="text-sm font-extrabold text-panel-light mb-1">What people take away</dt>
                <dd className="font-bold leading-snug">Who gets to build changed. Security and governance didn&rsquo;t.</dd>
              </div>
              <div>
                <dt className="text-sm font-extrabold text-panel-light mb-1">Last given</dt>
                <dd className="font-bold leading-snug">October 2026, at a large technology company’s internal product summit, for several hundred people.</dd>
              </div>
            </dl>
          </article>

          {/* Latest talk, on video */}
          <article className="mt-6 bg-ink rounded-sm overflow-hidden grid md:grid-cols-2">
            {/* The session title and Daniela's role are part of the photo, so it is never cropped */}
            <Image
              src="/images/reinvent-2026.jpg"
              alt="Daniela Kinsella on stage at AWS re:Invent, presenting “Automate your business processes with workflow agents on AgentCore”"
              width={1200}
              height={1500}
              sizes="(max-width: 768px) 90vw, 540px"
              className="w-full h-auto"
            />
            <div className="p-8 md:p-12 self-center">
              <p className="text-accent font-bold mb-3">Latest talk</p>
              <h3 className="text-3xl md:text-5xl font-black leading-[1.05] tracking-tight mb-5">
                On stage at AWS re:Invent 2026
              </h3>
              <p className="text-lg text-muted font-medium leading-relaxed mb-8">
                I presented in Las Vegas on December 3, together with Will Matos and Heeki Park from AWS. The full
                session is on YouTube, and my part starts at 43:18.
              </p>
              <a
                href={reinventVideoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-accent text-ink font-bold hover:bg-white transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 3.5v17l14-8.5z" />
                </svg>
                Watch my part
              </a>
            </div>
          </article>

          {/* More talks */}
          <div className="mt-6 grid md:grid-cols-2 gap-x-16">
            {talks.map((t) => (
              <article key={t.title} className="border-b border-white/15 py-9">
                <p className="text-accent font-bold text-sm mb-3">{t.format}</p>
                <h3 className="text-2xl font-black leading-[1.15] tracking-tight">{t.title}</h3>
                <p className="text-muted font-bold mb-4">{t.subtitle}</p>
                <p className="text-muted font-medium leading-relaxed mb-4">{t.text}</p>
                <p className="text-sm font-semibold">
                  <span className="text-dim">For: </span>
                  {t.audience}
                </p>
              </article>
            ))}
          </div>

          {/* Appearances */}
          <div className="mt-16 grid md:grid-cols-[0.9fr_1.1fr] gap-6 md:gap-16">
            <div>
              <h3 className="text-2xl md:text-3xl font-black leading-[1.12] tracking-tight mb-4">Recent talks</h3>
              <p className="text-muted font-medium leading-relaxed max-w-sm">
                Have a topic that isn&rsquo;t listed? If it is about agents in production, governance or enabling a team,
                I can probably build the talk for your audience.
              </p>
            </div>
            <ul className="divide-y divide-white/15 border-y border-white/15">
              {appearances.map((a) => (
                <li key={a.event} className="py-5 grid sm:grid-cols-[1fr_auto] gap-2 sm:gap-8">
                  <div>
                    <p className="font-black text-lg leading-snug">{a.title}</p>
                    <p className="text-muted font-semibold">{a.event}</p>
                    {a.videoHref && (
                      <a
                        href={a.videoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block font-bold underline underline-offset-4 hover:text-accent transition-colors"
                      >
                        Watch the recording
                      </a>
                    )}
                  </div>
                  <div className="sm:text-right">
                    <p className="text-accent font-bold text-sm">{a.format}</p>
                    <p className="text-muted font-semibold text-sm">{a.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Team enablement */}
      <section id="workshops" aria-labelledby="workshops-heading" className="py-24 md:py-32 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="Workshops and team enablement" id="workshops-heading" className="mb-6">
            First everyone builds. <span className="text-accent">Then somebody has to make it grown-up.</span>
          </SectionHeading>
          <p className="text-muted text-lg font-medium leading-relaxed max-w-2xl mb-14">
            At The Times I help the people who understand the work build their own tools, and I make sure those tools
            are stable, observable, secure and governed. A workshop with me covers both halves, for engineers and for
            the people around them.
          </p>

          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-stretch mb-16">
            <div className="bg-paper text-ink p-8 rounded-sm">
              <p className="text-4xl font-black mb-6" style={{ color: "#00b8ae" }}>
                1
              </p>
              <p className="text-2xl font-black mb-1">Explore</p>
              <p className="text-panel font-semibold">Everyone builds. Fast, cheap, messy, and often exactly right.</p>
            </div>
            <div className="hidden md:flex items-center justify-center text-accent" aria-hidden="true">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16m0 0l-6-6m6 6l-6 6" />
              </svg>
            </div>
            <div className="bg-panel text-white p-8 rounded-sm">
              <p className="text-accent text-4xl font-black mb-6">2</p>
              <p className="text-2xl font-black mb-1">Make it grown-up</p>
              <p className="text-muted font-semibold">Stable. Observable. Secure. Governed. Somebody still has to carry the pager.</p>
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-black leading-[1.12] tracking-tight mb-2">What I bring to your team</h3>
          <div className="grid md:grid-cols-2 gap-x-16">
            {teamOutcomes.map((o) => (
              <div key={o.title} className="border-b border-white/15 py-7">
                <p className="text-xl font-black leading-snug mb-2">{o.title}</p>
                <p className="text-muted font-medium leading-relaxed">{o.text}</p>
              </div>
            ))}
          </div>

          <a
            href="mailto:hello@danielakinsella.com?subject=Workshop%20inquiry"
            className="mt-12 inline-flex items-center px-6 py-3 rounded-full bg-accent text-ink font-bold hover:bg-white transition-colors"
          >
            Ask about a workshop
          </a>
        </div>
      </section>

      {/* Technical work */}
      <section id="work" aria-labelledby="work-heading" className="py-24 md:py-32 bg-panel scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="Technical work" id="work-heading" className="mb-6">
            I talk about what I run in production.
          </SectionHeading>
          <p className="text-muted text-lg font-medium leading-relaxed max-w-2xl mb-14">
            Every talk and workshop above comes out of this work at The New York Times.
          </p>

          <ul className="border-t border-white/15">
            {work.map((w) => (
              <li key={w.title} className="border-b border-white/15 py-9 grid md:grid-cols-[0.75fr_1.25fr] gap-3 md:gap-16">
                <p className="text-2xl md:text-3xl font-black text-accent leading-[1.12] tracking-tight">{w.result}</p>
                <div>
                  <h3 className="text-xl font-black leading-snug mb-2">{w.title}</h3>
                  <p className="text-muted font-medium leading-relaxed max-w-xl">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" aria-labelledby="experience-heading" className="py-24 md:py-32 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="Experience" id="experience-heading" className="mb-14">
            27 years of building software.
          </SectionHeading>

          <ol className="border-t border-white/15">
            {career.map((c) => (
              <li key={c.period} className="border-b border-white/15 py-6 grid md:grid-cols-[200px_1fr] gap-1 md:gap-10">
                <p className="text-accent font-bold text-sm md:pt-1">{c.period}</p>
                <div>
                  <p className="text-lg font-black leading-snug">{c.role}</p>
                  <p className="text-muted font-bold">{c.company}</p>
                  <p className="text-muted font-medium leading-relaxed mt-1 max-w-2xl">{c.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 font-semibold">
            <a
              href="https://www.linkedin.com/in/danielakinsella/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 hover:text-white transition-colors"
            >
              Full résumé on LinkedIn
            </a>
          </p>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="bg-panel rounded-sm p-6">
                <p className="eyebrow mb-4">{cat.title}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 rounded-full bg-ink text-sm font-semibold text-white">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For organizers */}
      <section id="organizers" aria-labelledby="organizers-heading" className="py-24 md:py-32 bg-panel scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="For organizers" id="organizers-heading" className="mb-14">
            What you need for the program.
          </SectionHeading>

          <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-10 md:gap-16">
            <div className="bg-paper text-ink rounded-sm p-8 md:p-10">
              <p className="font-extrabold mb-4">Short bio</p>
              <p className="text-lg font-medium leading-relaxed text-panel">{shortBio}</p>
            </div>
            <dl className="border-t border-white/15 self-start">
              {organizerFacts.map((f) => (
                <div key={f.label} className="border-b border-white/15 py-5">
                  <dt className="text-sm font-bold text-accent mb-1">{f.label}</dt>
                  <dd className="font-semibold leading-snug">{f.value}</dd>
                </div>
              ))}
              <div className="border-b border-white/15 py-5">
                <dt className="text-sm font-bold text-accent mb-1">Photo</dt>
                <dd className="font-semibold leading-snug">
                  <a
                    href="/images/story/portrait.jpg"
                    download="daniela-kinsella.jpg"
                    className="underline underline-offset-4 hover:text-accent transition-colors"
                  >
                    Download portrait (JPG)
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Family */}
      <section id="family" aria-labelledby="family-heading" className="py-24 md:py-32 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="Off stage" id="family-heading" className="mb-6">
            And this is home.
          </SectionHeading>
          <p className="text-muted text-lg font-medium leading-relaxed max-w-2xl mb-14">
            My husband, our dog and our cats.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src="/images/family/couple.jpg"
                alt="Daniela Kinsella and her husband"
                fill
                sizes="(max-width: 768px) 90vw, 540px"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {familyPhotos.map((p) => (
                <div key={p.src} className="relative aspect-[3/4] overflow-hidden rounded-sm">
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 45vw, 270px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-heading" className="on-accent py-24 md:py-32 bg-accent text-ink scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-end">
          <div>
            <p className="eyebrow mb-4" style={{ color: "#151515" }}>
              Book me
            </p>
            <h2 id="contact-heading" className="text-5xl md:text-7xl font-black leading-[1.02] tracking-tight mb-6">Tell me about your event.</h2>
            <p className="text-lg font-semibold max-w-md">
              Send me the date, the audience and what you want people to leave with. Keynotes, technical talks and
              workshops, in English or German.
            </p>
          </div>
          <div className="md:justify-self-end">
            <a href={bookingHref} className="block text-2xl md:text-3xl font-black underline decoration-4 underline-offset-8 hover:decoration-white transition-colors mb-8">
              hello@danielakinsella.com
            </a>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-bold">
              <li>
                <a href="https://www.linkedin.com/in/danielakinsella/" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/danielakinsella" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/danielakinsella/" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                  Instagram
                </a>
              </li>
            </ul>
            <p className="mt-8 text-sm font-semibold opacity-70">Jersey City, NJ · Ich spreche auch Deutsch.</p>
          </div>
        </div>
      </section>

      </main>

      <footer className="py-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-between gap-4 text-sm text-dim font-semibold">
          <p>&copy; {new Date().getFullYear()} Daniela Kinsella. All opinions are my own, not my employer&rsquo;s.</p>
          <p>
            <a href="https://danielakinsella.com" className="text-accent hover:text-white transition-colors">
              danielakinsella.com
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
