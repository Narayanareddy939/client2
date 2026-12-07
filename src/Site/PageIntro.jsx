import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BUSINESS } from "../data/site";

export default function PageIntro({ title, image = "tex-carrara", crumb = title }) {
  return (
    <section className="relative isolate flex min-h-[190px] items-center overflow-hidden border-b border-[#E9E4D8] bg-[#E9E4D8] sm:min-h-[230px]">
      <img
        src={`/images/${image}.webp`}
        srcSet={`/images/${image}-sm.webp 720w, /images/${image}.webp 1600w`}
        sizes="100vw"
        width={1600}
        height={900}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-[#FAF9F4]/82" />
      <div className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9B8265]">{BUSINESS.name}</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight text-[#262D27] sm:text-5xl">{title}</h1>
        <nav className="mt-4 flex items-center gap-2 text-sm text-[#262D27]/80" aria-label="Breadcrumb">
          <Link to="/" className="font-medium hover:text-[#242729] hover:underline">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-[#9B8265]" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-[#242729]">
            {crumb}
          </span>
        </nav>
      </div>
    </section>
  );
}
