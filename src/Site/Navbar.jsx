import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./Socialicons";
import { BUSINESS, MARBLE_SERVICES, NAV_ANCHORS } from "../data/site";
import { GENERAL_MESSAGE, whatsappUrl } from "../lib/whatsapp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const toggleBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  const closeMenu = () => {
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleAnchorNav = (event, item) => {
    closeMenu();
    if (item.id === "home") {
      if (pathname === "/") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (pathname === "/") {
      const target = document.getElementById(item.id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", item.hash);
      }
      return;
    }

    if (item.id === "matcher") {
      event.preventDefault();
      navigate("/#matcher");
    }
  };

  const isNavActive = (item) => {
    if (item.id === "home") return pathname === "/" && (!hash || hash === "#home");
    if (item.id === "matcher") return pathname === "/" && hash === "#matcher";
    if (item.id === "services") return pathname.startsWith("/services");
    if (item.id === "work") return pathname === "/gallery" || (pathname === "/" && hash === "#work");
    if (item.id === "contact") return pathname === "/contact" || (pathname === "/" && hash === "#contact");
    return false;
  };

  return (
    <header
      data-testid="site-navbar"
      className="sticky top-0 z-50 border-b border-[#D9D3C8]/15 bg-[#242729] text-[#F7F5EF] shadow-[0_8px_24px_rgba(36,39,41,0.16)]"
    >
      <nav
        className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          onClick={(e) => handleAnchorNav(e, NAV_ANCHORS[0])}
          aria-label={`${BUSINESS.name} home`}
          className="shrink-0 rounded-lg focus-visible:outline-[#FAF9F4]"
        >
          <Logo />
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {NAV_ANCHORS.map((item) =>
            item.id === "services" ? (
              <div key={item.id} className="group relative">
                <Link
                  to={pathname === "/" ? "#services" : "/services"}
                  onClick={(e) => handleAnchorNav(e, item)}
                  data-testid="nav-link-services"
                  className={`relative inline-flex items-center gap-1 py-2 text-[13px] font-semibold tracking-wide transition-colors hover:text-[#E9E4D8] ${
                    isNavActive(item) ? "text-[#E9E4D8] underline decoration-[#B3A999] underline-offset-8" : "text-[#FAF9F4]/90"
                  }`}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 mt-2 max-h-[70vh] w-72 translate-y-1 overflow-y-auto rounded-xl border border-[#E9E4D8] bg-[#FAF9F4] py-2 text-[#262D27] opacity-0 shadow-2xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <Link
                    to="/services"
                    className="block border-b border-[#E9E4D8] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#242729] hover:bg-[#E9E4D8]/50"
                  >
                    View All {MARBLE_SERVICES.length} Services →
                  </Link>
                  {MARBLE_SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/${service.id}`}
                      className="block px-4 py-2 text-[13px] font-medium hover:bg-[#E9E4D8]/60 hover:text-[#242729]"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.id}
                to={pathname === "/" ? item.hash : item.path}
                onClick={(e) => handleAnchorNav(e, item)}
                data-testid={`nav-link-${item.id}`}
                className={`relative py-2 text-[13px] font-semibold tracking-wide transition-colors hover:text-[#E9E4D8] ${
                  isNavActive(item) ? "text-[#E9E4D8] underline decoration-[#B3A999] underline-offset-8" : "text-[#FAF9F4]/90"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            data-testid="nav-phone-link"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#E9E4D8]/35 bg-[#FAF9F4]/10 px-4 text-xs font-semibold text-[#FAF9F4] transition-colors hover:bg-[#FAF9F4] hover:text-[#242729]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {BUSINESS.phoneDisplay}
          </a>
          <a
            href={whatsappUrl(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-whatsapp-link"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#9B8265] px-5 text-xs font-semibold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#80694F]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Inquiry
          </a>
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          data-testid="mobile-menu-toggle"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E4D8]/35 text-[#FAF9F4] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#102922]/75 backdrop-blur-sm lg:hidden"
            onClick={closeMenu}
          >
            <motion.div
              id="mobile-drawer"
              data-testid="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25 }}
              className="ml-auto flex h-full w-[min(88vw,390px)] flex-col bg-[#242729] px-6 pb-8 pt-5 text-[#F7F5EF] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#E9E4D8]/20 pb-4">
                <span className="font-serif text-xl tracking-wide text-[#FAF9F4]">Menu</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => {
                    closeMenu();
                    toggleBtnRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  data-testid="mobile-menu-close"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E4D8]/30 text-[#FAF9F4]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto" aria-label="Mobile navigation">
                {NAV_ANCHORS.map((item) => (
                  <Link
                    key={item.id}
                    to={pathname === "/" ? item.hash : item.path}
                    onClick={(e) => handleAnchorNav(e, item)}
                    data-testid={`mobile-nav-link-${item.id}`}
                    className={`flex min-h-[52px] items-center justify-between rounded-xl px-4 font-serif text-2xl transition-colors ${
                      isNavActive(item)
                        ? "bg-[#FAF9F4]/12 text-[#E9E4D8]"
                        : "text-[#FAF9F4]/90 hover:bg-[#FAF9F4]/8"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
                <Link
                  to="/about"
                  onClick={closeMenu}
                  data-testid="mobile-nav-link-about"
                  className={`flex min-h-[52px] items-center justify-between rounded-xl px-4 font-serif text-2xl transition-colors ${
                    pathname === "/about"
                      ? "bg-[#FAF9F4]/12 text-[#E9E4D8]"
                      : "text-[#FAF9F4]/90 hover:bg-[#FAF9F4]/8"
                  }`}
                >
                  About Us
                </Link>
              </nav>

              <div className="mt-4 grid gap-3 border-t border-[#E9E4D8]/20 pt-5">
                <a
                  href={BUSINESS.phoneHref}
                  onClick={closeMenu}
                  data-testid="mobile-menu-phone-link"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#E9E4D8]/40 bg-[#242729] px-5 text-sm font-semibold text-[#FAF9F4]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call: {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl(GENERAL_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  data-testid="mobile-menu-whatsapp-link"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#9B8265] px-5 text-sm font-semibold text-[#FAF9F4]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
