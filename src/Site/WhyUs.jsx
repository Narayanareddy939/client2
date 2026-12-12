import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock3, Gem, Layers3, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { BENEFITS, BUSINESS, MARBLE_SERVICES } from "../data/site";

const ICONS = [Layers3, Gem, Clock3, MessageSquare];

export default function WhyUs() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" data-testid="why-us-section" className="border-y border-[#E9E4D8] bg-white">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <div className="relative min-h-[300px] overflow-hidden bg-[#E9E4D8] sm:min-h-[420px] lg:min-h-[540px]">
          <img
            src="/images/lobby-gold.webp"
            srcSet="/images/lobby-gold-sm.webp 720w, /images/lobby-gold.webp 1600w"
            sizes="(max-width: 1023px) 100vw, 50vw"
            width={1600}
            height={1200}
            alt="Illustrative polished marble staircase and lobby interior"
            loading="lazy"
            decoding="async"
            className="about-photo h-full w-full object-cover"
          />
          <span className="absolute bottom-4 left-4 rounded-full bg-[#242729]/90 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF9F4]">
            Illustrative stone interior
          </span>
        </div>

        <div className="flex flex-col justify-center bg-[#FAF9F4] px-5 py-12 sm:px-8 sm:py-14 lg:px-10 xl:px-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B8265] sm:text-xs">
            About Us
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.1] text-[#262D27] sm:text-4xl lg:text-5xl">
            {BUSINESS.name}
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#262D27]/85 sm:text-base">
            Based in Yousufguda, Hyderabad, we polish, grind, clean, and restore marble, granite, Kota stone,
            and mosaic floors across residential and commercial spaces.
          </p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55 }}
            className="proof-grid mt-6 grid grid-cols-3 gap-2.5"
          >
            <div className="rounded-xl border border-[#E9E4D8] bg-white p-3 text-center">
              <p className="text-xs font-bold text-[#242729]">Yousufguda</p>
              <p className="mt-0.5 text-[11px] text-[#262D27]/75">Hyderabad</p>
            </div>
            <div className="rounded-xl border border-[#E9E4D8] bg-white p-3 text-center">
              <p className="text-xs font-bold text-[#242729]">{MARBLE_SERVICES.length} Services</p>
              <p className="mt-0.5 text-[11px] text-[#262D27]/75">Stone &amp; Floor Care</p>
            </div>
            <div className="rounded-xl border border-[#E9E4D8] bg-white p-3 text-center">
              <a href={BUSINESS.phoneHref} className="text-xs font-bold text-[#242729] hover:underline">
                {BUSINESS.phoneDisplay}
              </a>
              <p className="mt-0.5 text-[11px] text-[#262D27]/75">Direct Phone</p>
            </div>
          </motion.div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {BENEFITS.map(({ title, text }, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.div
                  key={title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="benefit-card rounded-xl border border-[#E9E4D8] bg-white p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#242729]">
                    <Icon className="h-4 w-4 shrink-0 text-[#9B8265]" aria-hidden="true" />
                    <span>{title}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#262D27]/80">{text}</p>
                </motion.div>
              );
            })}
          </div>

          <Link
            to="/about"
            className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#242729] px-6 text-sm font-semibold text-[#FAF9F4] hover:bg-[#181A1C]"
          >
            More About Us <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
