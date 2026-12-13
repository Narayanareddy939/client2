import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import { MARBLE_SERVICES, SERVICE_CATEGORIES } from "../data/site";
import ServiceCards from "./ServiceCards";

const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function ServiceExplorer({
  activeCategory: controlledCategory,
  onCategoryChange,
  onEnquire,
  showHeading = true,
}) {
  const [internalCategory, setInternalCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  const category = controlledCategory ?? internalCategory;
  const setCategory = (next) => {
    setInternalCategory(next);
    if (onCategoryChange) onCategoryChange(next);
  };

  const categoryCounts = useMemo(() => {
    const counts = { All: MARBLE_SERVICES.length };
    for (const cat of SERVICE_CATEGORIES) {
      if (cat !== "All") {
        counts[cat] = MARBLE_SERVICES.filter((s) => s.category === cat).length;
      }
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MARBLE_SERVICES.filter((service) => {
      const matchesCat = category === "All" || service.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.desc.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <section
      id="services"
      data-testid="services-section"
      className="bg-[#FAF9F4] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        {showHeading && (
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265] sm:text-xs">
              Complete {MARBLE_SERVICES.length}-Service Catalogue
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#262D27] sm:text-4xl lg:text-5xl">
              Stone Polishing &amp; Restoration Services
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#262D27]/80 sm:text-base">
              Explore all {MARBLE_SERVICES.length} marble, granite, Kota stone, mosaic, and deep floor cleaning services in Hyderabad.
            </p>
          </div>
        )}

        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Service categories"
            className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`service-filter-${slug(cat)}`}
                  onClick={() => setCategory(cat)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "border-[#242729] bg-[#242729] text-[#FAF9F4]"
                      : "border-[#B3A999]/50 bg-white text-[#262D27] hover:border-[#242729]"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${active ? "bg-[#FAF9F4]/20 text-[#FAF9F4]" : "bg-[#E9E4D8] text-[#262D27]"}`}>
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#262D27]/55" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services..."
              aria-label="Search stone polishing services"
              data-testid="service-search-input"
              className="min-h-11 w-full rounded-full border border-[#B3A999]/50 bg-white pl-10 pr-10 text-sm text-[#262D27] placeholder:text-[#262D27]/55 focus:border-[#242729] focus:outline-none focus:ring-2 focus:ring-[#242729]/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear service search"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#262D27]/60 hover:bg-[#E9E4D8]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#262D27]/70" data-testid="service-count-label">
          Showing {filtered.length} of {MARBLE_SERVICES.length} services
        </p>

        {filtered.length > 0 ? (
          <>
            <ServiceCards
              services={isMobile && !mobileExpanded ? filtered.slice(0, 4) : filtered}
              onEnquire={onEnquire}
            />
            {isMobile && filtered.length > 4 && (
              <button
                type="button"
                onClick={() => setMobileExpanded((value) => !value)}
                aria-expanded={mobileExpanded}
                className="mobile-expand-toggle mx-auto mt-5 flex min-h-11 items-center gap-2 rounded-full border border-[#242729]/25 bg-white px-5 text-xs font-bold text-[#242729] shadow-sm"
              >
                {mobileExpanded ? "Show less" : `Show ${filtered.length - 4} more`}
                {mobileExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-[#E9E4D8] bg-white p-8 text-center">
            <p className="font-serif text-xl text-[#262D27]">No matching services found.</p>
            <p className="mt-2 text-sm text-[#262D27]/75">Try another search term or view all {MARBLE_SERVICES.length} services.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#242729] px-5 text-xs font-semibold text-[#FAF9F4]"
            >
              Show All Services
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
