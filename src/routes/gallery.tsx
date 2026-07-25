import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell, PhotoPlaceholder } from "@/components/site-chrome";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Difar Egi Faidzin" },
      {
        name: "description",
        content:
          "Underwater, field, laboratory and expedition imagery from coral reef research and restoration work across Indonesia.",
      },
      { property: "og:title", content: "Gallery — Difar Egi Faidzin" },
      {
        property: "og:description",
        content:
          "Scientific diving, coral reef, research, laboratory, community and expedition photography.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gallery,
});

const CATEGORIES = [
  "All",
  "Scientific Diving",
  "Coral Reef",
  "Research",
  "Laboratory",
  "Community",
  "Expedition",
  "Equipment",
  "Teaching",
] as const;

type Category = (typeof CATEGORIES)[number];

const IMAGES: { category: Exclude<Category, "All">; caption: string }[] = [
  { category: "Scientific Diving", caption: "Pre-dive briefing · Krakatau Archipelago" },
  { category: "Scientific Diving", caption: "LIT deployment · Anak Krakatau" },
  { category: "Scientific Diving", caption: "Buddy check · Pulau Pahawang" },
  { category: "Coral Reef", caption: "Acropora colony · Teluk Kiluan" },
  { category: "Coral Reef", caption: "Benthic transect frame · Cuku Nyinyi" },
  { category: "Coral Reef", caption: "Web Spider fragments · Pulau Kelapa" },
  { category: "Research", caption: "Water sampling · Cuku Nyinyi" },
  { category: "Research", caption: "Zooxanthellae counting session" },
  { category: "Research", caption: "PIT transect run · SPTN III" },
  { category: "Laboratory", caption: "Spectrophotometry — nitrate assay" },
  { category: "Laboratory", caption: "Coralogy practicum · specimen prep" },
  { category: "Community", caption: "Pokdarwis Punggawa workshop" },
  { category: "Community", caption: "Sea Garden co-design session" },
  { category: "Expedition", caption: "I-SEE base camp · Sertung" },
  { category: "Expedition", caption: "Boat transfer · Rakata Besar" },
  { category: "Expedition", caption: "Post-dive gear rinse" },
  { category: "Equipment", caption: "ADCP staging · Kuala Jaya" },
  { category: "Equipment", caption: "SCUBA inspection · practicum prep" },
  { category: "Teaching", caption: "Coralogy mentoring session" },
  { category: "Teaching", caption: "Scientific diving practicum · pool phase" },
];

function Gallery() {
  const [filter, setFilter] = useState<Category>("All");

  const filtered = useMemo(
    () => (filter === "All" ? IMAGES : IMAGES.filter((i) => i.category === filter)),
    [filter]
  );

  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-8">
        <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
          Gallery
        </p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl font-semibold">
          Field documentation
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Reserved slots for underwater, laboratory, community and expedition
          imagery — populated as originals are curated and released.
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

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img, i) => (
            <div key={`${img.caption}-${i}`} className="space-y-2">
              <PhotoPlaceholder label={img.caption} aspect="aspect-square" />
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                {img.category}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
