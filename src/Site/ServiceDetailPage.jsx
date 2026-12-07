import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ChevronRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { BUSINESS, MARBLE_SERVICES, PROCESS_STEPS } from "../data/site";
import { serviceMessage, whatsappUrl } from "../lib/whatsapp";
import PageIntro from "./PageIntro";
import ServiceCards from "./ServiceCards";
import { WhatsAppIcon } from "./Socialicons";

export default function ServiceDetailPage() {
  const { serviceId } = useParams();
  const service = MARBLE_SERVICES.find((item) => item.id === serviceId);
  const [openFaq, setOpenFaq] = useState(0);

  if (!service) {
    return (
      <>
        <PageIntro title="Service Not Found" crumb="Not found" />
        <section className="bg-[#FAF9F4] px-4 py-16 text-center">
          <p className="text-sm text-[#262D27]/80">We could not find that service page.</p>
          <Link
            to="/services"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#242729] px-6 text-sm font-semibold text-[#FAF9F4]"
          >
            View All {MARBLE_SERVICES.length} Services <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </>
    );
  }

  const related = MARBLE_SERVICES.filter(
    (item) => item.id !== service.id && item.category === service.category,
  ).slice(0, 3);
  const fallbackRelated = related.length >= 3
    ? related
    : [...related, ...MARBLE_SERVICES.filter((item) => item.id !== service.id && !related.includes(item))].slice(0, 3);

  return (
    <>
      <section className="bg-[#FAF9F4]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-8">
          <div>
            <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#262D27]/75" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-[#242729] hover:underline">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#9B8265]" aria-hidden="true" />
              <Link to="/services" className="hover:text-[#242729] hover:underline">
                Services
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#9B8265]" aria-hidden="true" />
              <span aria-current="page" className="font-semibold text-[#242729]">
                {service.title}
              </span>
            </nav>

            <span className="inline-block rounded-full bg-[#E9E4D8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#242729]">
              {service.category} · Hyderabad
            </span>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#262D27] sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#262D27]/85 sm:text-base">{service.desc}</p>

            <ul className="mt-5 space-y-2">
              {service.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#262D27]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#242729]" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappUrl(serviceMessage(service.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#9B8265] px-6 text-sm font-semibold text-[#FAF9F4] hover:bg-[#80694F]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
              <Link
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#242729] px-6 text-sm font-semibold text-[#242729] hover:bg-[#242729] hover:text-[#FAF9F4]"
              >
                Estimate Form <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E9E4D8] shadow-lg">
            <img
              src={`/images/${service.heroImage}.webp`}
              srcSet={`/images/${service.heroImage}-sm.webp 720w, /images/${service.heroImage}.webp 1600w`}
              sizes="(max-width: 1023px) 100vw, 55vw"
              width={1600}
              height={1200}
              alt={`${service.title} illustrative natural stone floor`}
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-[#242729]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF9F4]">
              Illustrative concept image
            </span>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E9E4D8] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265]">
              Approach · {BUSINESS.name}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-[#262D27] sm:text-4xl">
              Matched to your stone and surface condition
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#262D27]/85 sm:text-base">{service.detail}</p>
            <p className="mt-4 text-sm leading-7 text-[#262D27]/80">
              Before work starts, we inspect the floor condition, note any uneven joints or stains, and confirm the
              appropriate finish and estimate with you.
            </p>

            <div className="mt-6 space-y-2.5">
              {service.faq.map((entry, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={entry.q} className="rounded-xl border border-[#E9E4D8] bg-[#FAF9F4]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[#242729]"
                    >
                      <span>{entry.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="border-t border-[#E9E4D8] px-4 py-3 text-xs leading-relaxed text-[#262D27]/80 sm:text-sm">
                        {entry.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <img
            src={`/images/${service.aboutImage}.webp`}
            srcSet={`/images/${service.aboutImage}-sm.webp 720w, /images/${service.aboutImage}.webp 1600w`}
            sizes="(max-width: 1023px) 100vw, 50vw"
            width={1600}
            height={1200}
            alt={`${service.title} stone surface detail`}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-2xl border border-[#E9E4D8] object-cover shadow-md"
          />
        </div>
      </section>

      <section className="bg-[#242729] px-4 py-12 text-[#FAF9F4] sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B3A999]">Our Workflow</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">From inspection to walkthrough</h2>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.slice(0, 4).map((item) => (
              <li key={item.step} className="rounded-2xl border border-[#FAF9F4]/15 bg-[#FAF9F4]/6 p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#9B8265] text-xs font-bold text-[#FAF9F4]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-xl">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#E9E4D8]/85">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#FAF9F4] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265]">More Services</p>
              <h2 className="mt-2 font-serif text-3xl text-[#262D27] sm:text-4xl">Related Stone Care</h2>
            </div>
            <Link
              to="/services"
              className="hidden min-h-11 items-center gap-2 rounded-full border border-[#242729] px-5 text-xs font-semibold text-[#242729] hover:bg-[#242729] hover:text-[#FAF9F4] sm:inline-flex"
            >
              All {MARBLE_SERVICES.length} Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ServiceCards services={fallbackRelated} />
        </div>
      </section>
    </>
  );
}
