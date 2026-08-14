import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "../data/testimonials";

function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((current) =>
      current === testimonials.length - 1 ? 0 : current + 1
    );
  };

  const previous = () => {
    setActive((current) =>
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  const testimonial = testimonials[active];

  return (
    <section
      id="testimonials"
      className="bg-[#faf9f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 text-center">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
            Kind Words
          </p>

          <h2 className="text-6xl font-medium leading-[0.9] sm:text-7xl lg:text-8xl">
            From our
            <br />
            <span className="italic text-black/40">clients.</span>
          </h2>
        </div>

        <div className="relative overflow-hidden border-y border-black/10 px-5 py-14 sm:px-12 sm:py-20">
          <Quote
            size={45}
            strokeWidth={1}
            className="absolute left-5 top-8 text-[#b99a63]/30 sm:left-12"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="font-serif text-3xl leading-tight text-[#171717] sm:text-4xl md:text-5xl">
                “{testimonial.review}”
              </p>

              <div className="mt-10">
                <p className="text-sm font-medium">
                  {testimonial.name}
                </p>

                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-black/40">
                  {testimonial.type}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 flex justify-center gap-3">
            <button
              onClick={previous}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 transition-all hover:bg-[#171717] hover:text-white"
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              onClick={next}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 transition-all hover:bg-[#171717] hover:text-white"
              aria-label="Next testimonial"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="mt-6 text-center text-[9px] tracking-[0.2em] text-black/30">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(testimonials.length).padStart(2, "0")}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;