import { useState } from "react";
import { ArrowRight, MapPin, ShieldCheck, Sparkles, Layers } from "lucide-react";
import { BUSINESS, FINISH_OPTIONS } from "../data/site";

const QUICK_TILES = [
  { label: "Marble Polishing", category: "Marble Polishing", icon: Sparkles },
  { label: "Stone Restoration", category: "Grinding & Restoration", icon: Layers },
  { label: "Deep Cleaning", category: "Cleaning & Care", icon: ShieldCheck },
];

export default function Hero({ onQuickCategory }) {
  const [selectedFinishId, setSelectedFinishId] = useState(FINISH_OPTIONS[0].id);
  const activeFinish = FINISH_OPTIONS.find((item) => item.id === selectedFinishId) || FINISH_OPTIONS[0];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--hero-x", `${x * 10}px`);
    event.currentTarget.style.setProperty("--hero-y", `${y * 8}px`);
  };

  const resetPointer = (event) => {
    event.currentTarget.style.setProperty("--hero-x", "0px");
    event.currentTarget.style.setProperty("--hero-y", "0px");
  };

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="hero-stage relative isolate overflow-hidden bg-[#232629]"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
    >
      <img
        key={activeFinish.image}
        src={`/images/${activeFinish.image}.webp`}
        srcSet={`/images/${activeFinish.image}-sm.webp 720w, /images/${activeFinish.image}.webp 1600w`}
        sizes="100vw"
        width={1600}
        height={1200}
        alt={activeFinish.alt}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        data-testid="hero-preview-image"
        className="hero-photo-zoom hero-parallax absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,28,29,0.88)_0%,rgba(26,28,29,0.60)_48%,rgba(26,28,29,0.10)_78%,rgba(26,28,29,0.30)_100%)]" />
      <div className="hero-noise absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-72px)] max-w-[1440px] flex-col justify-center px-5 py-12 sm:px-8 lg:px-12 xl:px-16">
        <div className="hero-copy max-w-[760px]">
          <p className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F7F3E8] sm:text-xs">
            <span className="h-px w-8 bg-[#D4C2A8]" aria-hidden="true" />
            {BUSINESS.category} · Hyderabad
          </p>

          <h1 data-testid="hero-headline" className="mt-5 font-serif text-[clamp(3rem,7vw,7.25rem)] leading-[0.82] text-[#FAF9F4]">
            Bring Back the
            <span className="shine-sweep hero-outline block">Natural Shine</span>
          </h1>

          <p className="mt-6 max-w-[610px] text-sm leading-7 text-[#FAF9F4]/90 sm:text-lg sm:leading-8">
            Precision polishing and restoration for marble, granite, Kota stone, and mosaic floors across Hyderabad.
          </p>

          <div className="mt-5 flex flex-wrap gap-2" aria-label="Customer benefits">
            <span className="hero-trust-chip inline-flex min-h-8 items-center gap-2 rounded-full border border-[#F7F5EF]/25 bg-[#242729]/45 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F7F5EF] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8BBA8] shadow-[0_0_12px_rgba(200,187,168,0.9)]" />
              Free estimate
            </span>
            <span className="hero-trust-chip hero-trust-chip-delay inline-flex min-h-8 items-center gap-2 rounded-full border border-[#F7F5EF]/25 bg-[#242729]/45 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F7F5EF] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8BBA8] shadow-[0_0_12px_rgba(200,187,168,0.9)]" />
              Hyderabad service
            </span>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#matcher"
              onClick={(e) => { e.preventDefault(); scrollToSection("matcher"); }}
              data-testid="hero-matcher-cta"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F7F5EF] px-7 text-sm font-bold text-[#242729] shadow-[0_12px_30px_rgba(0,0,0,0.18)] hover:bg-[#C8BBA8]"
            >
              Find Your Treatment <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollToSection("contact"); }}
              data-testid="hero-estimate-cta"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#F7F5EF]/70 bg-[#242729]/20 px-7 text-sm font-bold text-[#F7F5EF] backdrop-blur-md hover:border-[#F7F5EF] hover:bg-[#F7F5EF] hover:text-[#242729]"
            >
              Request a Free Estimate
            </a>
          </div>

          <div className="mt-7 grid max-w-[620px] grid-cols-3 gap-2" aria-label="Quick service shortcuts">
            {QUICK_TILES.map(({ label, category, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => { if (onQuickCategory) onQuickCategory(category); scrollToSection("services"); }}
                className="hero-glass flex min-h-[64px] items-center justify-center gap-2 rounded-lg border border-[#F7F5EF]/25 bg-[#242729]/55 px-2.5 py-3 text-center text-[11px] font-bold text-[#F7F5EF] backdrop-blur-md sm:min-h-[72px] sm:text-xs"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#D4C2A8]" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="hero-control-bar mt-8 flex items-end justify-between gap-4 border-t border-[#FAF9F4]/25 pt-4 text-[#FAF9F4]">
          <span data-testid="hero-finish-label" className="sr-only">{activeFinish.label}</span>
          <span data-testid="hero-finish-desc" className="sr-only">{activeFinish.description}</span>
          <p className="hidden items-center gap-2 text-xs font-medium text-[#FAF9F4]/80 sm:flex">
            <MapPin className="h-4 w-4 shrink-0 text-[#D4C2A8]" aria-hidden="true" />
            Yousufguda · Serving Hyderabad
          </p>
          <div role="tablist" aria-label="Marble finish preview options" className="grid w-full grid-cols-3 gap-2 sm:w-[390px]">
            {FINISH_OPTIONS.map((option) => {
              const selected = option.id === activeFinish.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  data-testid={`finish-option-${option.id}`}
                  onClick={() => setSelectedFinishId(option.id)}
                  className={`min-h-11 rounded-full border px-3 py-2 text-[11px] font-bold backdrop-blur-md sm:text-xs ${
                    selected ? "border-[#F7F5EF] bg-[#F7F5EF] text-[#242729]" : "border-[#F7F5EF]/35 bg-[#242729]/55 text-[#F7F5EF] hover:border-[#F7F5EF]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}
