import { useState } from "react";
import Hero from "./Hero";
import StoneMatcher from "./StoneMatcher";
import ServiceExplorer from "./ServiceExplorer";
import BeforeAfter from "./Before-after";
import Gallery from "./Gallery";
import ProcessSection from "./ProcessSection";
import WhyUs from "./WhyUs";
import LocationSection from "./LocationSection";
import Contact from "./Contact";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [preselectedService, setPreselectedService] = useState("");
  const [prefillNote, setPrefillNote] = useState("");

  const handleServiceEnquire = (serviceTitle, note = "") => {
    setPreselectedService(serviceTitle);
    if (note) setPrefillNote(note);
  };

  return (
    <>
      <Hero onQuickCategory={setActiveCategory} />
      <StoneMatcher onPrefillEnquiry={handleServiceEnquire} />
      <ServiceExplorer
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onEnquire={(title) => handleServiceEnquire(title)}
      />
      <BeforeAfter />
      <Gallery preview />
      <ProcessSection />
      <WhyUs />
      <LocationSection />
      <Contact preselectedService={preselectedService} prefillNote={prefillNote} />
    </>
  );
}
