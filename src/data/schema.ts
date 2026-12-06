import { businessEmail, companyName, generalEmail, locations, scientificEmail } from "./company";
import { leadership } from "./leadership";
import { pages, type PagePath } from "./pages";

export function structuredData(path: PagePath, site: URL) {
  const url = (value: string) => new URL(value, site).href;
  const ref = (value: string) => ({ "@id": url(value) });
  const org = ref("/#organization");
  const website = ref("/#website");
  const page = pages[path];
  const graph: Record<string, unknown>[] = [
    {
      ...org, "@type": "Organization", name: "Nova mAb Biosciences", legalName: companyName,
      alternateName: "Nova mAb", url: url("/"), logo: url("/assets/nova-mab-logo.webp"),
      description: "A biotechnology company in Hyderabad, India developing recombinant monoclonal antibodies for cancer diagnostics.",
      email: generalEmail,
      location: locations.map(place => ({
        "@type": "Place", name: place.name,
        address: { "@type": "PostalAddress", streetAddress: place.streetAddress,
          addressLocality: place.locality, addressRegion: "Telangana", addressCountry: "IN",
          postalCode: place.postalCode },
        hasMap: place.mapUrl,
      })),
      contactPoint: [
        { "@type": "ContactPoint", contactType: "Scientific enquiries", email: scientificEmail },
        { "@type": "ContactPoint", contactType: "Business enquiries", email: businessEmail },
      ],
    },
    { ...website, "@type": "WebSite", name: "Nova mAb Biosciences", alternateName: "Nova mAb", url: url("/"), publisher: org, inLanguage: "en" },
    {
      ...ref(path + "#webpage"), "@type": path === "/company" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage",
      url: url(path), name: page.title, description: page.description, inLanguage: "en", isPartOf: website, about: org,
      breadcrumb: path === "/" ? undefined : ref(path + "#breadcrumb"),
      mainEntity: path === "/leadership" ? leadership.map(p => ref(path + "#" + p.id)) : path === "/company" ? org : undefined,
    },
  ];
  if (path !== "/") graph.push({
    ...ref(path + "#breadcrumb"), "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: url("/") },
      { "@type": "ListItem", position: 2, name: page.label, item: url(path) },
    ],
  });
  if (path === "/leadership") {
    graph.push(...leadership.map(p => ({
      ...ref(path + "#" + p.id), "@type": "Person", name: p.name, description: p.bio,
      jobTitle: ["Chairman", "Managing Director"].includes(p.role) ? p.role : undefined,
      affiliation: org, url: url(path + "#" + p.id), image: url("/assets/" + p.image + ".webp"),
    })));
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
