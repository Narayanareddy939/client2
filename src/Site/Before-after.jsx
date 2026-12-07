import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { BEFORE_AFTER_COMPARISONS } from "../data/site";

const getSrcSet = (src) => {
  if (!src.endsWith(".webp") || src === "/images/before.webp" || src === "/images/after.webp") return undefined;
  return `${src.slice(0, -5)}-sm.webp 720w, ${src} 1600w`;
};

function BeforeAfterCard({ comparison }) {
  const sliderRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = (clientX) => {
    if (!sliderRef.current) return;
    const { left, width } = sliderRef.current.getBoundingClientRect();
    if (!width) return;
    setPosition(Math.min(100, Math.max(0, ((clientX - left) / width) * 100)));
  };

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    setDragging(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updatePosition(event.clientX);
  };

  const onPointerMove = (event) => {
    if (dragging) updatePosition(event.clientX);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((value) => Math.max(0, value - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((value) => Math.min(100, value + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  };

  return (
    <figure
      data-testid={`before-after-card-${comparison.id}`}
      className="overflow-hidden rounded-2xl border border-[#FAF9F4]/15 bg-[#123027] shadow-[0_20px_50px_-32px_rgba(0,0,0,0.65)]"
    >
      <div
        ref={sliderRef}
        data-testid={`before-after-slider-${comparison.id}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative aspect-[4/3] cursor-ew-resize select-none overflow-hidden"
        style={{ touchAction: "pan-y" }}
      >
        <img
          src={comparison.after}
          srcSet={getSrcSet(comparison.after)}
          sizes="(max-width: 1023px) 100vw, 33vw"
          width={800}
          height={600}
          alt={comparison.afterAlt}
          className="absolute inset-0 h-full w-full object-cover"
          draggable="false"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img
            src={comparison.before}
            srcSet={getSrcSet(comparison.before)}
            sizes="(max-width: 1023px) 100vw, 33vw"
            width={800}
            height={600}
            alt={comparison.beforeAlt}
            className="absolute inset-0 h-full w-full object-cover brightness-[0.82] contrast-[0.9] saturate-[0.75]"
            draggable="false"
            loading="lazy"
            decoding="async"
          />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#242729]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FAF9F4]">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#9B8265] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FAF9F4]">
          After
        </span>

        <div
          className="absolute inset-y-0 w-0.5 bg-[#FAF9F4] shadow-[0_0_12px_rgba(0,0,0,0.5)]"
          style={{ left: `${position}%` }}
        >
          <button
            type="button"
            role="slider"
            aria-label={`Compare ${comparison.title} before and after`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            aria-valuetext={`${Math.round(position)}% before image visible`}
            onKeyDown={onKeyDown}
            data-testid={`before-after-handle-${comparison.id}`}
            className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF9F4] bg-[#9B8265] text-[#FAF9F4] shadow-lg transition-transform hover:scale-105"
          >
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <figcaption className="px-4 py-3 text-center text-xs font-medium tracking-wide text-[#E9E4D8]">
        {comparison.title}
      </figcaption>
    </figure>
  );
}

export default function BeforeAfter() {
  const [mobileIndex, setMobileIndex] = useState(0);

  return (
    <section
      id="before-after"
      data-testid="before-after-section"
      className="bg-[#242729] px-4 py-14 text-[#FAF9F4] sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B3A999] sm:text-xs">
              <span className="h-px w-8 bg-[#B3A999]" aria-hidden="true" />
              Finish Comparison
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#FAF9F4] sm:text-4xl lg:text-5xl">
              Before &amp; After Polish Comparison
            </h2>
          </div>
          <div className="max-w-md text-xs leading-relaxed text-[#E9E4D8]/90 sm:text-sm">
            <p>Drag the divider or use Left/Right arrow keys to compare surface sheen.</p>
            <p className="mt-1 font-semibold text-[#E9E4D8]">
              Illustrative comparison — not a verified client result.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {BEFORE_AFTER_COMPARISONS.map((comparison, idx) => (
            <div key={comparison.id} className={idx === mobileIndex ? "block" : "hidden lg:block"}>
              <BeforeAfterCard comparison={comparison} />
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2.5 lg:hidden" aria-label="Choose comparison example">
          {BEFORE_AFTER_COMPARISONS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMobileIndex(idx)}
              aria-label={`View comparison ${idx + 1}: ${item.title}`}
              aria-current={mobileIndex === idx ? "true" : "false"}
              className={`h-3 rounded-full transition-all ${
                mobileIndex === idx ? "w-7 bg-[#E9E4D8]" : "w-3 bg-[#E9E4D8]/35"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
