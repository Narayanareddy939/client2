import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "./Ui/sonner";
import "./App.css";
import Footer from "./Site/Footer";
import HomePage from "./Site/HomePage";
import MobileStickyBar from "./Site/MobileStickyBar";
import Navbar from "./Site/Navbar";
import ServiceDetailPage from "./Site/ServiceDetailPage";
import {
  AboutPage,
  ContactPage,
  GalleryPage,
  NotFoundPage,
  PrivacyPolicyPage,
  ServicesPage,
  TermsPage,
} from "./Site/Pages";
import { BUSINESS, MARBLE_SERVICES, SITE_URL } from "./data/site";

function SiteLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const service = MARBLE_SERVICES.find((item) => normalizedPath === `/services/${item.id}`);
    const metaByPath = {
      "/": {
        title: `${BUSINESS.name} | Marble, Granite & Floor Polishing in Hyderabad`,
        desc: `${BUSINESS.name} provides marble polishing, granite polishing, stone restoration, and floor polishing services in Hyderabad, Telangana. Call ${BUSINESS.phoneDisplay}.`,
      },
      "/services": {
        title: `All ${MARBLE_SERVICES.length} Marble & Stone Polishing Services in Hyderabad | ${BUSINESS.name}`,
        desc: `Explore all ${MARBLE_SERVICES.length} marble polishing, granite polishing, stone restoration, Kota stone, and floor polishing services in Hyderabad by ${BUSINESS.name}.`,
      },
      "/about": {
        title: `About ${BUSINESS.name} | Stone Restoration in Hyderabad`,
        desc: `Learn about ${BUSINESS.name} in Yousufguda, Hyderabad — inspection-first marble, granite, Kota stone, and mosaic polishing and restoration.`,
      },
      "/gallery": {
        title: `Our Work & Stone Finishes | ${BUSINESS.name}`,
        desc: `View marble polishing, granite polishing, stone restoration, and mirror-finish floor concepts from ${BUSINESS.name} in Hyderabad.`,
      },
      "/contact": {
        title: `Contact & Free Floor Inspection | ${BUSINESS.name}`,
        desc: `Book a marble, granite, or floor polishing inspection and estimate in Hyderabad with ${BUSINESS.name}. Call ${BUSINESS.phoneDisplay} or message on WhatsApp.`,
      },
      "/privacy-policy": {
        title: `Privacy Policy | ${BUSINESS.name}`,
        desc: `Privacy policy for ${BUSINESS.name} explaining how WhatsApp enquiry links work in your browser with no server-side storage.`,
      },
      "/terms": {
        title: `Terms & Conditions | ${BUSINESS.name}`,
        desc: `Website usage and floor inspection estimate terms for ${BUSINESS.name} in Hyderabad, Telangana.`,
      },
    };

    const isKnownRoute = Boolean(service || metaByPath[normalizedPath]);
    const activeMeta = service
      ? {
          title: `${service.title} in Hyderabad | ${BUSINESS.name}`,
          desc: `${service.desc} Book ${service.title.toLowerCase()} in Hyderabad with ${BUSINESS.name} at ${BUSINESS.phoneDisplay}.`,
        }
      : metaByPath[normalizedPath] || {
          title: `Page Not Found | ${BUSINESS.name}`,
          desc: `Marble polishing, granite polishing, stone restoration, and floor polishing services in Hyderabad by ${BUSINESS.name}.`,
        };

    const canonicalUrl = isKnownRoute ? `${SITE_URL}${normalizedPath}` : `${SITE_URL}/`;
    const setMetaContent = (selector, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute("content", value);
    };

    document.title = activeMeta.title;
    setMetaContent('meta[name="description"]', activeMeta.desc);
    setMetaContent('meta[name="robots"]', isKnownRoute ? "index, follow" : "noindex, nofollow");
    setMetaContent('meta[property="og:title"]', activeMeta.title);
    setMetaContent('meta[property="og:description"]', activeMeta.desc);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent('meta[name="twitter:title"]', activeMeta.title);
    setMetaContent('meta[name="twitter:description"]', activeMeta.desc);

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute("href", canonicalUrl);
    }
  }, [pathname, hash]);

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#FAF9F4] text-[#262D27]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#242729] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF9F4]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileStickyBar />
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SiteLayout />
      </BrowserRouter>
    </MotionConfig>
  );
}
