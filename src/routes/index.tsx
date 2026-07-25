import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PhotoPlaceholder } from "@/components/site-chrome";
import { PROJECTS } from "@/lib/projects-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Difar Egi Faidzin — Marine Conservation Practitioner & Scientific Diver",
      },
      {
        name: "description",
        content:
          "Marine Conservation Practitioner specializing in coral reef ecology, scientific diving, reef restoration and ecosystem monitoring across the Indonesian archipelago.",
      },
      {
        property: "og:title",
        content: "Difar Egi Faidzin — Marine Conservation Practitioner",
      },
      {
        property: "og:description",
        content:
          "Coral reef ecologist and scientific diver. Field-tested across Lampung, Krakatau and Kepulauan Seribu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const IMPACT = [
  ["4+", "Years of continuous field research"],
  ["8+", "Marine research & restoration projects"],
  ["163", "Students mentored across two labs"],
  ["4", "Major expedition reef sites"],
] as const;

const EXPERTISE = [
  {
    title: "Coral Reef Ecology",
    body: "Benthic community assessment, live coral cover classification, and reef condition analysis.",
  },
  {
    title: "Scientific Diving",
    body: "SSI-certified. LIT, PIT, UPT surveys, specimen sampling and ADCP deployment under SOP.",
  },
  {
    title: "Reef Restoration",
    body: "Web Spider coral transplantation, degraded-site rehabilitation and long-term structure monitoring.",
  },
  {
    title: "Marine Monitoring",
    body: "Longitudinal reef monitoring pipelines from raw field sheets through QC to institutional reports.",
  },
  {
    title: "GIS & Spatial Analysis",
    body: "ArcGIS and QGIS for reef mapping, station design and spatial context of ecological data.",
  },
  {
    title: "Water Quality & Biogeochemistry",
    body: "Nitrate/phosphate spectrophotometry, water & sediment sampling, nutrient–symbiont analysis.",
  },
  {
    title: "Data Analysis",
    body: "CPCe for benthic cover; XLStat and SPSS for correlation and non-parametric ecological statistics.",
  },
  {
    title: "Community Engagement",
    body: "Community-based conservation program design with Pokdarwis and coastal stakeholders.",
  },
];

