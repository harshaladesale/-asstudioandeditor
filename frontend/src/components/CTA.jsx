import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function CTA() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-[#171717]">
      <img
        src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90"
        alt="Beautiful wedding photography"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/55" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

      <div className="relative z-10 flex min-h-[70vh] items-center justify-center px-5 py-20 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-4xl"
        >
          <p className="mb-6 text-[10px] uppercase tracking-[0.35em] text-white/60">
            Let's Create Together
          </p>

          <h2 className="font-serif text-6xl leading-[0.85] text-white sm:text-7xl md:text-8xl lg:text-[110px]">
            Let's Create
            <br />
            <span className="italic text-white/60">Something Beautiful.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-white/60">
            Your memories deserve more than ordinary photographs. Let's turn
            your moments into stories you'll treasure forever.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-white px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-black"
            >
              Book a Session
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border border-white/40 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
            >
              WhatsApp Us
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;