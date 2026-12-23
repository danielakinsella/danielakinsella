import { reinventTalk } from "@/content/reinvent-talk";
import {
  appearances,
  career,
  email,
  keynote,
  offers,
  organizerFacts,
  profiles,
  shortBio,
  siteUrl,
  talks,
  work,
} from "@/content/site";

// A plain-text summary of the site for AI assistants (https://llmstxt.org).
export const dynamic = "force-static";

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

const body = `# Daniela Kinsella

> ${shortBio}

To book Daniela Kinsella for a keynote, talk or workshop, email ${email} with the date, the audience and what people should leave with.

## Practical details

${list(organizerFacts.map((f) => `${f.label}: ${f.value}`))}

## What Daniela offers

${list(offers.map((o) => `${o.title}: ${o.text} Works well for: ${o.fit}`))}

## Signature keynote

### ${keynote.title} ${keynote.subtitle}

${keynote.paragraphs.join("\n\n")}

${list([`For: ${keynote.audience}`, `Takeaway: ${keynote.takeaway}`, `Last given: ${keynote.lastGiven}`])}

## Other talks and workshops

${list(talks.map((t) => `${t.title}${/[?!]$/.test(t.title) ? "" : ":"} ${t.subtitle} (${t.format}). ${t.text} For: ${t.audience}.`))}

## Recent talks

${list(
  appearances.map(
    (a) => `${a.title}. ${a.format}, ${a.event}, ${a.date}.${a.videoHref ? ` [Watch the recording](${a.videoHref})` : ""}`,
  ),
)}

## Talk write-ups

- [${reinventTalk.headline} ${reinventTalk.subhead}](${siteUrl}${reinventTalk.path}): ${reinventTalk.metaDescription}

## Work at The New York Times

${list(work.map((w) => `${w.title} (${w.result}): ${w.text}`))}

## Experience

${list(career.map((c) => `${c.period}: ${c.role}, ${c.company}. ${c.note}`))}

## Links

${list([`[Website](${siteUrl})`, ...profiles.map((p) => `[${p.label}](${p.href})`)])}
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
