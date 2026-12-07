import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Expand } from "lucide-react";
import { Link } from "react-router-dom";
import Lightbox from "./Lightbox";
import { GALLERY, GALLERY_CATEGORIES } from "../data/site";
import { GENERAL_MESSAGE, whatsappUrl } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Socialicons";

const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function Gallery({ preview = false, showHeading = true }) {
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const openerRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  const filtered = category === "All" ? GALLERY : GALLERY.filter((item) => item.category === category);
  const items = preview
    ? filtered.slice(0, isMobile ? (mobileExpanded ? filtered.length : 3) : 6)
    : filtered;

  const openLightbox = (itemIndex, event) => {
    openerRef.current = event.currentTarget;
    setIndex(itemIndex);
  };

  const closeLightbox = () => {
    setIndex(null);
    openerRef.current?.focus();
  };

  const moveStrip = (direction) => {
    stripRef.current?.scrollBy({ left: direction * stripRef.current.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section
      id="work"
      data-testid="gallery-section"
      className="bg-[#E9E4D8]/65 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          {showHeading && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265] sm:text-xs">
                Illustrative Stone Finishes
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#262D27] sm:text-4xl lg:text-5xl">
                Our Work &amp; Surface Finishes
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#262D27]/80 sm:text-sm">
                Illustrative concept images showing marble, granite, Kota, and mosaic finishes. Verified project photos are available upon enquiry.
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Gallery category filters">
            {GALLERY_CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  data-testid={`gallery-filter-${slug(item)}`}
                  className={`min-h-11 rounded-full border px-4 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#242729] bg-[#242729] text-[#FAF9F4]"
                      : "border-[#B3A999]/60 bg-[#FAF9F4] text-[#262D27] hover:border-[#242729]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {preview ? (
          <>
            <div className="mb-4 flex items-center justify-between gap-2 sm:hidden">
              <span className="text-xs font-medium text-[#262D27]/75">Swipe or tap any image to enlarge</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => moveStrip(-1)}
                  aria-label="Scroll gallery left"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#242729]/25 bg-white text-[#242729]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveStrip(1)}
                  aria-label="Scroll gallery right"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#242729]/25 bg-white text-[#242729]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={stripRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3"
            >
              {items.map((item, itemIndex) => (
                <button
                  key={`${item.image}-${item.category}`}
                  type="button"
                  onClick={(e) => openLightbox(itemIndex, e)}
                  data-testid={`gallery-item-${item.image}`}
                  className="group relative aspect-[4/3] w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#E9E4D8] bg-white text-left shadow-sm sm:w-auto"
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <img
                    src={`/images/${item.image}.webp`}
                    srcSet={`/images/${item.image}-sm.webp 720w, /images/${item.image}.webp 1600w`}
                    sizes="(max-width: 639px) 82vw, (max-width: 1023px) 50vw, 33vw"
                    width={800}
                    height={600}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#242729]/80 via-transparent to-transparent" />
                  <span className="pointer-events-none absolute bottom-3.5 left-4 right-4 text-[#FAF9F4]">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#E9E4D8]">
                      {item.category}
                    </span>
                    <span className="mt-0.5 block font-serif text-lg">{item.title}</span>
                  </span>
                  <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#242729]/75 text-[#FAF9F4] opacity-90 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
            {isMobile && filtered.length > 3 && (
              <button
                type="button"
                onClick={() => setMobileExpanded((value) => !value)}
                aria-expanded={mobileExpanded}
                className="mobile-expand-toggle mx-auto mt-4 flex min-h-11 items-center gap-2 rounded-full border border-[#242729]/25 bg-white px-5 text-xs font-bold text-[#242729] shadow-sm"
              >
                {mobileExpanded ? "Show less" : `Show ${filtered.length - 3} more`}
                {mobileExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            )}
          </>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item, itemIndex) => (
              <figure key={`${item.image}-${item.category}`} className="m-0">
                <button
                  type="button"
                  onClick={(e) => openLightbox(itemIndex, e)}
                  data-testid={`gallery-item-${item.image}`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E9E4D8] bg-white text-left shadow-sm"
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <img
                    src={`/images/${item.image}.webp`}
                    srcSet={`/images/${item.image}-sm.webp 720w, /images/${item.image}.webp 1600w`}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    width={800}
                    height={600}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#242729]/80 via-transparent to-transparent" />
                  <span className="pointer-events-none absolute bottom-3.5 left-4 right-4 text-[#FAF9F4]">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#E9E4D8]">
                      {item.category}
                    </span>
                    <span className="mt-0.5 block font-serif text-lg">{item.title}</span>
                  </span>
                  <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#242729]/75 text-[#FAF9F4]">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </figure>
            ))}
          </div>
        )}

        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#B3A999]/45 bg-[#242729] p-5 text-[#FAF9F4] sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-xl">Have a floor like this?</p>
            <p className="mt-1 text-xs text-[#E9E4D8] sm:text-sm">
              Send a photo of your stone floor on WhatsApp for a quick initial discussion.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={whatsappUrl(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#9B8265] px-5 text-xs font-semibold text-[#FAF9F4] hover:bg-[#80694F]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Send Floor Photo on WhatsApp
            </a>
            {preview && (
              <Link
                to="/gallery"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#E9E4D8]/40 px-5 text-xs font-semibold text-[#FAF9F4] hover:bg-[#FAF9F4] hover:text-[#242729]"
              >
                View Full Gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>

      <Lightbox items={items} index={index} setIndex={setIndex} onClose={closeLightbox} />
    </section>
  );
}
