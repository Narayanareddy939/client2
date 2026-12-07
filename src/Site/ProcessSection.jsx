import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "../data/site";

export default function ProcessSection() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="process"
      data-testid="process-section"
      className="bg-[#FAF9F4] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#755B45] sm:text-xs">
            How We Work
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#262D27] sm:text-4xl lg:text-5xl">
            Our 7-Step Polishing Process
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#262D27]/80 sm:text-base">
            Every floor follows a clear sequence from inspection to final walkthrough.
          </p>
        </div>

        <div ref={containerRef} className="relative mx-auto mt-10 max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-5 top-6 w-0.5 bg-[#E9E4D8] sm:left-6"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: shouldReduceMotion ? 1 : scaleY, originY: 0 }}
            className="absolute bottom-6 left-5 top-6 w-0.5 bg-[#755B45] sm:left-6"
          />

          <ol className="space-y-4">
            {PROCESS_STEPS.map((item) => (
              <motion.li
                key={item.step}
                data-testid={`process-step-${item.step}`}
                initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.5, delay: (item.step - 1) * 0.035 }}
                className="process-step relative flex items-start gap-4 pl-14 sm:gap-5 sm:pl-16"
              >
                <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#755B45] bg-[#173D32] text-sm font-bold text-[#FAF9F4] sm:h-12 sm:w-12">
                  {item.step}
                </span>
                <div className="w-full rounded-2xl border border-[#E9E4D8] bg-white p-4 shadow-sm sm:p-5">
                  <h3 className="font-serif text-lg text-[#262D27] sm:text-xl">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#262D27]/80">{item.detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
