import { appearances, email, employer, jobTitle, offers, profiles, shortBio, siteUrl } from "./site";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: "Daniela Kinsella",
  url: siteUrl,
  image: `${siteUrl}/images/story/portrait.jpg`,
  jobTitle,
  description: shortBio,
  email: `mailto:${email}`,
  worksFor: { "@type": "Organization", name: employer, url: "https://www.nytimes.com/" },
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
  sameAs: [...profiles.map((p) => p.href), "https://leaddev.com/community/daniela-kinsella"],
  makesOffer: offers.map((o) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: o.title, description: o.text },
  })),
  performerIn: appearances.flatMap((a) =>
    a.public
      ? [
          {
            "@type": "Event",
            name: `${a.title} (${a.public.name})`,
            startDate: a.public.startDate,
            location: {
              "@type": "Place",
              name: a.public.city,
              address: {
                "@type": "PostalAddress",
                addressLocality: a.public.city,
                addressRegion: a.public.region,
                addressCountry: "US",
              },
            },
            performer: { "@id": personId },
            ...(a.videoHref && {
              recordedIn: { "@type": "CreativeWork", name: a.title, url: a.videoHref },
            }),
          },
        ]
      : [],
  ),
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#page`,
      url: siteUrl,
      name: "Daniela Kinsella",
      inLanguage: "en-US",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: "Daniela Kinsella",
      inLanguage: "en-US",
      about: { "@id": personId },
    },
    person,
  ],
};

export const structuredData = JSON.stringify(graph).replace(/</g, "\\u003c");
