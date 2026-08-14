import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";


const photographerImage =
  "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1200&q=85";

function About() {
  return (
   
    <section
      id="about"
      className="overflow-hidden bg-[#f4f0e8] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative overflow-hidden">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.8 }}
                src={photographerImage}
                alt="Professional photographer behind the lens"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="absolute -bottom-6 -right-3 hidden h-32 w-32 border border-[#b99a63]/60 sm:block lg:-right-10">
              <span className="absolute -left-5 -top-5 font-serif text-5xl text-[#b99a63]">
                01
              </span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
              Meet Your Photographer
            </p>

            <h2 className="max-w-2xl text-6xl font-medium leading-[0.9] text-[#171717] sm:text-7xl lg:text-8xl">
              Behind
              <br />
              <span className="italic text-[#8d806f]">the Lens.</span>
            </h2>

            <div className="mt-10 max-w-xl space-y-5 text-sm leading-7 text-black/60 sm:text-base">
              <p>
                AS_STUDIO AND AS_EDITOR is a professional Photography & Videography Studio based in Palghar, Maharashtra, providing high-quality photography, cinematic videography, and professional video editing services for weddings, events, businesses, families, and special occasions.
              </p>

              <p>
                From intimate portraits to grand celebrations, we focus on
                the emotions, connections and details that make your story
                uniquely yours.
              </p>

              <p>
                We believe every special moment deserves to be captured beautifully. Our team focuses on creating natural, emotional, creative, and cinematic visuals that you can cherish for a lifetime.
              </p>
            </div>

            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 border-b border-[#171717] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em]"
            >
              Let's Work Together

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>

  );
}

export default About;