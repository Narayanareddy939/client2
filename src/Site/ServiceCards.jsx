import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MARBLE_SERVICES } from "../data/site";

export default function ServiceCards({ services = MARBLE_SERVICES, onEnquire, showAllIndex = false }) {
  const [expandedId, setExpandedId] = useState(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleEnquire = (service) => {
    if (onEnquire) {
      onEnquire(service.title);
    }
    if (pathname === "/") {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    navigate(`/contact?service=${encodeURIComponent(service.title)}`);
  };

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => {
        const isExpanded = expandedId === service.id;
        return (
          <article
            key={service.id}
            data-testid={`service-card-${service.id}`}
            className="interactive-card group flex flex-col overflow-hidden rounded-2xl border border-[#E9E4D8] bg-white shadow-[0_10px_28px_rgba(23,61,50,0.06)]"
          >
            <Link to={`/services/${service.id}`} className="relative block aspect-[4/3] overflow-hidden bg-[#E9E4D8]/40">
              <img
                src={`/images/${service.image}.webp`}
                srcSet={`/images/${service.image}-sm.webp 720w, /images/${service.image}.webp 1600w`}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                width={800}
                height={600}
                alt={`${service.title} stone floor surface`}
                loading={showAllIndex && index < 3 ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-[#242729]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF9F4]">
                {service.category}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-serif text-xl leading-snug text-[#262D27] sm:text-[1.35rem]">
                <Link to={`/services/${service.id}`} className="hover:text-[#242729]">
                  {service.title}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#262D27]/80">{service.desc}</p>

              {isExpanded && (
                <div className="mt-3 rounded-xl border border-[#E9E4D8] bg-[#FAF9F4] p-3 text-xs leading-relaxed text-[#262D27]/85">
                  <p>{service.detail}</p>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E9E4D8] pt-3.5">
                <button
                  type="button"
                  onClick={() => handleEnquire(service)}
                  data-testid={`service-enquire-${service.id}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#9B8265] px-4 text-xs font-semibold text-[#FAF9F4] hover:bg-[#80694F]"
                >
                  Enquire
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[#E9E4D8] px-3 text-xs font-semibold text-[#262D27] hover:border-[#242729]"
                  >
                    {isExpanded ? (
                      <>
                        Less <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Overview <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <Link
                    to={`/services/${service.id}`}
                    data-testid={`service-detail-link-${service.id}`}
                    aria-label={`View details for ${service.title}`}
                    className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[#242729]/25 px-3 text-xs font-semibold text-[#242729] hover:bg-[#242729] hover:text-[#FAF9F4]"
                  >
                    Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
