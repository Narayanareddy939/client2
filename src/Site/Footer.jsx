import { ArrowUp, Mail, MapPin, Navigation, Phone, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { InstagramIcon, WhatsAppIcon } from "./Socialicons";
import { BUSINESS, FOOTER_NAV, MAPS_DIRECTIONS, MARBLE_SERVICES } from "../data/site";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#242729] px-4 pb-20 pt-8 text-[#F7F5EF] sm:px-6 sm:pt-10 lg:px-8 lg:pb-6"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-6 border-b border-[#FAF9F4]/15 pb-6 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.1fr_1.15fr] lg:gap-8">
          <div>
            <Link to="/" aria-label={`${BUSINESS.name} home`}>
              <Logo />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#E9E4D8]/85">
              Marble, granite, Kota stone, and mosaic polishing and restoration in Hyderabad, Telangana.
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${BUSINESS.name}`}
                data-testid="footer-whatsapp-link"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F4]/25 text-[#FAF9F4] hover:bg-[#9B8265]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${BUSINESS.instagramHandle}`}
                data-testid="footer-instagram-link"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF9F4]/25 text-[#FAF9F4] hover:bg-[#9B8265]"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#B3A999]">Quick Links</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E9E4D8]/90">
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <Link to={item.path} className="transition-colors hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Featured services">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#B3A999]">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E9E4D8]/90">
              {MARBLE_SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.id}`} className="transition-colors hover:text-white hover:underline">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="font-semibold text-[#FAF9F4] underline underline-offset-4">
                  View all {MARBLE_SERVICES.length} services →
                </Link>
              </li>
            </ul>
          </nav>

          <address className="not-italic">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#B3A999]">Visit &amp; Call</h2>
            <div className="mt-4 flex gap-2.5 text-sm leading-relaxed text-[#E9E4D8]/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B3A999]" aria-hidden="true" />
              <span>
                {BUSINESS.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-directions-link"
                className="inline-flex items-center gap-1 text-[#FAF9F4] underline underline-offset-4"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" /> Directions
              </a>
              <a
                href={BUSINESS.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-review-link"
                className="inline-flex items-center gap-1 text-[#FAF9F4] underline underline-offset-4"
              >
                <Star className="h-3.5 w-3.5" aria-hidden="true" /> Leave a Review
              </a>
            </div>
            <a
              href={BUSINESS.phoneHref}
              data-testid="footer-phone-link"
              className="mt-4 flex items-center gap-2 text-sm text-[#E9E4D8]/90 hover:text-white"
            >
              <Phone className="h-4 w-4 text-[#B3A999]" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              data-testid="footer-email-link"
              className="mt-2.5 flex items-start gap-2 break-all text-sm text-[#E9E4D8]/90 hover:text-white"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B3A999]" aria-hidden="true" />
              {BUSINESS.email}
            </a>
          </address>
        </div>

        <div className="flex flex-col gap-2 pt-3 text-xs text-[#E9E4D8]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 font-semibold text-[#FAF9F4] hover:underline"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
