export const LogoMark = ({ className = "h-10 w-10" }) => (
  <span
    className={`relative inline-flex items-center justify-center rounded-lg border border-[#E9E4D8]/35 bg-[#242729] text-[#E9E4D8] ${className}`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M5 25h22M7 22h18M9 11v11M14 11v11M18 11v11M23 11v11M6 11h20L16 5 6 11Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export const Logo = ({ compact = false, className = "" }) => (
  <span className={`inline-flex items-center gap-2.5 text-[#FAF9F4] ${className}`}>
    <LogoMark className="h-9 w-9 shrink-0" />
    <span className="flex flex-col leading-none">
      <span className="font-serif text-[1.05rem] tracking-[0.03em] sm:text-[1.2rem]">
        Royal Stone
      </span>
      {!compact && (
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#E9E4D8]/85">
          Polishing Services
        </span>
      )}
    </span>
  </span>
);
