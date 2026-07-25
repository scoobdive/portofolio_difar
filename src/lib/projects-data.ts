export type ProjectCategory =
  | "Restoration"
  | "Research"
  | "Expedition"
  | "Monitoring"
  | "Consulting"
  | "Interdisciplinary";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  location: string;
  year: string;
  role: string;
  category: ProjectCategory;
  overview: string;
  objectives: string[];
  methodology: string[];
  impact: string[];
  lessons: string[];
  galleryCount: number;
};

export const PROJECTS: Project[] = [
  {
    slug: "sea-garden",
    title: "Sea Garden — Community Coral Restoration",
    tagline: "Community-based reef restoration with Pokdarwis Punggawa.",
    location: "Teluk Kiluan, Lampung",
    year: "2021 — 2025",
    role: "Assistant Field Researcher & Restoration Practitioner",
    category: "Restoration",
    overview:
      "A five-year community-based coral restoration program in partnership with the Punggawa Tourism Awareness Group (Pokdarwis). The initiative bridges reef ecology, small-scale fabrication and tourism-based livelihoods to build long-term ecological resilience at degraded reef sites.",
    objectives: [
      "Rehabilitate degraded reef substrate through active coral transplantation.",
      "Empower local fishing and tourism communities as long-term reef stewards.",
      "Generate longitudinal data on coral growth, survival and structural integrity.",
    ],
    methodology: [
      "Designed and fabricated underwater Web Spider frame structures for coral propagation.",
      "Executed full workflow: material prep, submerged installation, and post-installation health monitoring.",
      "Conducted periodic quantitative evaluation of fragment survival and structure integrity at Pulau Kelapa.",
      "Facilitated community workshops with Pokdarwis Punggawa to co-manage the Sea Garden site.",
    ],
    impact: [
      "Established the 'Sea Garden' as a community-managed restoration and monitoring site (Aug 2025).",
      "Delivered growth-performance datasets informing adaptive management of restoration structures.",
      "Created a reproducible community-based conservation model transferable to other Lampung coastal sites.",
    ],
    lessons: [
      "Community trust is a scientific instrument — data quality follows relationship quality.",
      "Modular, locally-fabricated structures outperform imported hardware for long-term maintenance.",
      "Restoration only holds when livelihoods hold; ecotourism was the retention layer.",
    ],
    galleryCount: 6,
  },
  {
    slug: "thesis-cuku-nyinyi",
    title: "Nutrients & Zooxanthellae Density — Undergraduate Thesis",
    tagline:
      "Quantifying nutrient–symbiont relationships as a proxy for reef bleaching risk.",
    location: "Kawasan Ekowisata Cuku Nyinyi, Lampung",
    year: "2024 — 2025",
    role: "Principal Researcher",
    category: "Research",
    overview:
      "Independently designed and executed thesis research investigating the relationship between dissolved nitrate & phosphate concentrations and zooxanthellae density in scleractinian corals — a physiological signal directly relevant to bleaching susceptibility.",
    objectives: [
      "Characterize reef condition using quantitative benthic monitoring.",
      "Test statistical association between nutrient concentration and symbiont density.",
      "Translate findings into practical bleaching-risk indicators for reef management.",
    ],
    methodology: [
      "PIT and UPT transects across multiple stations for benthic cover.",
      "Coral tissue sampling and zooxanthellae density counting.",
      "Water sampling with spectrophotometric analysis of nitrate and phosphate.",
      "CPCe classification of benthic categories; Pearson correlation and non-parametric tests in XLStat & SPSS.",
    ],
    impact: [
      "Produced a robust dataset on live coral cover and community structure at an under-studied ecotourism reef.",
      "Delivered statistically-grounded findings linking water chemistry to symbiont physiology.",
      "Generated a methodological template applicable to other Lampung ecotourism reefs.",
    ],
    lessons: [
      "Nutrient signal is subtle; sampling design determined whether the story was legible.",
      "Interdisciplinary framing (chemistry + biology) unlocked interpretations that single-domain data missed.",
    ],
    galleryCount: 5,
  },
  {
    slug: "krakatau-expedition",
    title: "I-SEE Krakatau Scientific Expedition",
    tagline:
      "Benthic inventories across four active volcanic island reef systems.",
    location: "Krakatau Archipelago, Sunda Strait",
    year: "September 2024",
    role: "Scientific Diver & Research Equipment Manager",
    category: "Expedition",
    overview:
      "ITERA Scientific Expedition & Exploration (I-SEE) to the Krakatau Archipelago — systematic bioecological inventories across Rakata Besar, Panjang, Sertung and Anak Krakatau under active volcanic conditions.",
    objectives: [
      "Document benthic community composition around a geologically dynamic archipelago.",
      "Collect biological specimens under strict scientific-dive protocols.",
      "Deliver a full-cycle equipment operation model for future ITERA expeditions.",
    ],
    methodology: [
      "Line Intercept Transect (LIT) surveys across four island stations.",
      "Free Picking Sample specimen collection following dive-safety SOPs.",
      "End-to-end equipment lifecycle: pre-field prep, in-field deployment, post-expedition maintenance.",
    ],
    impact: [
      "Contributed reef-community baselines for four volcanic sites with limited prior documentation.",
      "Standardized equipment protocols reused in subsequent ITERA scientific-dive engagements.",
    ],
    lessons: [
      "In volcanically active water, safety planning IS the science — no protocol, no dataset.",
      "Equipment inventories are the invisible spine of any expedition-scale dataset.",
    ],
    galleryCount: 8,
  },
  {
    slug: "seribu-internship",
    title: "Kepulauan Seribu National Park — Reef Monitoring Internship",
    tagline: "Long-term reef monitoring inside SPTN Region III.",
    location: "Pulau Pramuka, Jakarta Bay",
    year: "June — August 2023",
    role: "Research Intern — Coral Reef Monitoring",
    category: "Monitoring",
    overview:
      "Research internship with Balai Taman Nasional Kepulauan Seribu contributing to the National Park's long-term reef condition database, from raw field acquisition through institutional reporting.",
    objectives: [
      "Assess reef health across SPTN Region III monitoring stations.",
      "Strengthen the National Park's longitudinal monitoring dataset.",
      "Translate ecological findings into zone-management recommendations.",
    ],
    methodology: [
      "Transect-based coral cover acquisition across Pulau Pramuka stations.",
      "Complete field-data pipeline: raw sheets → tabulation → QC → cover analysis.",
      "Formal presentation of findings to National Park authorities.",
    ],
    impact: [
      "Delivered structured datasets integrated into the Park's monitoring database.",
      "Evidence-based recommendations for sustainable reef zoning strategies.",
    ],
    lessons: [
      "Institutional monitoring survives when data pipelines are boring, standardized and audit-ready.",
      "Communicating uncertainty to decision-makers matters more than communicating results.",
    ],
    galleryCount: 6,
  },
  {
    slug: "adcp-kuala-jaya",
    title: "Kuala Jaya ADCP Oceanographic Survey",
    tagline: "Underwater deployment and recovery of an ADCP current profiler.",
    location: "Kuala Jaya, South Lampung",
    year: "2023",
    role: "Scientific Diver — ADCP Deployment & Recovery",
    category: "Consulting",
    overview:
      "Full technical procedure for underwater deployment and scheduled recovery of an Acoustic Doppler Current Profiler at operational depth, generating hydrodynamic profiles used in regional planning.",
    objectives: [
      "Deploy ADCP at precise operational depth and orientation.",
      "Recover instrument intact within scheduled survey window.",
      "Deliver clean current-profile datasets for regional analysis.",
    ],
    methodology: [
      "Pre-deployment calibration and mooring preparation.",
      "Underwater positioning at target depth per deployment SOP.",
      "Scheduled recovery with data integrity checks pre- and post-recovery.",
    ],
    impact: [
      "Generated hydrodynamic baseline of South Lampung coastal waters.",
      "Supported downstream regional resource and infrastructure planning.",
    ],
    lessons: [
      "Instrument orientation at depth defines dataset validity long before analysis begins.",
    ],
    galleryCount: 4,
  },
  {
    slug: "pltu-tarahan",
    title: "PLTU Tarahan Substrate Survey",
    tagline:
      "Scientific diving substrate assessment for port infrastructure feasibility.",
    location: "Tarahan, Lampung",
    year: "August 2025",
    role: "Scientific Diving Substrate Survey Assistant",
    category: "Consulting",
    overview:
      "Contracted engagement with the Marine Engineering Department, ITERA. Conducted scientific-diving substrate assessments — sediment type, particle size, compaction and benthic cover — feeding a port infrastructure feasibility study.",
    objectives: [
      "Characterize seabed substrate under proposed port infrastructure.",
      "Deliver benthic-cover context alongside geotechnical parameters.",
      "Support cross-disciplinary engineering design decisions.",
    ],
    methodology: [
      "In-situ underwater substrate characterization by scientific dive.",
      "Sediment sampling for particle size and compaction analysis.",
      "Structured benthic-cover documentation across assessment stations.",
    ],
    impact: [
      "Delivered geotechnical + benthic dataset supporting marine engineering design decisions.",
      "Demonstrated marine-science value inside a traditionally engineering-led feasibility workflow.",
    ],
    lessons: [
      "Ecological framing carries weight in engineering rooms when the numbers are precise.",
    ],
    galleryCount: 4,
  },
  {
    slug: "dkv-pahawang",
    title: "DKV Cross-disciplinary Underwater Visual Grant",
    tagline:
      "Underwater scientific reference library for a faculty animation project.",
    location: "Pulau Pahawang, Lampung",
    year: "August 2025",
    role: "Underwater Visual Data Collector",
    category: "Interdisciplinary",
    overview:
      "Formally contracted interdisciplinary research grant with the Visual Communication Design (DKV) department. Acquired high-resolution underwater photographic and video data of corals, reef fish and benthic flora as the primary scientific reference library for a faculty-led animation production.",
    objectives: [
      "Produce a scientifically-accurate underwater visual reference set.",
      "Bridge marine science with creative digital media production.",
      "Establish a template for future cross-faculty research grants.",
    ],
    methodology: [
      "Structured underwater photo and video acquisition across reef zones.",
      "Species-level tagging and taxonomic annotation of collected media.",
      "Iterative review sessions with the DKV production team.",
    ],
    impact: [
      "Delivered a curated underwater reference library used in animation production.",
      "Opened an interdisciplinary pipeline between Marine Science and DKV at ITERA.",
    ],
    lessons: [
      "Scientific accuracy and visual storytelling reinforce each other when scoped together from day one.",
    ],
    galleryCount: 6,
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
