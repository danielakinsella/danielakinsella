import { reinventVideoHref, siteUrl } from "./site";

// Written from the transcript of Daniela's part of the session (43:18 to 58:20),
// with the numbers taken from the slides.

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
    "The same story reaches a newsroom many times, in many inboxes. At AWS re:Invent 2026 I showed the agents we run in production to recognize it, what they are allowed to do, and how we plan to get from a handful of inboxes to more than a thousand.",
  facts: [
    { label: "Event", value: "AWS re:Invent 2026, Las Vegas" },
    { label: "Date", value: "December 3, 2026" },
    { label: "Session", value: "AIM369, with Will Matos and Heeki Park from AWS" },
  ],
  video: {
    watchHref: reinventVideoHref,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?start=${startSeconds}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    uploadDate: "2026-12-11T19:15:44-08:00",
    duration: "PT59M21S",
  },
  results: [
    { value: "7,201", text: "alert emails came in over a few months." },
    { value: "44,463", text: "items were inside those emails. Somebody used to look at every one." },
    { value: "3 in 4", text: "items were filtered out before a person had to see them." },
    { value: "466", text: "Slack threads were left to check, one for each story." },
  ],
  takeaways: [
    {
      title: "Solve as much as you can with code",
      text: "If a lookup can answer the question, don’t call a model. Code is faster and cheaper.",
    },
    {
      title: "Use the lightest model that does the job well",
      text: "Test it on your hard cases. A small model was right for most of our steps, and wrong for one.",
    },
    {
      title: "Let a person make the final decision",
      text: "Our agents read, sort and group. They never email anybody. What they find always ends with a human.",
    },
  ],
  sections: [
    {
      id: "problem",
      title: "The same story, five times before breakfast",
      paragraphs: [
        "At The Times we get the same stories, alerts and emails again and again. Take a made-up example. Overnight a reader writes in: you got the year of the bridge wrong. Then two alerts arrive about the same mistake. In the morning the bridge’s press office emails another desk, and that desk forwards it to the corrections desk.",
        "That is one mistake and five messages, spread over three shared inboxes. In the real world it can be many more. So the question our agents have to answer is a simple one: have we seen this before?",
      ],
    },
    {
      id: "fashion",
      title: "It started with fashion",
      paragraphs: [
        "We did not start with corrections. We started with the Styles desk, which gets public relations emails every day about events, who is attending and which brands they are wearing. Somebody used to read every email and pull that information out by hand.",
        "Now the emails go to Amazon SES and are saved in S3. That triggers a very small Lambda, which hands the email to an agent on AgentCore. The model reads the text and returns the details as JSON.",
        "What we learned here is to give every story an ID, so that we recognize it when it comes back. The model does not create that ID. Our code does.",
      ],
    },
    {
      id: "alerts",
      title: "The alert inbox: 7,201 emails, 466 threads",
      paragraphs: [
        "Our second inbox was much bigger. It receives alert emails, and each one has multiple items in it. It runs through the same pipeline with a few more steps. We read the text inside images, pull in the stories from the last 24 hours or more, group what belongs together, and post each story to Slack once, where a person checks it.",
        "Over a few months in production, 7,201 emails with 44,463 items came in. Three in four items were filtered out as noise. What was left became 466 Slack threads, about 15 emails for every thread.",
      ],
    },
    {
      id: "matching",
      title: "How an agent knows it is the same story",
      paragraphs: ["We go up a ladder and start with the cheapest step."],
      steps: [
        { title: "Look it up.", text: "If the ID is already in our database, we know which story it belongs to. No model call." },
        { title: "Find candidates.", text: "If not, we retrieve the stories from the database that it could belong to." },
        {
          title: "Ask a model, twice.",
          text: "Amazon Nova 2 Lite groups the items. Then Claude Opus 5.5 picks the matching story, or we create a new one.",
        },
      ],
      after: [
        "I am a big fan of Nova 2 Lite. It is very capable at categorizing and at extracting information from text. But it was not good enough at picking the right story. On 36 difficult cases it missed 24 matches, Claude Sonnet 5.5 missed 8, and Claude Opus 5.5 missed none. So Nova does the grouping, and Opus makes the match.",
      ],
    },
    {
      id: "archive",
      title: "The model doesn’t know this morning’s news",
      paragraphs: [
        "Most of these stories just happened. The model was trained months ago, so it has no idea about them. But we report the news, so we already have that information. We connected the agent to our own article archive, and now it can look up what happened.",
        "AgentCore comes with web search. We left it off. We trust our archive, we own it, and we know where every word in it came from.",
      ],
    },
    {
      id: "security",
      title: "Every email is a prompt from a stranger",
      paragraphs: [
        "Anybody can send an email to a shared inbox, and anybody can write instructions into it. So we restrict what an agent can do. It can search our archive and work with files. It has no shell access, and it never sends an email. Everything is incoming, and it always ends with a person.",
        "In one test, an email asked the agent to run a command and put the output in its summary. The guardrail blocked it. Our own code still had something to learn, because it treated the blocked email as a failure. Guardrails also react to personal information, so always read the trace to see why one stepped in.",
      ],
    },
    {
      id: "mailroom",
      title: "Mailroom: an agent that builds agents",
      paragraphs: [
        "Then we counted our shared inboxes. These are team inboxes, not personal ones, and there are thousands. I was not prepared for that. Going from team to team and setting up each one would take forever.",
        "So we built an agent that builds agents, and we call it Mailroom. A team writes an email in plain English and explains what it wants to categorize, summarize or extract. The agent writes the configuration and the Terraform and opens a pull request. An engineer checks it, and only then does it get merged.",
        "Mailroom is live on a handful of inboxes today. Rolling it out further is my goal for 2027.",
      ],
    },
    {
      id: "scale",
      title: "Planning for inbox 1,001",
      paragraphs: [
        "By default, an AWS account can have up to 1,000 agents and 1,000 IAM roles. We could ask for more, but one agent for every inbox is not a good structure at that size.",
        "Instead we are planning two tiers. Most inboxes need the same few things, such as labeling, categorizing and extracting, so they will share an agent and differ only in configuration. Inboxes with sensitive content or their own business logic will get a dedicated agent.",
      ],
    },
    {
      id: "next",
      title: "What comes next is governance",
      paragraphs: [
        "Today each agent only sees its own inbox. But the five messages about the bridge arrived in three of them. We want to recognize a story no matter where it comes in, and route it to the right person.",
        "Technically that is the easy part. The hard part is deciding which inboxes may be combined, how sensitive their content is and who has to approve it. That is my other goal for 2027.",
      ],
    },
  ] as {
    id: string;
    title: string;
    paragraphs: string[];
    steps?: { title: string; text: string }[];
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
      thumbnailUrl: reinventTalk.video.thumbnailUrl,
      uploadDate: reinventTalk.video.uploadDate,
      duration: reinventTalk.video.duration,
      embedUrl: `https://www.youtube.com/embed/${videoId}`,
    },
  ],
}).replace(/</g, "\\u003c");