function Home() {
  const featured = PROJECTS.slice(0, 3);

  return (
    <PageShell>
      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-abyss" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 20% 20%, oklch(0.35 0.13 220 / 0.9), transparent 55%), radial-gradient(ellipse at 80% 30%, oklch(0.25 0.1 235 / 0.8), transparent 60%), radial-gradient(ellipse at 60% 90%, oklch(0.72 0.18 40 / 0.18), transparent 55%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/40 via-abyss/70 to-abyss" />
        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40">
          <p className="text-sand/80 uppercase tracking-[0.3em] text-xs mb-6">
            Marine Conservation Practitioner · Scientific Diver · Indonesia
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-semibold text-sand leading-[1.03] max-w-4xl">
            Studying the reef,{" "}
            <span className="text-gradient-sea italic">restoring</span> what
            remains.
          </h1>
          <p className="mt-8 max-w-2xl text-sand/80 text-lg leading-relaxed">
            I'm Difar Egi Faidzin. I work at the intersection of coral reef
            ecology, scientific diving and community-based restoration —
            translating field data into decisions that protect Indonesia's reefs.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center rounded-full bg-coral text-abyss px-6 py-3 font-medium hover:brightness-110 transition"
            >
              View field work
            </Link>
            <a
              href="https://linkedin.com/in/difaregifaidzin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-sand/30 text-sand px-6 py-3 font-medium hover:bg-sand/10 transition"
            >
              LinkedIn
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-sand/30 text-sand px-6 py-3 font-medium hover:bg-sand/10 transition"
            >
              Contact
            </Link>
          </div>

          <dl className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-sand/15 pt-10">
            {IMPACT.map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl md:text-5xl text-sand">
                  {v}
                </dt>
                <dd className="mt-2 text-xs uppercase tracking-widest text-sand/60">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-28">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
              01 — About
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold">
              From the surface<br />to the substrate.
            </h2>
          </div>
          <div className="md:col-span-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I chose marine science because the reef doesn't wait. Coral cover
              is measurable, and the trajectory is not abstract — it is
              happening, transect by transect, under working divers'{" "}
              <span className="text-foreground">field notes</span>.
            </p>
            <p>
              For over four years I've worked reef ecology, restoration and
              scientific-diving operations across Lampung, the Krakatau
              Archipelago and Kepulauan Seribu National Park. My practice moves
              across the full arc — expedition logistics, in-water survey,
              statistical analysis and communicating findings to communities and
              institutional stakeholders.
            </p>
            <p>
              I care most about the interface where{" "}
              <span className="text-foreground">
                science becomes management
              </span>{" "}
              — where a nutrient signal turns into a bleaching-risk map, or a
              Web Spider frame becomes a community's livelihood asset.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="bg-secondary/40 border-y border-border">
        <div className="max-w-6xl mx-auto px-6 py-28">
          <div className="mb-14">
            <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
              02 — Core Expertise
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold">
              Methods, instruments and mindset
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPERTISE.map((e) => (
              <div
                key={e.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="font-display text-lg font-semibold">{e.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {e.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="max-w-6xl mx-auto px-6 py-28">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
              03 — Featured Field Work
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold">
              Selected projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="text-sm font-medium text-foreground underline underline-offset-4 hover:text-coral transition-colors"
          >
            See all projects →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-coral/60 transition-colors"
            >
              <PhotoPlaceholder label={p.location} aspect="aspect-[4/3]" />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold group-hover:text-coral transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                  {p.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
              04 — Certifications
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold">
              Credentials
            </h2>
          </div>
          <div className="md:col-span-8 grid sm:grid-cols-2 gap-4">
            {[
              {
                name: "Coral Reef Management (Mentored Course)",
                org: "Reef Resilience Network · The Nature Conservancy",
                year: "May 2026",
                body: "Reef resilience, MPA management, watershed management and community-based conservation under international mentors.",
              },
              {
                name: "Open Water Diver",
                org: "Scuba Schools International (SSI)",
                year: "Jan 2023",
                body: "Active — SSI ID 3638828.",
              },
              {
                name: "BSc Marine Environmental Science",
                org: "Institut Teknologi Sumatera (ITERA)",
                year: "2020 — 2026",
                body: "GPA 3.30 / 4.00 · Thesis on nitrate–phosphate–zooxanthellae relationships.",
              },
            ].map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                  <span>{c.org}</span>
                  <span>{c.year}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold">
                  {c.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="max-w-6xl mx-auto px-6 py-28">
        <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
          05 — Leadership
        </p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold">
          Leading a conservation-oriented student body
        </h2>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card p-8">
            <p className="text-xs uppercase tracking-widest text-coral">
              President · May — Dec 2023
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold">
              Himpunan Mahasiswa Lingkungan "Acityasagara" — ITERA
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Led strategic direction across academic, social and conservation
              programming. Executed 10+ major events. Represented the
              organization at inter-faculty and inter-university forums.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <p className="text-xs uppercase tracking-widest text-coral">
              Secretary General · Dec 2022 — May 2023
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold">
              Acityasagara — Administrative Reform
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Supervised 6 internal departments. Designed and implemented
              administrative SOPs standardizing documentation and reporting —
              lifting organizational work efficiency by an estimated 85%.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-abyss text-sand">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <p className="uppercase tracking-[0.3em] text-xs text-sand/60">
              06 — Contact
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold text-sand">
              Let's talk about<br />
              <span className="text-gradient-sea italic">the ocean.</span>
            </h2>
            <p className="mt-6 text-sand/70 max-w-md leading-relaxed">
              Open to research collaborations, expeditions, MPA & restoration
              programs and interdisciplinary conservation work.
            </p>
          </div>
          <div className="md:col-span-5">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-coral text-abyss px-6 py-3 font-medium hover:brightness-110 transition"
            >
              Open contact page →
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
