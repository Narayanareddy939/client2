import { ArrowRight, Clock3, Gem, Layers3, MessageSquare } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { BENEFITS, BUSINESS, MARBLE_SERVICES, PROJECT_PHOTOS } from "../data/site";
import { serviceMessage, whatsappUrl } from "../lib/whatsapp";
import Contact from "./Contact";
import Gallery from "./Gallery";
import LocationSection from "./LocationSection";
import PageIntro from "./PageIntro";
import ProcessSection from "./ProcessSection";
import ServiceExplorer from "./ServiceExplorer";
import { WhatsAppIcon } from "./Socialicons";

const FEATURE_ICONS = [Layers3, Gem, Clock3, MessageSquare];

export function ServicesPage() {
  return (
    <>
      <PageIntro title="Our Services" image="tex-carrara" crumb="Services" />
      <ServiceExplorer showHeading />
      <section
        id="projects"
        data-testid="services-projects-section"
        className="border-t border-[#E9E4D8] bg-[#E9E4D8]/65 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265] sm:text-xs">
              Completed Site Work
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#262D27] sm:text-4xl lg:text-5xl">
              Our Marble Polishing Projects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#262D27]/80 sm:text-base">
              Actual marble floor polishing and restoration results completed by {BUSINESS.name} across Hyderabad homes.
            </p>
          </div>

          <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECT_PHOTOS.map((project) => (
              <article
                key={project.id}
                data-testid={`project-card-${project.id}`}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E9E4D8] bg-white shadow-[0_10px_28px_rgba(23,61,50,0.06)]"
              >
                <div className="relative overflow-hidden bg-[#E9E4D8]/40">
                  <img
                    src={project.src}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#242729]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF9F4]">
                    {project.placement}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl leading-snug text-[#262D27] sm:text-[1.35rem]">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#262D27]/80">
                    {project.description}
                  </p>
                  <div className="mt-4 border-t border-[#E9E4D8] pt-3.5">
                    <a
                      href={whatsappUrl(serviceMessage(project.placement))}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`project-whatsapp-${project.id}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#9B8265] px-5 text-xs font-semibold text-[#FAF9F4] hover:bg-[#80694F]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Enquire on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ProcessSection />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro title="About Us" image="lobby-gold" crumb="About Us" />
      <section className="bg-[#FAF9F4] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <img
            src="/images/hero-marble.webp"
            srcSet="/images/hero-marble-sm.webp 720w, /images/hero-marble.webp 1600w"
            sizes="(max-width: 1023px) 100vw, 50vw"
            width={1600}
            height={900}
            alt="Architectural interior with polished natural marble flooring"
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-2xl border border-[#E9E4D8] object-cover shadow-md"
          />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265]">
              About {BUSINESS.name}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#262D27] sm:text-4xl lg:text-5xl">
              Marble and stone polishing in Hyderabad.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#262D27]/85 sm:text-base">
              {BUSINESS.name} is based in Yousufguda, Hyderabad, Telangana. We provide marble, granite,
              Kota stone, and mosaic floor polishing, grinding, honing, restoration, and deep floor cleaning.
            </p>
            <p className="mt-3 text-sm leading-7 text-[#262D27]/85 sm:text-base">
              We inspect each floor’s stone type and surface wear before recommending the right polishing sequence and
              sharing an estimate.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#9B8265] px-6 text-sm font-semibold text-[#FAF9F4] hover:bg-[#80694F]"
              >
                Request an Estimate <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#242729] px-6 text-sm font-semibold text-[#242729] hover:bg-[#242729] hover:text-[#FAF9F4]"
              >
                Explore {MARBLE_SERVICES.length} Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E9E4D8] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265]">How We Work</p>
            <h2 className="mt-2 font-serif text-3xl text-[#262D27] sm:text-4xl">Care in every detail.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ title, text }, index) => {
              const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
              return (
                <article
                  key={title}
                  className="rounded-2xl border border-[#E9E4D8] bg-[#FAF9F4] p-5 shadow-sm"
                >
                  <Icon className="h-6 w-6 text-[#9B8265]" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl text-[#242729]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#262D27]/80">{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ProcessSection />
      <LocationSection />
    </>
  );
}

export function GalleryPage() {
  return (
    <>
      <PageIntro title="Our Work Gallery" image="hero-corridor" crumb="Our Work" />
      <Gallery showHeading />
    </>
  );
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get("service") || "";

  return (
    <>
      <PageIntro title="Contact Us" image="marble-chairs" crumb="Contact" />
      <Contact preselectedService={serviceParam} />
      <LocationSection />
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <>
      <PageIntro title="Privacy Policy" crumb="Privacy Policy" />
      <section className="bg-[#FAF9F4] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-[#E9E4D8] bg-white p-6 text-sm leading-7 text-[#262D27] shadow-sm sm:p-10">
          <h2 className="font-serif text-2xl text-[#242729]">1. Overview</h2>
          <p>
            This website is operated for <strong>{BUSINESS.name}</strong> in {BUSINESS.serviceArea}. It is an
            informational brochure and enquiry website with no backend server database, no user accounts, and no
            server-side storage of your form inputs.
          </p>

          <h2 className="font-serif text-2xl text-[#242729]">2. Information You Share</h2>
          <p>
            When you use the Stone Matcher or Contact Enquiry composer, details such as your name, mobile number,
            optional email address, selected service, approximate floor area, and message are formatted locally in your
            browser into a WhatsApp message link (<code>{BUSINESS.whatsappUrl}</code>). Nothing is saved to a database
            or transmitted unless you choose to press Send inside WhatsApp, call {BUSINESS.phoneDisplay}, or email{" "}
            <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-[#242729] underline">
              {BUSINESS.email}
            </a>
            .
          </p>

          <h2 className="font-serif text-2xl text-[#242729]">3. Cookies, Analytics &amp; Third-Party Links</h2>
          <p>
            This website does not set advertising cookies or tracking pixels. Clicking external links — such as
            WhatsApp, Google Maps, Google Reviews, or Instagram ({BUSINESS.instagramHandle}) — takes you to
            third-party platforms governed by their own privacy policies.
          </p>

          <h2 className="font-serif text-2xl text-[#242729]">4. Contact for Privacy Questions</h2>
          <p>
            If you have any questions about how your enquiry details are handled, please contact {BUSINESS.name} at{" "}
            <a href={BUSINESS.phoneHref} className="font-semibold text-[#242729] underline">
              {BUSINESS.phoneDisplay}
            </a>{" "}
            or{" "}
            <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-[#242729] underline">
              {BUSINESS.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <PageIntro title="Terms & Conditions" crumb="Terms & Conditions" />
      <section className="bg-[#FAF9F4] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-[#E9E4D8] bg-white p-6 text-sm leading-7 text-[#262D27] shadow-sm sm:p-10">
          <h2 className="font-serif text-2xl text-[#242729]">1. Informational Guides &amp; Estimates</h2>
          <p>
            Service descriptions, finish previews, and the Stone Matcher tool on this website are provided as general
            informational guides only. They do not diagnose stone composition or replace an in-person floor inspection.
            Final scope, pricing, and expected finish depend on the physical condition of your stone and are confirmed
            after inspection.
          </p>

          <h2 className="font-serif text-2xl text-[#242729]">2. Illustrative Imagery</h2>
          <p>
            Stone photographs, finish previews, and before-and-after sliders on this website are illustrative concept
            visuals showing general stone finishes. Actual results vary based on stone type, existing scratches, stains,
            and prior treatments.
          </p>

          <h2 className="font-serif text-2xl text-[#242729]">3. WhatsApp Enquiries</h2>
          <p>
            Using the enquiry composer prepares a WhatsApp message on your device; your enquiry is sent only when you
            press Send inside WhatsApp. Scheduling and site visits in Hyderabad are subject to availability.
          </p>

          <h2 className="font-serif text-2xl text-[#242729]">4. Business Contact</h2>
          <p>
            {BUSINESS.name}, {BUSINESS.fullAddress}. Phone: {BUSINESS.phoneDisplay}. Email:{" "}
            <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-[#242729] underline">
              {BUSINESS.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageIntro title="Page Not Found" crumb="404" />
      <section className="bg-[#FAF9F4] px-4 py-16 text-center">
        <p className="text-base text-[#262D27]/85">The page you are looking for could not be found.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#242729] px-6 text-sm font-semibold text-[#FAF9F4]"
          >
            Return Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/services"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#242729] px-6 text-sm font-semibold text-[#242729]"
          >
            Browse Services
          </Link>
        </div>
      </section>
    </>
  );
}
