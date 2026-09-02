import data from "../config/site.json";

export const site = data;
export const isPublic = site.publication.mode === "public";
export const origin = site.publication.canonicalOrigin as string | null;
export const hasAllergy = site.services.allergy && site.services.allergyPresentationApproved;
export const title = `${site.professional.rqePediatrics ? "Pediatra" : "Atendimento pediátrico"} em Alcântara, São Gonçalo | ${site.professional.name}`;
export const description = "Atendimento pediátrico particular no Consultório Medico, em Alcântara, São Gonçalo. Conheça a Dra. Rosimara Franco e solicite seu agendamento.";
export const address = { "@type": "PostalAddress", streetAddress: `${site.practice.street}, ${site.practice.district}`, addressLocality: site.practice.city, addressRegion: site.practice.state, postalCode: site.practice.postalCode, addressCountry: site.practice.country };
export function absolute(path: string) { return origin ? new URL(path, origin).href : undefined; }
export function schemaGraph() {
  const nodes: Record<string, unknown>[] = [{ "@type": "Person", ...(origin ? { "@id": absolute("/#profissional"), url: absolute("/") } : {}), name: site.professional.name, description: site.professional.description, telephone: site.practice.phone, address,
    ...(site.professional.crm ? { hasCredential: [{ "@type": "EducationalOccupationalCredential", name: site.professional.crm }, ...[site.professional.rqePediatrics, site.professional.rqeAllergy].filter(Boolean).map(name => ({ "@type": "EducationalOccupationalCredential", name }))] } : {}) }];
  if (origin) nodes.unshift({ "@type": "WebSite", "@id": absolute("/#site"), url: absolute("/"), name: site.practice.brand, inLanguage: "pt-BR" }, { "@type": "WebPage", "@id": absolute("/#pagina"), url: absolute("/"), name: title, description, inLanguage: "pt-BR", isPartOf: { "@id": absolute("/#site") }, about: { "@id": absolute("/#profissional") } });
  if (site.practice.medicalClinicConfirmed) nodes.push({ "@type": "MedicalClinic", ...(origin ? { "@id": absolute("/#consultorio"), url: absolute("/") } : {}), name: site.practice.brand, telephone: site.practice.phone, address, ...(site.links.officialMaps ? { hasMap: site.links.officialMaps } : {}) });
  return { "@context": "https://schema.org", "@graph": nodes };
}
export function pageMetadata(pageTitle: string, path: string, pageDescription: string) {
  return { title: pageTitle, description: pageDescription, alternates: origin ? { canonical: absolute(path) } : undefined,
    openGraph: { type: "website" as const, locale: "pt_BR", siteName: site.practice.brand, title: pageTitle, description: pageDescription, ...(origin ? { url: absolute(path) } : {}) },
    twitter: { card: "summary" as const, title: pageTitle, description: pageDescription } };
}
