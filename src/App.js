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

    const service = MARBLE_SERVICES.find((item) => pathname === `/services/${item.id}`);
    const metaByPath = {
      "/": {
        title: `${BUSINESS.name} | Marble & Stone Polishing in Hyderabad`,
        desc: `${BUSINESS.name} provides marble, granite, Kota stone, and mosaic polishing and restoration in Hyderabad, Telangana. Call ${BUSINESS.phoneDisplay}.`,
      },
      "/services": {
        title: `All ${MARBLE_SERVICES.length} Stone Polishing Services | ${BUSINESS.name}`,
        desc: `Explore all ${MARBLE_SERVICES.length} marble, granite, Kota stone, mosaic polishing, grinding, and floor cleaning services in Hyderabad.`,
      },
      "/about": {
        title: `About Us | ${BUSINESS.name}`,
        desc: `Learn about ${BUSINESS.name} in Yousufguda, Hyderabad — stone-appropriate polishing, grinding, and restoration.`,
      },
      "/gallery": {
        title: `Our Work & Stone Finishes | ${BUSINESS.name}`,
        desc: `Browse illustrative marble, granite, Kota stone, and mosaic surface finishes from ${BUSINESS.name} in Hyderabad.`,
      },
      "/contact": {
        title: `Contact & Free Estimate | ${BUSINESS.name}`,
        desc: `Request a marble or stone polishing inspection and estimate in Hyderabad. Call ${BUSINESS.phoneDisplay} or enquire via WhatsApp.`,
      },
      "/privacy-policy": {
        title: `Privacy Policy | ${BUSINESS.name}`,
        desc: `Privacy policy for ${BUSINESS.name} explaining how WhatsApp enquiry composition works without server-side storage.`,
      },
      "/terms": {
        title: `Terms & Conditions | ${BUSINESS.name}`,
        desc: `Website and service information terms for ${BUSINESS.name}, Hyderabad.`,
      },
    };

    const activeMeta = service
      ? {
          title: `${service.title} in Hyderabad | ${BUSINESS.name}`,
          desc: `${service.desc} Contact ${BUSINESS.name} at ${BUSINESS.phoneDisplay} for a floor inspection in Hyderabad.`,
        }
      : metaByPath[pathname] || {
          title: `Page Not Found | ${BUSINESS.name}`,
          desc: `Marble and stone polishing services in Hyderabad, Telangana by ${BUSINESS.name}.`,
        };

    document.title = activeMeta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute("content", activeMeta.desc);

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
      canonicalTag.setAttribute("href", `${SITE_URL}${normalizedPath}`);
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
