// Everything the site says, in one place. The page, the structured data for
// search engines and /llms.txt all read from here, so they cannot disagree.

// The bare domain redirects to www, so www is the address search engines should keep.
export const siteUrl = "https://www.danielakinsella.com";
export const email = "hello@danielakinsella.com";
export const jobTitle = "Principal Engineer, AI Enablement";
export const employer = "The New York Times";

export const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/danielakinsella/" },
  { label: "GitHub", href: "https://github.com/danielakinsella" },
  { label: "Instagram", href: "https://www.instagram.com/danielakinsella/" },
];

export const bookingHref = `mailto:${email}?subject=Speaking%20inquiry`;

export const stats = [
  { value: "600", suffix: "+", text: "engineers reached by the agentic engineering training I co-designed." },
  { value: "4", suffix: "", text: "teams adopted the email-to-data platform I founded, in its first six months." },
  { value: "0", suffix: "", text: "production disruptions replacing 20-year-old print systems at The Times." },
  { value: "27", suffix: "yrs", text: "of software engineering, from web agencies to The New York Times." },
];

export const offers = [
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

export const keynote = {
  title: "Everyone is coding now!",
  subtitle: "How AI is changing who builds",
  paragraphs: [
    "An editor at The Times, not an engineer, built a tool with AI. And it worked. This now happens all the time: marketing, finance, product and design teams are coding. Until now, if you had an idea for a tool, you needed an engineer. Not anymore.",
    "This keynote is about what happens to a company when building software stops being exclusive: what to encourage, what to worry about, and who makes the result safe to depend on. I tell it through my own career, which has been through this kind of shift before.",
  ],
  audience: "Mixed audiences: product, design, analytics and engineering.",
  takeaway: "Who gets to build changed. Security and governance didn’t.",
  lastGiven: "October 2026, at a large technology company’s internal product summit, for several hundred people.",
};

export const talks = [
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
      "I build the smallest version live, then show how the production platform runs on AWS Bedrock and AgentCore, and why other teams picked it up.",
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
export const reinventVideoHref = "https://www.youtube.com/watch?v=zWPIcWVcoVQ&t=2598s";

// "public" marks events that search engines may be told about by name.
export const appearances: { event: string; date: string; format: string; title: string; videoHref?: string; public?: { name: string; startDate: string; city: string; region: string } }[] = [
  {
    event: "AWS re:Invent 2026, Las Vegas (AIM369, with AWS)",
    date: "December 3, 2026",
    format: "Talk",
    title: "Automate your business processes with workflow agents on AgentCore",
    videoHref: reinventVideoHref,
    public: { name: "AWS re:Invent 2026", startDate: "2026-12-03", city: "Las Vegas", region: "NV" },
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
    public: { name: "LDX3 New York 2026", startDate: "2026-09-15", city: "New York", region: "NY" },
  },
  {
    event: "The New York Times",
    date: "Multiple sessions, 2026",
    format: "Internal talks",
    title: "AI Enablement Workshop",
  },
];

export const teamOutcomes = [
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

export const work = [
  {
    result: "Four teams in six months",
    title: "Email-to-data platform",
    text:
      "I founded the platform on AWS Bedrock and AgentCore. One workflow surfaced 21% more items than the manual process.",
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

export const career = [
  {
    period: "2023 – Present",
    role: "Principal Engineer, AI Enablement (since August 2026)",
    company: "The New York Times",
    note: "Production platforms and engineering standards for enterprise AI automation. I co-lead the Enterprise GenAI initiative, and before this role I was a Staff Software Engineer on the systems behind the nightly print run.",
  },
  {
    period: "2018 – 2023",
    role: "Tech Lead & Senior Software Engineer",
    company: "Patch.com",
    note: "A news platform serving 20+ million monthly users.",
  },
  {
    period: "1999 – 2018",
    role: "Founder and engineering lead",
    company: "Berlin and New York",
    note: "I led engineering and product teams, ran a web shop building for Mercedes-Benz, Adidas and Electronic Arts, then founded a facial-recognition startup.",
  },
];

export const shortBio =
  "Daniela Kinsella is Principal Engineer, AI Enablement, at The New York Times, where she works on AI automation and agentic systems. She builds the platforms and standards that turn AI experiments into secure, observable production systems, and co-designed agentic engineering training that has reached more than 600 engineers. She has 27 years of software engineering experience and speaks about how AI is changing who builds software.";

export const familyPhotos = [
  { src: "/images/family/with-dog.jpg", alt: "Daniela Kinsella outdoors with a curly brown dog" },
  { src: "/images/family/cat-and-dog-laptop.jpg", alt: "A long-haired cat resting its paws on a laptop next to a curly brown dog" },
  { src: "/images/family/with-kitten-and-dog.jpg", alt: "Daniela Kinsella with a black and white cat and a curly brown dog" },
  { src: "/images/family/with-cat.jpg", alt: "Daniela Kinsella holding a gray tabby cat" },
];

export const organizerFacts = [
  { label: "Formats", value: "Keynotes, conference talks, internal engineering events and hands-on workshops." },
  { label: "Languages", value: "English and German." },
  { label: "Based in", value: "Jersey City, NJ, in the New York area." },
];
