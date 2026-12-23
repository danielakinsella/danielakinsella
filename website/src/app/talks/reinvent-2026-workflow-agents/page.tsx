import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { reinventStructuredData, reinventTalk as talk } from "@/content/reinvent-talk";
import { bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: talk.metaTitle,
  description: talk.metaDescription,
  alternates: { canonical: talk.path },
  openGraph: {
    type: "article",
    url: talk.path,
    siteName: "Daniela Kinsella",
    title: `${talk.headline} ${talk.subhead}`,
    description: talk.metaDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${talk.headline} ${talk.subhead}`,
    description: talk.metaDescription,
  },
};

export default function ReinventTalkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: reinventStructuredData }} />
      <Header />
      <main>
        {/* Title and video */}
        <section className="pt-32 md:pt-40 pb-20 md:pb-28">
          <div className="max-w-6xl mx-auto px-6">
            <p className="font-black text-accent text-lg md:text-xl mb-5">AWS re:Invent 2026</p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.02] tracking-tight max-w-4xl">
              {talk.headline}
            </h1>
            <p className="mt-4 text-2xl md:text-3xl font-black text-muted leading-tight">{talk.subhead}</p>
            <p className="mt-8 text-lg md:text-xl text-muted font-medium leading-relaxed max-w-2xl">{talk.intro}</p>

            <div className="mt-12 grid lg:grid-cols-[1.9fr_1fr] gap-8 lg:gap-12 items-start">
              <div className="relative aspect-video bg-panel rounded-sm overflow-hidden">
                <iframe
                  src={talk.video.embedUrl}
                  title={`Video: ${talk.sessionTitle}`}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div>
                <dl className="border-t border-white/15">
                  {talk.facts.map((f) => (
                    <div key={f.label} className="border-b border-white/15 py-4">
                      <dt className="text-sm font-bold text-accent mb-1">{f.label}</dt>
                      <dd className="font-semibold leading-snug">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-muted font-medium leading-relaxed">
                  The video starts at my part, 43:18.{" "}
                  <a
                    href={talk.video.watchHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-bold underline underline-offset-4 hover:text-accent transition-colors"
                  >
                    Watch it on YouTube
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section aria-label="Results of the alert inbox agent" className="border-y border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
            {talk.results.map((r) => (
              <div key={r.value}>
                <p className="text-4xl md:text-5xl font-black text-accent leading-none mb-3">{r.value}</p>
                <p className="text-sm font-semibold text-muted leading-snug">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Takeaways */}
        <section aria-labelledby="takeaways-heading" className="py-20 md:py-28 bg-panel">
          <div className="max-w-6xl mx-auto px-6">
            <h2 id="takeaways-heading" className="text-3xl sm:text-4xl md:text-5xl font-black leading-[1.08] tracking-tight mb-12">
              What to take away
            </h2>
            <ul className="grid md:grid-cols-3 gap-10 md:gap-12">
              {talk.takeaways.map((t) => (
                <li key={t.title} className="border-t-2 border-accent pt-6">
                  <h3 className="text-2xl font-black leading-[1.15] tracking-tight mb-3">{t.title}</h3>
                  <p className="text-muted font-medium leading-relaxed">{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The talk, written down */}
        <article aria-labelledby="writeup-heading" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-6">
            <h2 id="writeup-heading" className="text-3xl sm:text-4xl md:text-5xl font-black leading-[1.08] tracking-tight mb-12">
              The talk, written down
            </h2>
            {talk.sections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-heading`}
                className="border-t border-white/15 py-10 md:py-12 grid md:grid-cols-[0.8fr_1.2fr] gap-5 md:gap-16 scroll-mt-16"
              >
                <h3 id={`${s.id}-heading`} className="text-2xl md:text-3xl font-black leading-[1.12] tracking-tight">
                  {s.title}
                </h3>
                <div className="space-y-5 text-lg text-muted font-medium leading-relaxed max-w-2xl">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.steps && (
                    <ol className="space-y-4">
                      {s.steps.map((step, i) => (
                        <li key={step.title} className="flex gap-4">
                          <span aria-hidden="true" className="font-black text-accent">
                            {i + 1}
                          </span>
                          <span>
                            <strong className="font-black text-white">{step.title}</strong> {step.text}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                  {s.after?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        {/* Contact */}
        <section aria-labelledby="book-heading" className="on-accent py-20 md:py-28 bg-accent text-ink">
          <div className="max-w-6xl mx-auto px-6">
            <h2 id="book-heading" className="text-4xl md:text-6xl font-black leading-[1.04] tracking-tight mb-6 max-w-3xl">
              Want this talk at your event?
            </h2>
            <p className="text-lg font-semibold max-w-xl mb-8">
              I give talks and live demos about this work, and I run workshops where your team builds its own agents.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={bookingHref}
                className="inline-flex items-center px-6 py-3 rounded-full bg-ink text-white font-bold hover:bg-white hover:text-ink transition-colors"
              >
                Book me for your event
              </a>
              <Link
                href="/#talks"
                className="inline-flex items-center px-6 py-3 rounded-full border-2 border-ink font-bold hover:bg-white hover:border-white transition-colors"
              >
                See all my talks
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 text-sm text-muted font-semibold">
          <p>&copy; {new Date().getFullYear()} Daniela Kinsella. All opinions are my own, not my employer&rsquo;s.</p>
        </div>
      </footer>
    </>
  );
}
