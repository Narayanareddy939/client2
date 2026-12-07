import { useState } from "react";
import { ArrowRight, Check, Info } from "lucide-react";
import { Link } from "react-router-dom";
import {
  FLOOR_CONDITIONS,
  MATCHER_RECOMMENDATIONS,
  STONE_TYPES,
} from "../data/site";
import { buildMatcherMessage, whatsappUrl } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Socialicons";

const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function StoneMatcher({ onPrefillEnquiry }) {
  const [stone, setStone] = useState(STONE_TYPES[0]);
  const [condition, setCondition] = useState(FLOOR_CONDITIONS[0]);

  const result = MATCHER_RECOMMENDATIONS[stone][condition];
  const waHref = whatsappUrl(
    buildMatcherMessage({
      stone,
      condition,
      treatment: result.treatment,
    }),
  );

  const handlePrefill = () => {
    if (onPrefillEnquiry) {
      onPrefillEnquiry(
        result.serviceTitle,
        `Stone type: ${stone}. Floor condition: ${condition}. Suggested treatment: ${result.treatment}.`,
      );
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="matcher"
      data-testid="stone-matcher-section"
      className="border-y border-[#E9E4D8] bg-[#E9E4D8]/55 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265] sm:text-xs">
              <span className="h-px w-8 bg-[#9B8265]" aria-hidden="true" />
              Find Your Treatment · Step-by-Step Guide
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#262D27] sm:text-4xl lg:text-5xl">
              Stone &amp; Floor Condition Matcher
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-[#262D27]/80">
            Select your stone surface and visible floor condition to preview a general treatment guide before requesting an inspection.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-6 rounded-2xl border border-[#B3A999]/35 bg-[#FAF9F4] p-5 shadow-sm sm:p-7 lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B8265]">
                Step 1 of 3 · Select stone type
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="group" aria-label="Stone type">
                {STONE_TYPES.map((item) => {
                  const active = stone === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      data-testid={`matcher-stone-${slug(item)}`}
                      onClick={() => setStone(item)}
                      className={`flex min-h-12 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "border-[#242729] bg-[#242729] text-[#FAF9F4]"
                          : "border-[#E9E4D8] bg-white text-[#262D27] hover:border-[#242729]/50"
                      }`}
                    >
                      <span>{item}</span>
                      {active && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B8265]">
                Step 2 of 3 · What is the floor like?
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3" role="group" aria-label="Floor condition">
                {FLOOR_CONDITIONS.map((item) => {
                  const active = condition === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      data-testid={`matcher-condition-${slug(item)}`}
                      onClick={() => setCondition(item)}
                      className={`flex min-h-12 items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "border-[#242729] bg-[#242729] text-[#FAF9F4]"
                          : "border-[#E9E4D8] bg-white text-[#262D27] hover:border-[#242729]/50"
                      }`}
                    >
                      <span>{item}</span>
                      {active && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            data-testid="matcher-result"
            aria-live="polite"
            className="flex flex-col justify-between rounded-2xl border border-[#242729]/20 bg-[#242729] p-6 text-[#FAF9F4] shadow-lg sm:p-7 lg:col-span-5"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E9E4D8]">
                Step 3 of 3 · Suggested treatment
              </p>
              <p className="mt-2 text-xs text-[#E9E4D8]/85">
                {stone} · {condition}
              </p>
              <h3 data-testid="matcher-treatment-title" className="mt-2 font-serif text-2xl text-[#FAF9F4] sm:text-3xl">
                {result.treatment}
              </h3>
              <p data-testid="matcher-treatment-summary" className="mt-3 text-sm leading-relaxed text-[#FAF9F4]/90">
                {result.summary}
              </p>
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#FAF9F4]/15 bg-[#FAF9F4]/8 p-3 text-xs leading-relaxed text-[#E9E4D8]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B3A999]" aria-hidden="true" />
                <span>
                  Guide only: this matcher cannot diagnose exact stone composition or guarantee results. A physical floor
                  inspection is performed before confirming treatment and estimate.
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="matcher-whatsapp-btn"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#9B8265] px-6 text-sm font-semibold text-[#FAF9F4] hover:bg-[#80694F]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handlePrefill}
                  data-testid="matcher-prefill-btn"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#E9E4D8]/40 px-4 text-xs font-semibold text-[#FAF9F4] hover:bg-[#FAF9F4] hover:text-[#242729]"
                >
                  Pre-fill Estimate Form
                </button>
                <Link
                  to={`/services/${result.serviceId}`}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#E9E4D8]/25 px-4 text-xs font-semibold text-[#E9E4D8] hover:border-[#FAF9F4] hover:text-[#FAF9F4]"
                >
                  View Service Details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
