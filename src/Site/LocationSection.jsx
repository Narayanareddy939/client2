import { MapPin, Navigation, Star } from "lucide-react";
import { BUSINESS, MAPS_DIRECTIONS, MAPS_EMBED_URL, SERVICE_AREAS_NOTE } from "../data/site";
import { InstagramIcon } from "./Socialicons";

export default function LocationSection() {
  return (
    <section
      id="location"
      data-testid="location-section"
      className="border-t border-[#E9E4D8] bg-[#E9E4D8]/45 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E9E4D8] bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265] sm:text-xs">
                <span className="h-px w-8 bg-[#9B8265]" aria-hidden="true" />
                Visit &amp; Service Location
              </p>
              <h2 className="mt-3 font-serif text-3xl text-[#262D27] sm:text-4xl">
                Our Location in Hyderabad
              </h2>

              <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#E9E4D8] bg-[#FAF9F4] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9B8265]" aria-hidden="true" />
                <address className="not-italic text-sm leading-relaxed text-[#262D27]" data-testid="location-address">
                  <strong className="block font-semibold text-[#242729]">{BUSINESS.name}</strong>
                  {BUSINESS.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#262D27]/80 sm:text-sm">
                {SERVICE_AREAS_NOTE}
              </p>
            </div>

            <div className="mt-6 grid gap-3">
              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="location-directions-link"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#242729] bg-white px-6 text-sm font-semibold text-[#242729] hover:bg-[#242729] hover:text-[#FAF9F4]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
              <a
                href={BUSINESS.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="location-review-link"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#B3A999] bg-[#FAF9F4] px-6 text-sm font-semibold text-[#262D27] hover:border-[#9B8265] hover:text-[#9B8265]"
              >
                <Star className="h-4 w-4" aria-hidden="true" />
                Leave a Google Review
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="location-instagram-link"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#B3A999] bg-[#FAF9F4] px-6 text-sm font-semibold text-[#262D27] hover:border-[#9B8265] hover:text-[#9B8265]"
              >
                <InstagramIcon className="h-4 w-4" />
                Instagram {BUSINESS.instagramHandle}
              </a>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E9E4D8] bg-white shadow-sm lg:col-span-7">
            <div className="relative min-h-[320px] flex-1 bg-[#E9E4D8]/60 sm:min-h-[380px]">
              <iframe
                title={`${BUSINESS.name} location map — Yousufguda, Hyderabad`}
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0 sm:min-h-[380px]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E9E4D8] bg-[#FAF9F4] px-5 py-3 text-xs text-[#262D27]/80">
              <span>If the map preview does not load on your network, open the route directly in Google Maps.</span>
              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#242729] underline underline-offset-4"
              >
                Open route in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
