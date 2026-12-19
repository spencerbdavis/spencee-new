import { Hero } from "@/components/home/hero";
import { StatsBar } from "@/components/home/stats-bar";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { GalleryBand } from "@/components/home/gallery-band";
import { TwoPaths } from "@/components/home/two-paths";
import { OffTheClock } from "@/components/home/off-the-clock";
import { About } from "@/components/home/about";
import { Skills } from "@/components/home/skills";
import { Engagements } from "@/components/home/engagements";
import { Contact } from "@/components/home/contact";
import { LiveStrip } from "@/components/live/live-strip";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { FREELANCE_MODE } from "@/lib/config";
import { JsonLd } from "@/components/seo/json-ld";
import { PERSON_REF } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: SITE_CONFIG.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  ...PERSON_REF,
  alternateName: ["Spencer Davis", "spencerbdavis"],
  description:
    "Seattle-area software engineer building applied AI, integrations and internal tools for a 60+ property real estate company, plus independent weather, radar, flight-tracking and iOS products.",
  email: `mailto:${SITE_CONFIG.email}`,
  image: `${SITE_CONFIG.url}/headshot.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Seattle", addressRegion: "WA", addressCountry: "US" },
  jobTitle: "Software Engineer — Applied AI, Integrations & Web",
  worksFor: { "@type": "Organization", name: "Bonavista Management" },
  homeLocation: { "@type": "Place", name: "Renton, WA" },
  knowsAbout: ["Applied AI", "Model Evaluation", "API Integration", "Internal Tools", "TypeScript", "Next.js", "Python", "Browser Automation", "MCP", "Computer Vision", "Weather Radar", "ADS-B", "Android", "iOS", "Swift", "SwiftUI", "HealthKit", "Bluetooth Low Energy", "Reverse Engineering", "Local SEO", "Web Development"],
  sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.github, SITE_CONFIG.appStoreDeveloper, SITE_CONFIG.pixabay],
  subjectOf: [
    { "@type": "SoftwareSourceCode", name: "Weigh (Wyze Scale Ultra iPhone app)", codeRepository: "https://github.com/spencerbdavis/wyze-scale-ultra-ios" },
    { "@type": "SoftwareSourceCode", name: "Overhead flight tracker", codeRepository: "https://github.com/spencerbdavis/sky-over-renton" },
  ],
};

/**
 * The products I build and run on my own, each tied to the same person. The App Store lists me as "Spencer Davis" and
 * this site as "Spencer D'Avis"; naming the products here, with one @id as their creator, lets search and answer
 * engines treat both spellings and every product as one person's work.
 */
const PRODUCTS: { name: string; url: string; type: "WebApplication" | "MobileApplication" | "WebSite"; category: string; description: string; caseStudy?: string }[] = [
  { name: "RntWx", url: "https://www.rntwx.com", type: "WebApplication", category: "WeatherApplication", description: "Neighborhood weather for Renton, WA: live radar, power outages, traffic cameras, rivers and a weather almanac.", caseStudy: "/projects/rntwx" },
  { name: "raining.here", url: "https://raining.here", type: "WebApplication", category: "WeatherApplication", description: "Is it raining here? Live rain and the next hour, minute by minute, for Seattle to Olympia, with an iPhone app.", caseStudy: "/projects/raining-here" },
  { name: "Overhead", url: "https://overhead.here", type: "WebApplication", category: "TravelApplication", description: "Live flight tracker for Renton and Seattle from a home ADS-B antenna, including Boeing Renton first flights.", caseStudy: "/projects/overhead" },
  { name: "floorplan.fast", url: "https://www.floorplan.fast", type: "MobileApplication", category: "BusinessApplication", description: "iPhone LiDAR floor plans for multifamily and commercial spaces: dimensioned PDF, PNG and DXF output." },
  { name: "nobg", url: "https://nobg.here", type: "WebApplication", category: "MultimediaApplication", description: "Free background remover that runs on your own device: no sign-up, no watermark, full resolution." },
  { name: "PugetWX", url: "https://pugetwx.com", type: "WebApplication", category: "WeatherApplication", description: "Puget Sound weather explained as it happens: radar, town forecasts and a snow watch." },
  { name: "archive.spenc.ee", url: "https://archive.spenc.ee", type: "WebSite", category: "Archive", description: "High-resolution scans of mid-century map covers and commercial illustration.", caseStudy: "/projects/archive" },
];

const productsJsonLd = {
  "@context": "https://schema.org",
  "@graph": PRODUCTS.map((p) => ({
    "@type": p.type,
    "@id": `${p.url}/#app`,
    name: p.name,
    url: p.url,
    description: p.description,
    ...(p.type === "WebSite" ? {} : { applicationCategory: p.category, operatingSystem: p.type === "MobileApplication" ? "iOS" : "Web browser" }),
    creator: { "@id": PERSON_REF["@id"] },
    author: { "@id": PERSON_REF["@id"] },
    ...(p.caseStudy ? { subjectOf: { "@type": "CreativeWork", url: `${SITE_CONFIG.url}${p.caseStudy}` } } : {}),
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={productsJsonLd} />
      <Hero />
      <StatsBar />
      <section className="container-site pt-12 pb-4">
        <p className="label-mono mb-3">Side projects I run, live right now</p>
        <LiveStrip />
      </section>
      <FeaturedProjects />
      <TwoPaths />
      <About />
      <OffTheClock />
      <Skills />
      <GalleryBand />
      {FREELANCE_MODE === "secondary" && <Engagements />}
      <Contact />
    </>
  );
}
