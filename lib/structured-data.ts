import { links } from "./links";

const SITE_URL = "https://chetanrakheja.com";

/**
 * schema.org JSON-LD for the whole site: one Person (the entity Google should connect to this name) and
 * one WebSite. Only facts already public on the site or the README go here. `sameAs` lists profiles that
 * are verifiably Chetan's; add the X or YouTube URL only once those accounts exist and use the same name.
 * Email is deliberately left out so it is not harvested.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Chetan Rakheja",
      url: SITE_URL,
      jobTitle: "Senior SDET & AI Engineer",
      description:
        "Senior SDET with 6+ years in distributed systems and backend engineering. Designing LLM agent workflows, MCP tooling, and production AI infrastructure.",
      address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
      knowsAbout: ["Software testing", "LLM agent workflows", "MCP tooling", "Distributed systems", "Python", "Next.js"],
      sameAs: [links.linkedin, links.github, links.aicredits, links.masterprompting],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Chetan Rakheja",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

/** JSON for a script tag. `<` is escaped so no string in the data can close the tag early. */
export function structuredDataJson(): string {
  return JSON.stringify(structuredData).replace(/</g, "\\u003c");
}
