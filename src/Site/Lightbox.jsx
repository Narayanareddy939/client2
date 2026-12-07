import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { WhatsAppIcon } from "./Socialicons";
import { openWhatsApp } from "../lib/whatsapp";

export default function Lightbox({ items, index, setIndex, onClose }) {
  const isOpen = index !== null && Boolean(items[index]);
  const item = isOpen ? items[index] : null;
  const closeBtnRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const itemsLenRef = useRef(items.length);

  onCloseRef.current = onClose;
  itemsLenRef.current = items.length;

  const step = (delta) =>
    setIndex((i) => (i === null ? null : (i + delta + itemsLenRef.current) % itemsLenRef.current));

  const handleClose = () => {
    if (onCloseRef.current) onCloseRef.current();
    else setIndex(null);
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (onCloseRef.current) onCloseRef.current();
        else setIndex(null);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setIndex((i) => (i === null ? null : (i + 1 + itemsLenRef.current) % itemsLenRef.current));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIndex((i) => (i === null ? null : (i - 1 + itemsLenRef.current) % itemsLenRef.current));
      }
    };

    const prevOverflow = document.body.style.overflow;
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, setIndex]);

  if (!item) return null;

  return (
    <div
      data-testid="gallery-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[70] flex flex-col bg-[#102922]/95 text-[#FAF9F4] backdrop-blur-md"
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E9E4D8]">
          {item.category} · {index + 1} / {items.length}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          aria-label="Close lightbox"
          data-testid="lightbox-close-btn"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F4]/30 text-[#FAF9F4] hover:bg-[#FAF9F4]/15"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20">
        <img
          key={item.image}
          src={`/images/${item.image}.webp`}
          alt={item.title}
          className="max-h-[68svh] max-w-full rounded-2xl object-contain"
        />
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous image"
          data-testid="lightbox-prev-btn"
          className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF9F4]/30 text-[#FAF9F4] hover:bg-[#FAF9F4]/15 sm:flex"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next image"
          data-testid="lightbox-next-btn"
          className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF9F4]/30 text-[#FAF9F4] hover:bg-[#FAF9F4]/15 sm:flex"
        >
          <ChevronRight />
        </button>
      </div>

      <div className="flex flex-col items-center gap-4 px-5 pb-8 pt-4 text-center sm:flex-row sm:justify-between sm:px-8">
        <p className="font-serif text-xl sm:text-2xl">{item.title}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous image"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F4]/30 sm:hidden"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => openWhatsApp(`${item.category} polishing (${item.title})`)}
            data-testid="lightbox-whatsapp-btn"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#9B8265] px-5 text-sm font-semibold text-[#FAF9F4] hover:bg-[#80694F]"
          >
            <WhatsAppIcon className="h-4 w-4" /> Enquire about this finish
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next image"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F4]/30 sm:hidden"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
