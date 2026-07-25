import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell, PhotoPlaceholder } from "@/components/site-chrome";
import { PROJECTS, type ProjectCategory } from "@/lib/projects-data";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Difar Egi Faidzin" },
      {
        name: "description",
        content:
          "Coral reef restoration, scientific expeditions, monitoring and cross-disciplinary marine research projects across Indonesia.",
      },
      { property: "og:title", content: "Projects — Difar Egi Faidzin" },
      {
        property: "og:description",
        content:
          "Sea Garden restoration, Krakatau expedition, thesis research, ADCP deployment and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsIndex,
});

const CATEGORIES: (ProjectCategory | "All")[] = [
  "All",
  "Restoration",
  "Research",
  "Expedition",
  "Monitoring",
  "Consulting",
  "Interdisciplinary",
];

function ProjectsIndex() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-10">
        <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
          Field Work
        </p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl font-semibold max-w-3xl">
          Projects across the Indonesian archipelago
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Selected restoration, expedition, monitoring and consulting work —
          from Sea Garden in Teluk Kiluan to volcanic reefs of the Krakatau
          Archipelago.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                filter === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-coral/50 hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-coral/60 transition-colors"
            >
              <PhotoPlaceholder label={p.location} aspect="aspect-[16/9]" />
              <div className="p-7 flex flex-col flex-1">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold group-hover:text-coral transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {p.tagline}
                </p>
                <p className="mt-6 text-xs uppercase tracking-widest text-coral">
                  View project →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
