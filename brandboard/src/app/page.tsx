export default function Home() {
  const palette = [
    {
      name: "Pure White",
      hex: "#FFFFFF",
      tone: "Weightless base for clean negative space.",
    },
    {
      name: "Deep Charcoal",
      hex: "#141415",
      tone: "Anchor shade for typography and structure.",
    },
    {
      name: "Soft Gold",
      hex: "#C9A867",
      tone: "Couture accent evoking gilded atelier finishes.",
    },
    {
      name: "Ink Black",
      hex: "#050505",
      tone: "Precision contrast for monograms and detailing.",
    },
    {
      name: "Warm Gray",
      hex: "#B9B4AC",
      tone: "Soft neutral bridging modernity and heritage.",
    },
    {
      name: "Technical Silver",
      hex: "#D7DDE3",
      tone: "Fashion-tech sheen reminiscent of CAD tooling.",
    },
  ];

  const textures = [
    {
      name: "Matte Atelier Paper",
      description: "Soft tooth surface for pattern drafting and lookbooks.",
      className:
        "bg-gradient-to-br from-white via-zinc-100 to-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]",
    },
    {
      name: "Gold Foil Emboss",
      description: "Lustrous foil catching light on invitation suites.",
      className:
        "bg-[linear-gradient(135deg,#9c7d3b,#d4b56a,#f2e2c4)] text-black",
    },
    {
      name: "Technical Grid",
      description: "Fine lined modular grid for digital pattern precision.",
      className:
        "bg-[linear-gradient(90deg,rgba(8,8,10,0.1)_1px,transparent_1px),linear-gradient(180deg,rgba(8,8,10,0.1)_1px,transparent_1px)] bg-[length:32px_32px]",
    },
    {
      name: "Micro Pattern Lines",
      description: "Microline texture inspired by couture seam guides.",
      className:
        "bg-[repeating-linear-gradient(90deg,rgba(8,8,10,0.16),rgba(8,8,10,0.16)_1px,transparent_1px,transparent_6px)]",
    },
    {
      name: "Couture Stitching",
      description: "Minimal dashed motif referencing hand-finished hems.",
      className:
        "bg-[repeating-linear-gradient(90deg,transparent,transparent_12px,rgba(8,8,10,0.35)_12px,rgba(8,8,10,0.35)_16px)]",
    },
  ];

  const patterns = [
    {
      name: "Patternline Orbit",
      descriptor: "Circular grading arcs with precise anchor points.",
      className:
        "bg-[radial-gradient(circle_at_top,#ffffff_0%,#f3f4f6_35%,#d7dde3_75%),radial-gradient(circle_at_bottom,rgba(12,12,12,0.25)_0,rgba(12,12,12,0.0)_60%)]",
      overlay:
        "bg-[repeating-linear-gradient(0deg,transparent,transparent_18px,rgba(12,12,12,0.08)_18px,rgba(12,12,12,0.08)_20px),repeating-linear-gradient(90deg,transparent,transparent_24px,rgba(12,12,12,0.12)_24px,rgba(12,12,12,0.12)_25px)]",
    },
    {
      name: "Vector Seam Channels",
      descriptor: "Interlocking seamlines with numbered reference markers.",
      className:
        "bg-[linear-gradient(135deg,#f0f0f2,#ffffff)]",
      overlay:
        "bg-[repeating-linear-gradient(135deg,rgba(20,20,21,0.14),rgba(20,20,21,0.14)_2px,transparent_2px,transparent_32px),repeating-linear-gradient(-45deg,rgba(0,0,0,0.08),rgba(0,0,0,0.08)_1px,transparent_1px,transparent_20px)]",
    },
  ];

  const imageryNotes = [
    {
      title: "Black & White Editorial",
      detail: "High-contrast studio portraiture highlighting sculptural garments.",
      className:
        "bg-[linear-gradient(120deg,rgba(5,5,5,0.85),rgba(5,5,5,0.35)),url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=60')]",
    },
    {
      title: "Technical Garment Close-ups",
      detail: "Macro shots of stitching, engineered seams, and precision pleating.",
      className:
        "bg-[linear-gradient(160deg,rgba(10,10,12,0.8),rgba(10,10,12,0.45)),url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=60')]",
    },
    {
      title: "Fashion-Tech Studio",
      detail: "Minimal atelier spaces with CAD workstations and pattern projections.",
      className:
        "bg-[linear-gradient(180deg,rgba(12,12,14,0.78),rgba(12,12,14,0.4)),url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60')]",
    },
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),rgba(215,221,227,0.55))] py-14">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:px-10 lg:px-16">
        <section className="grid gap-6 rounded-3xl border border-white/40 bg-white/85 p-10 shadow-[0_24px_70px_-32px_rgba(5,5,5,0.45)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">
                Brandboard
              </span>
              <h1 className="font-[var(--font-serif)] text-4xl leading-none tracking-[0.22em] text-neutral-900 sm:text-5xl">
                ITAFCOUTURE
              </h1>
              <p className="max-w-xl font-[var(--font-sans)] text-sm leading-relaxed text-neutral-600">
                High-end digital fashion maison specialising in couture-grade sewing patterns,
                precision garment engineering, and limited-edition releases merging Parisian heritage with
                fashion-tech innovation.
              </p>
            </div>
            <div className="flex gap-6 text-xs uppercase tracking-[0.35em] text-neutral-500">
              <span>Timeless Luxury</span>
              <span>Minimal Precision</span>
              <span>Fashion-Tech</span>
            </div>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200/70 bg-white p-8 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.6)]">
              <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                Primary Logo
              </h2>
              <div className="mt-6 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-px flex-1 bg-neutral-300"></div>
                  <span className="text-[10px] uppercase tracking-[0.45em] text-neutral-400">
                    Wordmark
                  </span>
                  <div className="h-px flex-1 bg-neutral-300"></div>
                </div>
                <p className="font-[var(--font-serif)] text-[clamp(2.5rem,7vw,4.25rem)] tracking-[0.35em] text-neutral-900">
                  ITAF
                  <span className="font-[var(--font-sans)] tracking-[0.25em]">COUTURE</span>
                </p>
                <p className="text-xs uppercase tracking-[0.32em] text-neutral-500">
                  Modern Didot × Sleek Sans Hybrid · Ultra-Thin Hairlines + Couture Contrast
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-neutral-200/70 bg-gradient-to-br from-white via-neutral-50 to-neutral-200 p-8 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.6)]">
              <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500">Monogram</h2>
              <div className="mt-8 flex items-center gap-8">
                <div className="relative grid h-40 w-40 place-items-center overflow-hidden rounded-full border border-neutral-300/70 bg-white shadow-[0_18px_38px_-28px_rgba(0,0,0,0.75)]">
                  <span className="font-[var(--font-serif)] text-5xl tracking-[0.5em] text-neutral-900">
                    IC
                  </span>
                  <span className="pointer-events-none absolute inset-4 rounded-full border border-neutral-200 opacity-60"></span>
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.8),rgba(201,168,103,0.15)_70%)]"></span>
                </div>
                <p className="max-w-[12rem] text-xs leading-relaxed text-neutral-600">
                  Geometric precision with balanced stroke modulation, designed for micro-engraving,
                  embossing, and digital avatars.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/35 bg-white/65 p-10 shadow-[0_24px_70px_-40px_rgba(5,5,5,0.6)] backdrop-blur-xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500">Color Palette</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {palette.map((tone) => (
              <div
                key={tone.name}
                className="group flex flex-col gap-4 rounded-2xl border border-neutral-200/60 bg-white/70 p-6 shadow-[0_18px_40px_-30px_rgba(8,8,10,0.6)] transition-transform hover:-translate-y-1"
              >
                <div
                  className="h-28 w-full rounded-xl border border-neutral-100/80"
                  style={{ backgroundColor: tone.hex }}
                ></div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-neutral-500">
                    <span>{tone.name}</span>
                    <span>{tone.hex}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-600">{tone.tone}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/35 bg-white/70 p-10 shadow-[0_24px_70px_-42px_rgba(5,5,5,0.6)] backdrop-blur-xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500">Typography System</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-5 rounded-2xl border border-neutral-200/60 bg-white/80 p-8">
              <span className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
                Serif — High Fashion
              </span>
              <h3 className="font-[var(--font-serif)] text-4xl tracking-[0.25em] text-neutral-900">
                ITAFCOUTURE ÉDITION
              </h3>
              <p className="font-[var(--font-serif)] text-lg leading-relaxed text-neutral-700">
                A couture headline serif inspired by modern Didot with razor-fine hairlines, dramatic
                contrast, and elevated ligatures for runway storytelling.
              </p>
              <div className="rounded-xl border border-neutral-200/70 bg-neutral-50/80 p-5 text-sm text-neutral-600">
                <p className="font-[var(--font-serif)] leading-relaxed">
                  “Avant-garde silhouettes meet archival craftsmanship. Every garment is engineered to
                  perfection with refined proportions and immaculate tailoring.”
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-5 rounded-2xl border border-neutral-200/60 bg-white/80 p-8">
              <span className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
                Sans — Modern Technical
              </span>
              <h3 className="font-[var(--font-sans)] text-3xl tracking-[0.2em] text-neutral-900">
                Precision Pattern Lab
              </h3>
              <p className="font-[var(--font-sans)] text-sm leading-relaxed text-neutral-700">
                Clean, contemporary sans-serif used for data overlays, pattern annotations, and digital
                experience UI with meticulous kerning for readability.
              </p>
              <div className="grid gap-3 text-neutral-600">
                <p className="font-[var(--font-sans)] text-xs uppercase tracking-[0.3em]">
                  Body Copy Sample
                </p>
                <p className="font-[var(--font-sans)] text-base leading-relaxed">
                  Pattern block 07A – Modular bodice with adaptive seam allowance. CAD export ready for 3D
                  draping simulation and bespoke adjustments.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/35 bg-white/75 p-10 shadow-[0_24px_70px_-45px_rgba(5,5,5,0.55)] backdrop-blur-xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Textures & Materials
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {textures.map((texture) => (
              <div
                key={texture.name}
                className={`flex h-48 flex-col justify-between rounded-2xl border border-neutral-200/60 p-6 text-neutral-700 shadow-[0_18px_36px_-32px_rgba(0,0,0,0.6)] ${texture.className}`}
              >
                <div className="backdrop-blur-[2px] text-[10px] uppercase tracking-[0.35em] text-neutral-500">
                  {texture.name}
                </div>
                <p className="max-w-[14rem] text-sm leading-relaxed">
                  {texture.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/35 bg-white/80 p-10 shadow-[0_24px_70px_-45px_rgba(5,5,5,0.55)] backdrop-blur-xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500">Brand Patterns</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {patterns.map((pattern) => (
              <div
                key={pattern.name}
                className="relative overflow-hidden rounded-2xl border border-neutral-200/60 bg-white shadow-[0_20px_40px_-32px_rgba(5,5,5,0.6)]"
              >
                <div className={`h-56 w-full ${pattern.className}`}></div>
                <div className={`absolute inset-0 opacity-60 ${pattern.overlay}`}></div>
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-white/85 p-6">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
                    {pattern.name}
                  </span>
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {pattern.descriptor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/35 bg-white/80 p-10 shadow-[0_24px_70px_-48px_rgba(5,5,5,0.55)] backdrop-blur-xl">
          <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Imagery Direction
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {imageryNotes.map((shot) => (
              <div
                key={shot.title}
                className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl border border-neutral-200/60 shadow-[0_20px_40px_-32px_rgba(5,5,5,0.6)]"
              >
                <div
                  className={`${shot.className} absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105`}
                ></div>
                <div className="relative flex flex-col gap-2 bg-black/55 p-6 text-white">
                  <span className="text-[10px] uppercase tracking-[0.4em]">
                    {shot.title}
                  </span>
                  <p className="text-sm leading-relaxed text-white/80">{shot.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs uppercase tracking-[0.32em] text-neutral-500">
            Styling: monochrome palette · dramatic lighting · precision tailoring focus · seamless fashion-tech integration
          </p>
        </section>
      </div>
    </main>
  );
}
