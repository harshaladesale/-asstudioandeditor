import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function FeaturedStory() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#171717]">
      <motion.img
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4 }}
        src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2200&q=90"
        alt="Featured wedding story"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      <div className="relative z-10 flex min-h-[80vh] items-end px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="max-w-3xl"
          >
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/60">
              Featured Story
            </p>

            <h2 className="font-serif text-5xl leading-[0.9] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              An intimate celebration
              <span className="italic text-white/60">
                {" "}
                filled with love.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/65">
              A collection of honest moments, quiet emotions and unforgettable
              memories captured during a beautiful celebration.
            </p>

            <a
              href="#portfolio"
              className="group mt-8 inline-flex items-center gap-3 border-b border-white/50 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
            >
              View Full Story
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedStory;