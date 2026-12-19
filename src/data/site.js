export const SITE_URL = (process.env.REACT_APP_SITE_URL || "https://royal.marblepolishingservices.online").replace(/\/$/, "");

export const BUSINESS = {
  name: "Royal Stone Polishing Services",
  shortName: "Royal Stone",
  category: "Marble and stone polishing services",
  tagline: "Bring Back the Natural Shine",
  phoneDisplay: "7730851757",
  phoneTel: "7730851757",
  phoneHref: "tel:7730851757",
  whatsapp: "917730851757",
  whatsappDisplay: "+91 7730851757",
  whatsappUrl: "https://wa.me/917730851757",
  email: "royalstonepolishingservices@gmail.com",
  addressLines: [
    "H.No. 8-3-229/D/39/1,",
    "Venkatgiri, Yousufguda,",
    "Hyderabad, Telangana 500045",
  ],
  fullAddress: "H.No. 8-3-229/D/39/1, Venkatgiri, Yousufguda, Hyderabad, Telangana 500045",
  serviceArea: "Hyderabad, Telangana, India",

  instagram: "https://www.instagram.com/royalstonepolishingservices?gwpx=NmpwNHp2bTgyZm02",
  instagramHandle: "@royalstonepolishingservices",
  googleReviewUrl: "https://g.page/r/CZlhiiCQu61tEBM/review",
};

const ADDRESS_QUERY = `Royal Stone Polishing Services, ${BUSINESS.fullAddress}`;

export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_QUERY)}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&output=embed`;

export const NAV = [
  { id: "home", label: "Home", path: "/", hash: "#home" },
  { id: "matcher", label: "Stone Matcher", path: "/#matcher", hash: "#matcher" },
  { id: "services", label: "All Services", path: "/services", hash: "#services" },
  { id: "work", label: "Our Work", path: "/gallery", hash: "#work" },
  { id: "contact", label: "Contact", path: "/contact", hash: "#contact" },
];

export const NAV_ANCHORS = [
  { id: "home", label: "Home", hash: "#home", path: "/" },
  { id: "matcher", label: "Stone Matcher", hash: "#matcher", path: "/#matcher" },
  { id: "services", label: "All Services", hash: "#services", path: "/services" },
  { id: "work", label: "Our Work", hash: "#work", path: "/gallery" },
  { id: "contact", label: "Contact", hash: "#contact", path: "/contact" },
];

export const FOOTER_NAV = [
  { id: "home", label: "Home", path: "/" },
  { id: "services", label: "All Services", path: "/services" },
  { id: "about", label: "About Us", path: "/about" },
  { id: "gallery", label: "Our Work", path: "/gallery" },
  { id: "contact", label: "Contact Us", path: "/contact" },
  { id: "privacy", label: "Privacy Policy", path: "/privacy-policy" },
  { id: "terms", label: "Terms & Conditions", path: "/terms" },
];

export const FINISH_OPTIONS = [
  {
    id: "mirror",
    label: "Mirror finish",
    image: "lobby",
    alt: "Illustrative concept image of a high-gloss mirror-finish polished marble lobby floor",
    description:
      "High-clarity reflective polish suited to living rooms, foyers, and reception spaces where crisp surface reflection is preferred.",
  },
  {
    id: "satin",
    label: "Satin finish",
    image: "white-curtain",
    alt: "Illustrative concept image of a smooth satin-finish marble floor in a sunlit room",
    description:
      "Smooth, low-glare soft sheen that brings out natural stone veining with balanced warmth and comfortable everyday livability.",
  },
  {
    id: "honed",
    label: "Honed finish",
    image: "tex-carrara",
    alt: "Illustrative concept image of a clean honed matte Carrara marble stone surface",
    description:
      "Refined matte finish with minimal surface glare, well suited for stone interiors where subtle texture and muted tone are preferred.",
  },
];

export const STONE_TYPES = [
  "Italian Marble",
  "Indian Marble",
  "Granite",
  "Kota / Mosaic",
];

export const FLOOR_CONDITIONS = [
  "Dull / Matte Finish",
  "Scratches & Uneven",
  "Grime & Stains",
];

export const MATCHER_RECOMMENDATIONS = {
  "Italian Marble": {
    "Dull / Matte Finish": {
      treatment: "Italian Marble Diamond Polishing & Buffing",
      summary:
        "Fine progressive diamond honing pads followed by gentle polishing help restore clarity and natural veining on delicate Italian marble.",
      serviceId: "italian-marble-polishing",
      serviceTitle: "Italian Marble Polishing",
    },
    "Scratches & Uneven": {
      treatment: "Controlled Grinding, Honing & Diamond Polishing",
      summary:
        "Careful leveling and staged honing can reduce surface scratches and lippage before rebuilding an even satin or mirror finish.",
      serviceId: "marble-restoration-services",
      serviceTitle: "Marble Restoration Services",
    },
    "Grime & Stains": {
      treatment: "Stone-Safe Marble Cleaning & Protective Buffing",
      summary:
        "Surface-safe cleaning lifts embedded grime without harsh acids, followed by honing or polishing depending on mark depth.",
      serviceId: "marble-cleaning",
      serviceTitle: "Marble Cleaning",
    },
  },
  "Indian Marble": {
    "Dull / Matte Finish": {
      treatment: "Marble Floor Diamond Polishing or Crystallization",
      summary:
        "Multi-stage diamond polishing or crystallization helps revive faded brightness and create a uniform finish across Indian marble rooms.",
      serviceId: "marble-floor-polishing",
      serviceTitle: "Marble Floor Polishing",
    },
    "Scratches & Uneven": {
      treatment: "Marble Floor Grinding, Sanding & Re-Polishing",
      summary:
        "Grinding flattens uneven tile joints and removes deeper traffic scratches, preparing a smooth base for multi-grit polishing.",
      serviceId: "marble-floor-grinding",
      serviceTitle: "Marble Floor Grinding",
    },
    "Grime & Stains": {
      treatment: "Deep Floor Cleaning & Staged Marble Honing",
      summary:
        "Thorough deep cleaning clears surface dirt and residue, followed by targeted honing where etching or dull patches remain.",
      serviceId: "deep-floor-cleaning",
      serviceTitle: "Deep Floor Cleaning",
    },
  },
  Granite: {
    "Dull / Matte Finish": {
      treatment: "Granite Floor Diamond Polishing",
      summary:
        "Because granite is dense and hard, high-grit diamond abrasives and dedicated granite buffing are used to bring back depth and sheen.",
      serviceId: "granite-floor-polishing",
      serviceTitle: "Granite Floor Polishing",
    },
    "Scratches & Uneven": {
      treatment: "Heavy-Duty Stone Grinding & Granite Polishing",
      summary:
        "Targeted grinding smooths worn traffic lanes and minor surface unevenness before finishing with granite-grade diamond pads.",
      serviceId: "granite-floor-polishing",
      serviceTitle: "Granite Floor Polishing",
    },
    "Grime & Stains": {
      treatment: "Deep Floor Cleaning & Countertop / Floor Buffing",
      summary:
        "Stone-safe degreasing and deep cleaning remove built-up kitchen or floor residue, followed by polishing to refresh surface lustre.",
      serviceId: "deep-floor-cleaning",
      serviceTitle: "Deep Floor Cleaning",
    },
  },
  "Kota / Mosaic": {
    "Dull / Matte Finish": {
      treatment: "Kota Stone or Mosaic Polishing",
      summary:
        "Progressive honing and polishing smooths weathered stone pores and restores an even, easy-to-clean surface sheen.",
      serviceId: "kota-stone-polishing",
      serviceTitle: "Kota Stone Polishing",
    },
    "Scratches & Uneven": {
      treatment: "Surface Grinding & Mosaic / Kota Restoration",
      summary:
        "Grinding removes rough patches and uneven edges so the natural colour and aggregate pattern of Kota or mosaic look consistent again.",
      serviceId: "mosaic-flooring-polishing",
      serviceTitle: "Mosaic Flooring Polishing",
    },
    "Grime & Stains": {
      treatment: "Deep Floor Scrubbing & Stone Polishing",
      summary:
        "Deep mechanical cleaning lifts settled grime from porous stone and grout joints before finishing with protective buffing.",
      serviceId: "deep-floor-cleaning",
      serviceTitle: "Deep Floor Cleaning",
    },
  },
};

export const SERVICE_CATEGORIES = [
  "All",
  "Marble Polishing",
  "Grinding & Restoration",
  "Granite, Kota & Mosaic",
  "Cleaning & Care",
];

const svc = (id, title, category, image, desc, detail, highlights, aboutImage = image) => ({
  id,
  title,
  category,
  image,
  heroImage: image,
  aboutImage,
  desc,
  detail,
  highlights,
  faq: [
    {
      q: "Do you inspect the floor before confirming the process?",
      a: "Yes. We inspect the stone type, wear, and room area on site or discuss photos first before recommending the treatment and sharing an estimate.",
    },
    {
      q: "Can I request a matte, satin, or mirror finish?",
      a: "Yes, where the stone type and condition allow. We discuss your preferred finish during inspection so the polishing sequence matches your goal.",
    },
  ],
});

export const MARBLE_SERVICES = [
  svc(
    "marble-floor-polishing",
    "Marble Floor Polishing",
    "Marble Polishing",
    "marble-chairs",
    "Lifts dullness and light scratches so your marble floor regains a clean, even shine.",
    "We clean, hone, and polish marble floors step by step, then buff the surface for a smooth and consistent finish across living rooms, halls, and bedrooms.",
    ["Smooths surface dullness and light traffic marks", "Even finish across edges and open floor areas", "Suitable for residential and commercial rooms"],
    "white-curtain",
  ),
  svc(
    "italian-marble-polishing",
    "Italian Marble Polishing",
    "Marble Polishing",
    "white-curtain",
    "Gentle, considered polishing tailored for softer, delicately veined Italian marble.",
    "Italian marble varieties benefit from careful pad selection and controlled speeds. We inspect the stone first to bring back clarity and natural veining without harsh abrasion.",
    ["Careful handling for delicate veining", "Controlled honing and polishing stages", "Matches mirror, satin, or honed preferences"],
    "lobby-gold",
  ),
  svc(
    "white-marble-polishing",
    "White Marble Polishing",
    "Marble Polishing",
    "tex-white",
    "Refreshes the bright, clean appearance of white marble floors and corridors.",
    "We remove surface grime and light discolouration where the stone condition allows, then polish evenly so white marble interiors look clean and bright.",
    ["Helps reduce surface dullness", "Non-acidic stone-safe cleaning approach", "Bright, even light reflection"],
    "tex-carrara",
  ),
  svc(
    "marble-diamond-polishing",
    "Marble Diamond Polishing",
    "Marble Polishing",
    "tex-carrara",
    "Progressive diamond abrasive pads for a crisp, reflective marble finish.",
    "Using sequential diamond grit pads, we refine the stone surface gradually from fine honing to high-clarity polishing based on the marble's condition.",
    ["Multi-stage diamond grit progression", "Reduces fine surface swirl and haze", "Tailored to natural marble hardness"],
    "lobby",
  ),
  svc(
    "marble-crystallization-services",
    "Marble Crystallization Services",
    "Marble Polishing",
    "hero-corridor",
    "Surface crystallization treatment to refresh gloss on busy marble floors.",
    "Crystallization creates a glossy surface finish suited to high-traffic lobbies, corridors, and living spaces after proper cleaning and preparation.",
    ["Enhances surface gloss in busy areas", "Applied after clean surface preparation", "Discussed after checking marble compatibility"],
    "marble-chairs",
  ),
  svc(
    "marble-restoration-services",
    "Marble Restoration Services",
    "Grinding & Restoration",
    "beige-doorway",
    "Revives older, worn, or etched marble floors through staged restoration.",
    "For floors showing scratches, dull traffic lanes, or uneven patches, we assess the depth of wear and plan grinding, honing, and polishing steps accordingly.",
    ["Addresses wear, scratches, and dull patches", "Step-by-step surface renewal", "Planned after physical inspection"],
    "lobby-gold",
  ),
  svc(
    "marble-floor-grinding",
    "Marble Floor Grinding",
    "Grinding & Restoration",
    "tex-grey",
    "Levels uneven tile edges and helps remove deeper surface scratches.",
    "Where stone slabs have lippage or stubborn surface marks, controlled grinding flattens the floor to create an even base for subsequent honing and polishing.",
    ["Evens out uneven joints and lippage", "Removes deeper surface wear", "Prepares stone for smooth polishing"],
    "stone-tiles",
  ),
  svc(
    "marble-sanding",
    "Marble Sanding",
    "Grinding & Restoration",
    "checker",
    "Smooths rough or weathered stone surfaces ahead of honing and polishing.",
    "Sanding helps clear the worn top layer on weathered marble and prepares a uniform, clean base before finer polishing stages.",
    ["Clears weathered surface layer", "Evens out rough stone patches", "Ideal preparation before final polish"],
    "beige-doorway",
  ),
  svc(
    "marble-floor-buffing",
    "Marble Floor Buffing",
    "Grinding & Restoration",
    "lobby",
    "Refreshes surface lustre on marble floors that are intact but slightly dulled.",
    "When a floor does not need heavy grinding, buffing helps revive everyday shine and smooth out light scuffing between full restoration cycles.",
    ["Lighter maintenance refresh", "Restores clarity on intact floors", "Minimal disruption to daily use"],
    "hero-corridor",
  ),
  svc(
    "marble-countertop-polishing",
    "Marble Countertop Polishing",
    "Grinding & Restoration",
    "granite-kitchen",
    "Polishing and smoothing for marble and stone kitchen or vanity countertops.",
    "We carefully clean and polish stone countertops, islands, and bathroom vanities to lift light water marks and restore a clean, smooth surface.",
    ["Suited to kitchen counters and vanities", "Careful edge and corner finishing", "Refreshes dull stone worktops"],
    "black-counter",
  ),
  svc(
    "granite-floor-polishing",
    "Granite Floor Polishing",
    "Granite, Kota & Mosaic",
    "granite-tex",
    "Brings back the rich colour depth and gloss of natural granite floors.",
    "Granite requires harder diamond abrasives and appropriate machine pressure. We polish dark and light granite floors to revive their natural grain and reflection.",
    ["Equipment suited to dense volcanic granite", "Revives natural stone colour and speckle", "Ideal for foyers, halls, and commercial areas"],
    "black-counter",
  ),
  svc(
    "kota-stone-polishing",
    "Kota Stone Polishing",
    "Granite, Kota & Mosaic",
    "stone-tiles",
    "Restores a smooth, clean, and uniform finish to Kota stone flooring.",
    "Kota stone can turn patchy or rough over time. Grinding and polishing smooths the surface and brings out its natural earthy tone.",
    ["Smooths rough or patchy Kota slabs", "Easier daily sweeping and mopping", "Suitable for homes, staircases, and corridors"],
    "tex-grey",
  ),
  svc(
    "mosaic-flooring-polishing",
    "Mosaic Flooring Polishing",
    "Granite, Kota & Mosaic",
    "mosaic",
    "Revives the natural colour and chip pattern of traditional mosaic floors.",
    "Older mosaic and terrazzo floors often look cloudy from embedded grime. Staged grinding and polishing brings back the crisp stone-chip pattern and smooth feel.",
    ["Reveals faded mosaic chip patterns", "Smooths pitted or worn areas", "Preserves classic residential flooring"],
    "hex-mosaic",
  ),
  svc(
    "marble-cleaning",
    "Marble Cleaning",
    "Cleaning & Care",
    "bath-white",
    "Stone-safe cleaning that removes surface grime without harsh chemicals.",
    "Using methods suited to natural calcium-based stone, we lift everyday dirt and residue safely without etching or damaging marble surfaces.",
    ["Avoids harsh acid cleaners", "Lifts settled grime from stone pores", "Safe preparation before buffing"],
    "bath-grey",
  ),
  svc(
    "deep-floor-cleaning",
    "Deep Floor Cleaning",
    "Cleaning & Care",
    "golden-hall",
    "Thorough mechanical scrubbing for stone floors with built-up dirt and grout grime.",
    "Deep cleaning reaches edges, corners, and grout lines to lift stubborn surface buildup across marble, granite, Kota, and mosaic floors.",
    ["Targets edges, corners, and grout lines", "Clears built-up dust and residue", "Great for post-renovation or seasonal care"],
    "mopping",
  ),
  svc(
    "residential-marble-polishing",
    "Residential Marble Polishing",
    "Cleaning & Care",
    "bath-gold",
    "Dedicated stone polishing for apartments, independent houses, and villas in Hyderabad.",
    "Whether polishing a single living room or an entire home, we coordinate around your household schedule and work carefully around surrounding fixtures.",
    ["Single rooms or full-home floor care", "Careful work around walls and fixtures", "Clear schedule discussed before starting"],
    "hero-marble",
  ),
  svc(
    "commercial-marble-polishing",
    "Commercial Marble Polishing",
    "Cleaning & Care",
    "office",
    "Polishing and floor care for offices, lobbies, showrooms, and commercial buildings.",
    "We service commercial reception floors, corridors, and offices across Hyderabad, scheduling work cleanly to suit business operations.",
    ["Suited to lobbies, offices, and showrooms", "Consistent finish across wide floor plates", "Flexible scheduling discussed upfront"],
    "office-glass",
  ),
  svc(
    "marble-maintenance-services",
    "Marble Maintenance Services",
    "Cleaning & Care",
    "black-desk",
    "Periodic cleaning and buffing to help stone floors hold their finish longer.",
    "Scheduled maintenance keeps marble and granite looking clean and well-kept, reducing how often heavy restoration grinding is needed.",
    ["Helps extend time between full polishes", "Keeps high-traffic zones tidy", "Tailored to home or office usage"],
    "hotel-room",
  ),
  svc(
    "scratch-removal-from-marble",
    "Scratch Removal from Marble",
    "Grinding & Restoration",
    "tex-carrara",
    "Targeted honing and progressive polishing to remove surface scratches and scuff marks from marble.",
    "Furniture drags, grit, and foot traffic leave fine to moderate scratches on marble. We assess scratch depth and hone through progressive diamond grits before re-polishing for a uniform finish.",
    ["Removes light and moderate traffic scratches", "Blends repaired zones seamlessly into surrounding stone", "Restores smooth, even surface clarity"],
    "tex-grey",
  ),
  svc(
    "marble-floor-repair",
    "Marble Floor Repair",
    "Grinding & Restoration",
    "stone-tiles",
    "Fixes minor cracks, pinholes, chipped edges, and worn joints before polishing.",
    "Before polishing damaged marble, we clean out open joints, fill minor cracks or pitting with colour-matched resin/grout, level uneven spots, and polish the repaired area smooth.",
    ["Addresses hairline cracks, chips, and open joints", "Colour-matched filling before final honing", "Creates a clean, even base for polishing"],
    "beige-doorway",
  ),
  svc(
    "high-gloss-marble-polishing",
    "High Gloss Marble Polishing",
    "Marble Polishing",
    "hero-marble",
    "Multi-stage diamond polishing and crystallization for a bright, high-gloss marble sheen.",
    "Using ultra-fine diamond abrasives and high-gloss finishing pads, we maximize surface clarity and depth so natural marble veining stands out cleanly.",
    ["Deep, crisp high-gloss surface shine", "Smooth multi-grit diamond refinement", "Ideal for living rooms, foyers, and halls"],
    "lobby",
  ),
  svc(
    "marble-sealing-service",
    "Marble Sealing Service",
    "Cleaning & Care",
    "bath-grey",
    "Penetrating stone sealer application to help protect polished marble from everyday spills and stains.",
    "After cleaning and polishing, we apply a breathable stone sealer suited to natural marble pores, helping slow down moisture absorption and staining in kitchens, bathrooms, and dining areas.",
    ["Helps reduce oil, tea, and water absorption", "Breathable protection without altering natural stone colour", "Recommended after deep cleaning or polishing"],
    "bath-white",
  ),
  svc(
    "italian-marble-restoration",
    "Italian Marble Restoration",
    "Grinding & Restoration",
    "beige-doorway",
    "Gentle leveling, crack filling, and staged honing tailored to aged or etched Italian marble floors.",
    "Soft, delicately veined Italian marble requires controlled pressure and specialist diamond pads. We level lippage, treat dull etched patches, and rebuild a clean satin or mirror polish.",
    ["Careful leveling and joint correction", "Removes acid etching and worn traffic lanes", "Custom finish matched to Italian stone grades"],
    "white-curtain",
  ),
  svc(
    "luxury-floor-polishing",
    "Luxury Floor Polishing",
    "Marble Polishing",
    "lobby-gold",
    "Precision multi-stage floor polishing for villas, penthouses, and premium stone interiors.",
    "Designed for expansive natural stone interiors, our team pays close attention to book-matched slabs, skirting edges, and consistent gloss across connected living and dining rooms.",
    ["Consistent reflection across large open spans", "Detailed finishing around edges and inlays", "Tailored to imported and designer marble"],
    "hero-marble",
  ),
  svc(
    "mirror-finish-floor-polishing",
    "Mirror Finish Floor Polishing",
    "Marble Polishing",
    "lobby",
    "Ultra-fine diamond polishing and buffing for a glass-like mirror reflection on marble floors.",
    "Through progressive resin-bond diamond pads and final mirror-buffing, we achieve a clear reflective surface where natural light and interiors reflect sharply.",
    ["Sharp mirror-like light reflection", "Minimal orange-peel texture on dense marble", "Popular for living halls and reception foyers"],
    "hero-corridor",
  ),
  svc(
    "vitrified-tile-polishing",
    "Vitrified Tile Polishing",
    "Granite, Kota & Mosaic",
    "hex-mosaic",
    "Deep cleaning, haze removal, and machine buffing to restore shine on dull vitrified tile floors.",
    "Over time, vitrified tiles lose sheen due to detergent buildup and micro-scuffs. We perform deep mechanical scrubbing, grout-line cleaning, and specialized buffing to refresh surface gloss.",
    ["Lifts stubborn residue and dull film", "Cleans darkened tile grout lines", "Refreshes uniform sheen across rooms"],
    "checker",
  ),
  svc(
    "office-floor-polishing",
    "Office Floor Polishing",
    "Cleaning & Care",
    "office-glass",
    "Clean, scheduled floor polishing and maintenance for corporate offices, cabins, and corridors.",
    "We schedule work outside business hours or zone by zone so reception areas, conference rooms, and walkways stay polished with minimal workplace disruption.",
    ["After-hours and weekend scheduling available", "Targets high-traffic corridor scuffing", "Low-dust wet grinding and tidy cleanup"],
    "office",
  ),
  svc(
    "hotel-marble-polishing",
    "Hotel Marble Polishing",
    "Cleaning & Care",
    "hotel-room",
    "Lobby, corridor, banquet, and guest-room marble restoration and gloss maintenance for hotels.",
    "Hospitality floors face continuous luggage and foot traffic. We polish lobbies, hallways, and suite marble cleanly in coordinated phases so guest operations continue smoothly.",
    ["Phased work for lobbies, suites, and banquet halls", "High-traffic gloss recovery and crystallization", "Careful edge work around fixtures and carpets"],
    "lobby-gold",
  ),
  svc(
    "builder-floor-polishing-services",
    "Builder Floor Polishing Services",
    "Cleaning & Care",
    "sofa",
    "Pre-handover grinding, grout cleanup, and final polishing for newly laid builder-floor marble.",
    "Newly laid stone floors often have cement haze, uneven slab edges, and construction scratches. We level, clean, and polish entire builder floors ready for move-in.",
    ["Removes cement residue and construction marks", "Levels slab lippage across new installations", "Move-in ready finish for independent floors"],
    "marble-chairs",
  ),
  svc(
    "showroom-floor-polishing",
    "Showroom Floor Polishing",
    "Cleaning & Care",
    "golden-hall",
    "Bright, mirror-clean floor polishing for retail showrooms, display galleries, and studios.",
    "Clean, reflective flooring highlights displayed products and elevates customer first impressions. We polish showroom stone evenly under bright display lighting.",
    ["Uniform gloss under showroom spotlights", "Removes tyre, shoe, and display scuff marks", "Flexible overnight or off-peak scheduling"],
    "lobby",
  ),
  svc(
    "mall-floor-polishing",
    "Mall Floor Polishing",
    "Cleaning & Care",
    "window",
    "Heavy-duty commercial stone polishing and crystallization for malls and large public concourses.",
    "Designed for wide, high-footfall retail walkways, we use industrial machines and staged polishing/crystallization to restore slip-safe gloss across expansive floor areas.",
    ["Built for high-footfall commercial concourses", "Overnight maintenance scheduling", "Covers corridors, atriums, and common lobbies"],
    "lobby-gold",
  ),
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Initial enquiry",
    detail: "Call or message us on WhatsApp with your stone type, locality in Hyderabad, and approximate area.",
  },
  {
    step: 2,
    title: "Surface inspection",
    detail: "We inspect the floor condition, stone type, wear depth, and joint alignment on site.",
  },
  {
    step: 3,
    title: "Recommended treatment",
    detail: "We explain the suitable grinding, honing, cleaning, or polishing steps and share a clear estimate.",
  },
  {
    step: 4,
    title: "Surface preparation",
    detail: "The area is cleared and prepped so surrounding skirting, fixtures, and furniture stay protected.",
  },
  {
    step: 5,
    title: "Grinding or honing where required",
    detail: "If uneven edges, scratches, or dull patches exist, staged grinding and honing even out the surface.",
  },
  {
    step: 6,
    title: "Polishing and finishing",
    detail: "Progressive polishing pads and buffing build the agreed finish — mirror, satin, or honed.",
  },
  {
    step: 7,
    title: "Final inspection and customer walkthrough",
    detail: "We clean residue, check edges and corners, and walk through the finished floor with you.",
  },
];

export const BENEFITS = [
  {
    title: "Inspection Before Work",
    text: "We check your stone type and floor wear first before recommending grinding, honing, or polishing.",
  },
  {
    title: "Stone-Appropriate Methods",
    text: "Different techniques and pad sequences for delicate Italian marble, Indian marble, granite, Kota, and mosaic.",
  },
  {
    title: "Careful Edge & Corner Work",
    text: "Attention to open floor spans as well as skirting edges, doorways, and corners.",
  },
  {
    title: "Clear Communication",
    text: "Direct contact by phone or WhatsApp with straightforward discussion on scope and schedule.",
  },
];

export const GALLERY_CATEGORIES = ["All", "Marble", "Granite", "Kota", "Mosaic", "Restoration"];

export const GALLERY = [
  { image: "hero-marble", category: "Marble", title: "Polished marble living room floor (Concept)", ratio: "aspect-[4/3]" },
  { image: "white-curtain", category: "Marble", title: "Sunlit satin marble floor (Concept)", ratio: "aspect-[4/3]" },
  { image: "marble-chairs", category: "Marble", title: "Refined marble dining interior (Concept)", ratio: "aspect-[4/3]" },
  { image: "granite-tex", category: "Granite", title: "Dark granite floor surface (Concept)", ratio: "aspect-[4/3]" },
  { image: "black-counter", category: "Granite", title: "Polished granite countertop finish (Concept)", ratio: "aspect-[4/3]" },
  { image: "stone-tiles", category: "Kota", title: "Kota and natural stone tile floor (Concept)", ratio: "aspect-[4/3]" },
  { image: "mosaic", category: "Mosaic", title: "Classic mosaic chip flooring (Concept)", ratio: "aspect-[4/3]" },
  { image: "lobby", category: "Restoration", title: "Mirror-polished lobby marble (Concept)", ratio: "aspect-[4/3]" },
  { image: "hero-corridor", category: "Marble", title: "Reflective marble corridor (Concept)", ratio: "aspect-[4/3]" },
  { image: "beige-doorway", category: "Restoration", title: "Warm restored stone entrance (Concept)", ratio: "aspect-[4/3]" },
  { image: "tex-carrara", category: "Marble", title: "Honed Carrara marble detail (Concept)", ratio: "aspect-[4/3]" },
  { image: "checker", category: "Kota", title: "Two-tone natural stone tiles (Concept)", ratio: "aspect-[4/3]" },
];

export const BEFORE_AFTER_COMPARISONS = [
  {
    id: "marble-floor",
    before: "/images/before.webp",
    after: "/images/after.webp",
    title: "Marble floor polishing (Illustrative)",
    beforeAlt: "Illustrative marble floor showing dullness before polishing",
    afterAlt: "Illustrative marble floor showing glossy finish after polishing",
  },
  {
    id: "grey-marble",
    before: "/images/white-curtain.webp",
    after: "/images/beige-doorway.webp",
    title: "Satin to warm gloss comparison (Illustrative)",
    beforeAlt: "Illustrative duller stone surface comparison",
    afterAlt: "Illustrative polished warm stone floor comparison",
  },
  {
    id: "stone-floor",
    before: "/images/hero-corridor.webp",
    after: "/images/lobby.webp",
    title: "Corridor stone finish comparison (Illustrative)",
    beforeAlt: "Illustrative corridor stone floor comparison",
    afterAlt: "Illustrative high-reflection lobby marble comparison",
  },
];

export const SERVICE_AREAS_NOTE =
  "Serving residential and commercial stone floors across Hyderabad, Telangana, including Yousufguda, Venkatgiri, Jubilee Hills, Banjara Hills, Madhapur, Gachibowli, Kondapur, Kukatpally, Begumpet, and Secunderabad.";

export const PROJECT_PHOTOS = [
  {
    id: "mirror-finish-marble",
    src: "/images/projects/mirror-finish-marble.jpg",
    width: 1064,
    height: 1344,
    placement: "Mirror Finish / High Gloss Marble Polishing",
    title: "Mirror Finish High-Gloss Marble Floor",
    description:
      "Completed diamond-polished marble floor delivering crisp balcony and ceiling reflections across a spacious living area.",
    alt: "Mirror-finish high-gloss marble floor reflecting sliding balcony doors after polishing",
  },
  {
    id: "residential-marble-polishing",
    src: "/images/projects/residential-marble-polishing.jpg",
    width: 2000,
    height: 3999,
    placement: "Residential Marble Polishing",
    title: "Residential Apartment Marble Polishing",
    description:
      "Smooth, uniform shine across a home living room floor with balanced light reflection under recessed ceiling lights.",
    alt: "Polished residential apartment marble floor with clear window and ceiling light reflections",
  },
  {
    id: "marble-surface-polishing",
    src: "/images/projects/marble-surface-polishing.jpg",
    width: 1080,
    height: 1078,
    placement: "Marble Surface Polishing",
    title: "Natural Marble Surface Polishing",
    description:
      "Fine surface honing and polishing next to patio glass doors, restoring natural veining and a clean reflective sheen.",
    alt: "Close-up of freshly polished natural marble floor surface reflecting garden sliding glass door",
  },
  {
    id: "residential-floor-restoration",
    src: "/images/projects/residential-floor-restoration.jpg",
    width: 640,
    height: 1280,
    placement: "Residential Marble Floor Restoration",
    title: "Residential Marble Floor Restoration",
    description:
      "Multi-stage grinding, honing, and final edge detailing to revive an existing home floor to a deep, even gloss.",
    alt: "Residential living room marble floor restoration with technician finishing near balcony doors",
  },
  {
    id: "luxury-mirror-floor-polishing",
    src: "/images/projects/luxury-mirror-floor-polishing.jpg",
    width: 2000,
    height: 3999,
    placement: "Luxury / Mirror Finish Floor Polishing",
    title: "Luxury Mirror-Finish Living Room Floor",
    description:
      "High-clarity mirror-finish marble polishing spanning open living, dining, and kitchen transition areas.",
    alt: "Luxury mirror-finish marble living room floor polishing with bright natural light reflections",
  },
];
