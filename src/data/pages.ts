export const pages = {
  "/": {
    label: "Home",
    title: "Nova mAb Biosciences | Recombinant Antibodies for Cancer Diagnostics",
    description: "Nova mAb Biosciences develops recombinant monoclonal antibodies in Hyderabad, India, for cancer biomarker detection and tissue-based immunohistochemistry (IHC).",
    preview: "brand",
  },
  "/company": {
    label: "Our company",
    title: "Biotechnology Research in Hyderabad | Nova mAb Biosciences",
    description: "Learn why Nova mAb Biosciences was founded in Hyderabad and how its team is developing Indian recombinant antibody technology for tissue-based cancer diagnostics.",
    preview: "brand",
  },
  "/technology": {
    label: "Technology platform",
    title: "Recombinant Monoclonal Antibody Development | Nova mAb Biosciences",
    description: "Explore Nova mAb’s antibody discovery, recombinant engineering, production and diagnostic validation platform, from single B-cell screening to tissue evaluation.",
    preview: "technology",
  },
  "/diagnostics": {
    label: "Diagnostic focus",
    title: "IHC Antibody Research and Cancer Biomarkers | Nova mAb Biosciences",
    description: "Explore Nova mAb’s early immunohistochemistry feasibility work on six tissue markers: SMA, Desmin, ER, PR, CK7 and CK20. View staining images for each marker.",
    preview: "diagnostics",
  },
  "/leadership": {
    label: "Leadership",
    title: "Scientific and Business Leadership | Nova mAb Biosciences",
    description: "Meet T. Vijayaraghavan, K. Venkat Reddy, Dr. Mukesh Gandhari and Dr. P. Srinivas Reddy, the team guiding Nova mAb’s research, strategy and operations.",
    preview: "brand",
  },
  "/partnerships": {
    label: "Partnerships",
    title: "Antibody Research and Diagnostic Partnerships | Nova mAb Biosciences",
    description: "Discuss antibody research, diagnostic development and distribution opportunities with Nova mAb for academic institutions, pathology labs and industry partners.",
    preview: "partnerships",
  },
  "/contact": {
    label: "Contact Us",
    title: "Contact Us in Hyderabad | Nova mAb Biosciences",
    description: "Find Nova mAb’s Hyderabad laboratory and registered office, get directions, and contact the team for scientific collaborations, diagnostics or business enquiries.",
    preview: "brand",
  },
} as const;

export type PagePath = keyof typeof pages;

export const previewAlt = {
  brand: "Nova mAb Biosciences logo",
  technology: "Nova mAb Biosciences logo and a molecular antibody illustration",
  diagnostics: "Nova mAb Biosciences logo and an illustrative stained tissue micrograph",
  partnerships: "Nova mAb Biosciences logo and an illustrative pathology laboratory",
};
