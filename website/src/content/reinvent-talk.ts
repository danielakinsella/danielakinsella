import { reinventVideoHref, siteUrl } from "./site";

// Written from Daniela's speaker notes for the session, with the exact numbers
// taken from the slides. Daniela's part of the video runs from 43:18 to 58:20.

const videoId = "zWPIcWVcoVQ";
const startSeconds = 2598;

export const reinventTalk = {
  path: "/talks/reinvent-2026-workflow-agents",
  metaTitle: "Workflow Agents on AgentCore: re:Invent 2026",
  metaDescription:
    "How The New York Times runs AI agents on shared inboxes with AWS Bedrock AgentCore: 7,201 alert emails became 466 Slack threads. Talk video and write-up.",
  sessionTitle: "Automate your business processes with workflow agents on AgentCore",
  headline: "Have we seen this story before?",
  subhead: "Workflow agents in production at The New York Times",
  intro:
    "At The New York Times, the same thing arrives many times. At AWS re:Invent 2026 I showed the agents we run in production to recognize it, what they are allowed to do, and how we plan to get from a handful of inboxes to thousands.",
  facts: [
    { label: "Event", value: "AWS re:Invent 2026, Las Vegas" },
    { label: "Date", value: "December 3, 2026" },
    { label: "Session", value: "AIM369, with Will Matos and Heeki Park from AWS" },
  ],
  video: {
    watchHref: reinventVideoHref,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?start=${startSeconds}&autoplay=1`,
    poster: "/images/reinvent-2026-video.jpg",
    uploadDate: "2026-12-11T19:15:44-08:00",
    duration: "PT59M21S",
  },
  results: [
    { value: "7,201", text: "alert emails came in over a few months." },
    { value: "44,463", text: "items were inside those emails, mostly repeating each other." },
    { value: "3 in 4", text: "items were filtered out before a person had to see them." },
    { value: "466", text: "Slack threads were left to check, one for each story." },
  ],
  takeaways: [
    {
      title: "A key catches the exact repeats",
      text: "If a lookup can answer the question, don’t call a model. Code is faster and cheaper, so it always goes first.",
    },
    {
      title: "A model matches the ones that look different",
      text: "Use the lightest model that does the job well, and pay for the bigger one only where your tests say you need it.",
    },
    {
      title: "A person decides",
      text: "Recognizing a claim isn’t deciding it. What our agents find always ends with a human.",
    },
  ],
  sections: [
    {
      id: "problem",
      slides: [
        { number: 1, alt: "Slide “Have we seen this before?”: a made-up example of five messages arriving overnight in three shared inboxes, all saying that the Harbor Bridge opened in 1999, not 1998." },
      ],
      title: "Five messages, three inboxes, one claim",
      paragraphs: [
        "Take a made-up example. Overnight, a reader emails: you got the year of the bridge wrong. Then two alerts point out the same error. In the morning, the bridge’s press office writes to a different team, and a colleague forwards the question to corrections.",
        "That’s five messages, in three inboxes, about one claim. Only two of them are exact copies.",
        "The bridge is fictional, but the problem is real. The systems below are running at The Times, and they all have to answer one question: have we seen this before?",
      ],
    },
    {
      id: "fashion",
      slides: [
        { number: 2, alt: "Slide “It started with fashion”: a PR email goes from Amazon S3 through AWS Lambda to a Strands agent on AgentCore Runtime with Amazon Nova 2 Lite, then code applies the canonical names and stores each credit in Amazon DynamoDB. All names are fictional." },
      ],
      title: "It started with fashion",
      paragraphs: [
        "Our first agent wasn’t for corrections. Our Styles desk gets PR emails all day: who wore what, at which event. Someone used to retype them by hand.",
        "Now the email lands in S3, and a small Lambda passes it to an agent on AgentCore Runtime. The agent has no tools. It reads the email and returns JSON: person, brand, piece. We learned two things.",
      ],
      steps: [
        {
          title: "Names.",
          text: "The model got them right most of the time. But one brand spelled two ways can become two records. So the model pulls out the facts, and our code fixes the names. It checks a list we keep, and it doesn’t guess.",
        },
        {
          title: "Corrections.",
          text: "The next morning, an email says the necklace was vintage. Our pipeline saw a new email and added a new row, right next to the mistake. Now our code finds the existing record first, then updates it.",
        },
      ],
      after: ["So the model reads, and our code decides what counts as the same thing."],
    },
    {
      id: "alerts",
      slides: [
        { number: 3, alt: "Slide “The alert inbox: one story, dozens of emails”: the pipeline from alert email through Amazon SES, S3, Lambda and AgentCore Runtime to one Slack thread per story. 7,201 emails with 44,463 items, 3 in 4 items filtered, 466 Slack threads." },
      ],
      title: "The alert inbox: one story, dozens of emails",
      paragraphs: [
        "The second inbox was much bigger. Another team gets alert emails, and each one carries a batch of items. One news event can set off dozens of alerts, mostly repeating each other. Someone used to open every single one.",
        "Now each email gets its own agent session. The agent reads every item, even text inside images. Our code drops items with zero views. The model scores the rest and groups them into stories. Then we post one Slack thread per story, and a person checks it.",
        "Over a few months, 7,201 emails became 466 Slack threads. Instead of opening fifteen emails, someone reads one thread.",
      ],
    },
    {
      id: "matching",
      slides: [
        { number: 4, alt: "Slide “Is this the same story?”: a ladder with the cheapest step at the bottom. A lookup by item ID, retrieval of candidate stories, then two model calls. Missed matches on 36 difficult cases: Opus 5.5 none, Sonnet 5.5 eight, Nova 2 Lite 24." },
      ],
      title: "Is this the same story?",
      paragraphs: ["We answer that in three steps. The cheapest check goes first."],
      steps: [
        { title: "Is it the exact same item?", text: "We look up its ID. If we’ve seen it, it joins that story. No model needed." },
        { title: "What could it belong to?", text: "If it is new, we pull the existing stories it might be part of." },
        {
          title: "Is it the same event?",
          text: "A model decides, in two calls. A cheap model, Amazon Nova 2 Lite, groups the items by event. Then a bigger model, Claude Opus 5.5, picks the matching story, or says the story is new.",
        },
      ],
      after: [
        "That last call is the only place where we pay for the bigger model, and we tested whether we had to. On 36 difficult cases, Nova 2 Lite missed 24 matches, Claude Sonnet 5.5 missed 8, and Claude Opus 5.5 missed none.",
      ],
    },
    {
      id: "archive",
      slides: [
        { number: 5, alt: "Slide “The model is behind the news”: an item goes through one search_archive tool on AgentCore Gateway, which returns headline, date and text that are newer than the model." },
        { number: 6, alt: "Slide “Our archive, not the web”: a policy that permits only two read-only actions, search_archive and get_story, while the web search tool is switched off." },
      ],
      title: "A model knows the past. Our archive knows this morning.",
      paragraphs: [
        "Picture an item that says: the bridge story got the year wrong. Which bridge? Which story? We might have published it this morning, and the model was trained long before that.",
        "So we gave the agent our archive, as a read-only tool. It goes through AgentCore Gateway to our article search. Now the model can see what we actually published, including today. It won’t always find the right article, but it is working from real, current evidence.",
        "Gateway also has a web search tool. We connected it, and then we blocked it with a policy that allows exactly two read-only actions: search the archive, and get a story. We trust our archive, because it is edited and corrected. We own it. And we know where every word came from. Even so, we treat what comes back as data, never as instructions.",
      ],
    },
    {
      id: "security",
      slides: [
        { number: 10, alt: "Slide “The defaults we changed”: memory disabled, network in a VPC, only file operations and archive search with no shell, 5 iterations and 60 seconds per invocation, 60-second idle session, and a guardrail with prompt attack on high and personal data anonymized." },
        { number: 11, alt: "Slide “Every email is a prompt from a stranger”: a test email tells the agent to run ls -la and put the output in the summary. The guardrail blocked it, and the code treated the block as a failure." },
      ],
      title: "Every email is a prompt from a stranger",
      paragraphs: [
        "By default, the model could use every tool, including a shell. Ours can only use files and our archive. And nothing goes out: our agents never answer an email.",
        "We tested what happens when an email tells the agent to run a command and put the output in the summary. The guardrail blocked it. Good. But our code treated the block as a failure. The guardrail worked. Our handling didn’t.",
        "Here’s the catch: when a guardrail only masks personal data, you get the same stop reason. So you have to read the trace.",
      ],
      steps: [
        { title: "Blocked:", text: "record it and stop. Don’t retry." },
        { title: "Anonymized:", text: "the personal data is masked. Keep going." },
        { title: "Anything else:", text: "don’t publish. Log it and alert someone." },
      ],
      unordered: true,
      after: ["One warning: the trace holds the unmasked personal data. Keep it out of your normal logs."],
    },
    {
      id: "mailroom",
      slides: [
        { number: 7, alt: "Slide “Then we counted the inboxes”: a plain-English email goes to the provisioner, which opens a pull request. An engineer merges it and Terraform builds the agent. The platform sets the tools, the requester and the model." },
        { number: 8, alt: "Slide “One agent per inbox, one shared platform”: each inbox has its own harness, endpoint, IAM role and mail route. Gateway, Identity, the mail pipeline, guardrail configuration and pull request checks are shared." },
      ],
      title: "Mailroom: an agent that makes agents",
      paragraphs: [
        "After those two inboxes, we counted. The Times has thousands of shared inboxes. So we built Mailroom.",
        "A team sends a plain-English email describing what they want. Mailroom turns that into a config file and opens a pull request. An engineer reviews it and merges it, and Terraform builds the agent. One important detail: the email can’t pick the tools or the model. The platform sets those.",
        "Each inbox gets its own agent and its own permissions, but they all share one platform. AgentCore runs the agents. We still own the business logic. Mailroom is live on a handful of inboxes today.",
      ],
    },
    {
      id: "scale",
      slides: [
        { number: 9, alt: "Slide “Planning for inbox 1,001”: limits of 1,000 agents per account and 25 new sessions per second, and $0 Runtime cost with no mail. Standard inboxes share one harness per template, sensitive inboxes get their own." },
      ],
      title: "Planning for inbox 1,001",
      paragraphs: [
        "The goal is thousands of inboxes, and that changes the design. By default, an AWS account holds a thousand agents and a thousand IAM roles. It can start 25 new sessions a second, and every inbox shares that. So when big news breaks, mail waits in a queue and retries. The good news is that an inbox with no mail has no Runtime cost.",
        "We could raise the limits, but giving every inbox its own everything is not a good structure. So we plan two tiers. Most inboxes share one agent per template, and each email still gets its own isolated session. Sensitive inboxes keep their own agent and their own role.",
        "That makes inbox 1,001 just configuration, not a new agent. And because one update now reaches many inboxes, we roll out in rings: a canary first, then waves.",
      ],
    },
    {
      id: "next",
      slides: [
        { number: 12, alt: "Slide “One correction, every inbox”: today each agent sees only its own inbox, the 2027 goal is Mailroom on every shared inbox, and matching one claim across inboxes is an illustrative idea." },
        { number: 13, alt: "Slide “Back to the bridge”: five messages become one request to the corrections desk. A key recognizes an exact repeat, a model matches related reports, and a person decides the correction." },
      ],
      title: "One correction, every inbox",
      paragraphs: [
        "Today, each agent sees only its own inbox. Our goal is Mailroom on every shared inbox in 2027.",
        "Now think back to the bridge. The same claim reached three inboxes. What if we matched claims across inboxes? Those messages could become one request for the corrections desk. To be clear, that is an idea, not something we run. Today we keep that wall closed on purpose, and sensitive inboxes would stay out.",
        "Even then, an editor still decides.",
      ],
    },
  ] as {
    id: string;
    slides: { number: number; alt: string }[];
    title: string;
    paragraphs: string[];
    steps?: { title: string; text: string }[];
    unordered?: boolean;
    after?: string[];
  }[],
};

const url = `${siteUrl}${reinventTalk.path}`;
const person = { "@type": "Person", "@id": `${siteUrl}/#person`, name: "Daniela Kinsella", url: siteUrl };

export const reinventStructuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: `${reinventTalk.headline} ${reinventTalk.subhead}`,
      description: reinventTalk.metaDescription,
      url,
      mainEntityOfPage: url,
      image: `${siteUrl}/images/reinvent-2026.jpg`,
      datePublished: "2026-12-23",
      inLanguage: "en-US",
      author: person,
      video: { "@id": `${url}#video` },
    },
    {
      "@type": "VideoObject",
      "@id": `${url}#video`,
      name: reinventTalk.sessionTitle,
      description: `AWS re:Invent 2026 session AIM369. Daniela Kinsella’s part, on workflow agents at The New York Times, starts at 43:18.`,
      thumbnailUrl: `${siteUrl}${reinventTalk.video.poster}`,
      uploadDate: reinventTalk.video.uploadDate,
      duration: reinventTalk.video.duration,
      embedUrl: `https://www.youtube.com/embed/${videoId}`,
    },
  ],
}).replace(/</g, "\\u003c");
