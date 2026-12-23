import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { reinventTalk } from "@/content/reinvent-talk";
import {
  appearances,
  bookingHref,
  career,
  email,
  familyPhotos,
  keynote,
  offers,
  organizerFacts,
  profiles,
  reinventVideoHref,
  shortBio,
  siteUrl,
  stats,
  talks,
  teamOutcomes,
  work,
} from "@/content/site";
import { structuredData } from "@/content/structured-data";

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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <Header />
      <main>

      {/* Hero. On phones the buttons and stage photo come before the intro text. */}
      <section className="pt-16 min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-[1.15fr_0.85fr] md:grid-rows-[auto_auto_1fr] md:gap-x-16 w-full">
          <div>
            <p className="text-xl md:text-2xl font-black tracking-tight mb-5">
              <span className="block text-accent">Principal Engineer, AI Enablement</span>
              <span className="block text-muted">The New York Times</span>
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.02] tracking-tight mb-7">
              Everyone is coding now. <span className="text-accent">I help make it grown-up.</span>
            </h1>
          </div>
          <p className="order-3 md:order-none text-lg md:text-xl text-muted font-medium leading-relaxed max-w-xl mt-8 md:mt-0 md:mb-9">
            I&rsquo;m Daniela Kinsella. I give keynotes and technical talks, and I run hands-on workshops that get teams
            building with AI agents. Everything I teach comes from systems I run in production on the AI Enablement
            team at The New York Times.
          </p>
          <div className="order-1 md:order-none md:self-start flex flex-wrap gap-4">
            <a
              href={bookingHref}
              className="inline-flex items-center px-6 py-3 rounded-full bg-accent text-ink font-bold hover:bg-white transition-colors"
            >
              Book me for your event
            </a>
            <a
              href={reinventVideoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border-2 border-white/25 text-white font-bold hover:border-accent hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3.5v17l14-8.5z" />
              </svg>
              Watch me speak
            </a>
          </div>
          {/* The session title and Daniela's name and role are part of the photo, so it is never cropped */}
          <Image
            src="/images/reinvent-2026.jpg"
            alt="Daniela Kinsella on stage at AWS re:Invent, presenting “Automate your business processes with workflow agents on AgentCore”"
            width={1200}
            height={1500}
            priority
            sizes="(max-width: 768px) 90vw, 448px"
            className="order-2 md:order-none mt-8 md:mt-0 w-full h-auto max-w-md rounded-sm md:col-start-2 md:row-start-1 md:row-span-3 md:self-center md:justify-self-end"
          />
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
              <h3 className="text-3xl md:text-5xl font-black leading-[1.05] tracking-tight mb-2">{keynote.title}</h3>
              <p className="text-xl md:text-2xl font-black text-panel-light leading-tight mb-7">{keynote.subtitle}</p>
              <div className="space-y-4 text-lg text-panel font-medium leading-relaxed max-w-xl">
                {keynote.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <dl className="md:border-l md:border-ink/15 md:pl-10 space-y-6 self-center">
              <div>
                <dt className="text-sm font-extrabold text-panel-light mb-1">Who it&rsquo;s for</dt>
                <dd className="font-bold leading-snug">{keynote.audience}</dd>
              </div>
              <div>
                <dt className="text-sm font-extrabold text-panel-light mb-1">What people take away</dt>
                <dd className="font-bold leading-snug">{keynote.takeaway}</dd>
              </div>
              <div>
                <dt className="text-sm font-extrabold text-panel-light mb-1">Last given</dt>
                <dd className="font-bold leading-snug">{keynote.lastGiven}</dd>
              </div>
            </dl>
          </article>

          {/* Latest talk, on video */}
          <article className="mt-6 bg-ink rounded-sm p-8 md:p-12 grid md:grid-cols-[1.35fr_0.65fr] gap-8 md:gap-16 items-center">
            <div>
              <p className="text-accent font-bold mb-3">Latest talk</p>
              <h3 className="text-3xl md:text-5xl font-black leading-[1.05] tracking-tight mb-5">
                On stage at AWS re:Invent 2026
              </h3>
              <p className="text-lg text-muted font-medium leading-relaxed max-w-xl">
                I presented in Las Vegas on December 3, together with Will Matos and Heeki Park from AWS. The full
                session is on YouTube, and my part starts at 43:18.
              </p>
            </div>
            <div className="md:justify-self-end flex flex-wrap md:flex-col items-start gap-4">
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
              <Link
                href={reinventTalk.path}
                className="inline-flex items-center px-6 py-3 rounded-full border-2 border-white/25 text-white font-bold hover:border-accent hover:text-accent transition-colors"
              >
                Read the talk
              </Link>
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
              <Image
                src="/images/story/portrait.jpg"
                alt="Daniela Kinsella"
                width={1200}
                height={1600}
                sizes="112px"
                className="w-28 h-auto rounded-sm mb-6"
              />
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
              {email}
            </a>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-bold">
              {profiles.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                    {p.label}
                  </a>
                </li>
              ))}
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
            <a href={siteUrl} className="text-accent hover:text-white transition-colors">
              danielakinsella.com
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
