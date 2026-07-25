import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PhotoPlaceholder } from "@/components/site-chrome";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — Difar Egi Faidzin" },
      {
        name: "description",
        content:
          "Undergraduate thesis on nitrate & phosphate relationships with zooxanthellae density in scleractinian corals at Cuku Nyinyi ecotourism area, Lampung.",
      },
      { property: "og:title", content: "Research — Difar Egi Faidzin" },
      {
        property: "og:description",
        content:
          "Nutrient–symbiont dynamics as a bleaching-risk indicator in Indonesian reef ecosystems.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Research,
});

const TIMELINE = [
  ["2021", "First fieldwork at Teluk Kiluan — coral fragmentation & Web Spider prep."],
  ["2022", "Web Spider installation and periodic monitoring at Pulau Kelapa."],
  ["2023", "Kepulauan Seribu internship; ADCP deployment at Kuala Jaya; laboratory assistant."],
  ["2024", "I-SEE Krakatau expedition; thesis fieldwork begins at Cuku Nyinyi."],
  ["2025", "PLTU Tarahan and DKV Pahawang grants; Sea Garden co-established."],
  ["2026", "Graduation; Reef Resilience Network mentored course."],
] as const;

function Research() {
  return (
    <PageShell>
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-12">
        <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
          Research
        </p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl font-semibold">
          Nutrients & zooxanthellae —<br />a bleaching-risk signal
        </h1>
        <p className="mt-8 max-w-3xl text-lg text-muted-foreground leading-relaxed">
          Undergraduate thesis (2024 – 2025) investigating the relationship
          between dissolved nitrate & phosphate concentrations and{" "}
          <span className="text-foreground">zooxanthellae density</span> in
          scleractinian corals at Kawasan Ekowisata Cuku Nyinyi, Lampung — a
          physiological signal directly relevant to reef-bleaching susceptibility.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-6">
        <PhotoPlaceholder
          label="Cuku Nyinyi — study site overview"
          aspect="aspect-[4/3]"
        />
        <PhotoPlaceholder
          label="Sampling design & transect stations"
          aspect="aspect-[4/3]"
        />
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16 space-y-14">
        <Block
          heading="Research Question"
          body="Does variation in dissolved nutrient concentration (nitrate & phosphate) correspond to measurable variation in zooxanthellae density within hard corals at an ecotourism reef?"
        />
        <Block
          heading="Methods"
          body={
            <ul className="space-y-2 list-disc pl-5 marker:text-coral">
              <li>PIT and UPT benthic surveys across multiple stations at Cuku Nyinyi.</li>
              <li>Coral tissue sampling for zooxanthellae density counting under microscopy.</li>
              <li>Water sampling with spectrophotometric analysis of nitrate and phosphate.</li>
              <li>CPCe classification of benthic categories; XLStat and SPSS for correlation and non-parametric tests.</li>
            </ul>
          }
        />
        <Block
          heading="Sampling & Map"
          body="Stations distributed across the ecotourism reef to capture nutrient gradient plausibly linked to shoreline usage; each station paired with in-situ water samples, coral tissue subsamples, and photo-transect frames."
        />
        <div className="grid md:grid-cols-2 gap-4">
          <PhotoPlaceholder label="Station map — Cuku Nyinyi" aspect="aspect-[4/3]" />
          <PhotoPlaceholder label="Zooxanthellae density plots" aspect="aspect-[4/3]" />
        </div>
        <Block
          heading="Results"
          body="Statistical association between nutrient concentration and zooxanthellae density explored via Pearson and non-parametric tests; benthic cover classified across PIT/UPT stations to characterize baseline reef condition. Full result set reserved for publication and formal thesis release."
        />
        <Block
          heading="Conclusion"
          body="Findings support the use of paired nutrient chemistry and symbiont-density sampling as a practical, low-instrumentation bleaching-risk indicator suitable for ecotourism-managed reefs in Lampung."
        />
      </section>

      <section className="bg-secondary/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
            Field Timeline
          </p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold">
            2021 → 2026
          </h2>

          <ol className="mt-10 relative border-l border-border pl-8 space-y-8">
            {TIMELINE.map(([year, body]) => (
              <li key={year} className="relative">
                <span className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-coral text-abyss text-[10px] font-bold">
                  •
                </span>
                <p className="font-display text-2xl font-semibold">{year}</p>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  {body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </PageShell>
  );
}

function Block({
  heading,
  body,
}: {
  heading: string;
  body: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-2xl md:text-3xl font-semibold">
        {heading}
      </h2>
      <div className="mt-4 text-muted-foreground leading-relaxed">
        {typeof body === "string" ? <p>{body}</p> : body}
      </div>
    </section>
  );
}
