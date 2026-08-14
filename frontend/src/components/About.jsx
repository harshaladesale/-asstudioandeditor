import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import heroImage from "/images/gallery/camera.png";

const photographerImage =
  "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1200&q=85";

function About() {
  return (
    <>
      <Navbar />

      {/* =====================================================
          TOP HERO
      ====================================================== */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden bg-[#171717] text-white">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Photography studio"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[#b99a63]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#d1b27a]">
                About The Studio
              </p>
            </div>

            <h1 className="text-7xl font-medium leading-[0.8] tracking-[-0.04em] sm:text-8xl lg:text-[120px]">
              Behind
              <br />
              <span className="font-serif italic text-white/50">
                the Lens.
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          ABOUT CONTENT
      ====================================================== */}
      <section
        id="about"
        className="relative overflow-hidden bg-[#f4f0e8] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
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

              {/* Decorative Frame */}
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
                Stories
                <br />
                <span className="italic text-[#8d806f]">
                  worth remembering.
                </span>
              </h2>

              <div className="mt-10 max-w-xl space-y-5 text-sm leading-7 text-black/60 sm:text-base">

                <p>
                  AS_STUDIO AND AS_EDITOR is a professional Photography &
                  Videography Studio based in Palghar, Maharashtra, providing
                  high-quality photography, cinematic videography, and
                  professional video editing services for weddings, events,
                  businesses, families, and special occasions.
                </p>

                <p>
                  From intimate portraits to grand celebrations, we focus on
                  the emotions, connections and details that make your story
                  uniquely yours.
                </p>

                <p>
                  We believe every special moment deserves to be captured
                  beautifully. Our team focuses on creating natural, emotional,
                  creative, and cinematic visuals that you can cherish for a
                  lifetime.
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

      {/* =====================================================
          STUDIO PHILOSOPHY
      ====================================================== */}
      <section className="bg-[#171717] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">

          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">

            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
                Our Philosophy
              </p>

              <h2 className="font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
                We don't just
                <br />
                <span className="italic text-white/40">
                  take photographs.
                </span>
              </h2>
            </div>

            <p className="max-w-3xl text-lg leading-8 text-white/50 sm:text-xl lg:text-2xl">
              We capture the emotions, people and little details that make
              every celebration unique — creating photographs and films that
              feel just as beautiful years from now as they did on the day.
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          LOCATION + MAP
      ====================================================== */}
      <section className="bg-[#f4f0e8] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">

          {/* Heading */}
          <div className="mb-12">

            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
              Find Us
            </p>

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

              <h2 className="text-6xl font-medium leading-[0.85] sm:text-7xl lg:text-8xl">
                Visit
                <br />
                <span className="font-serif italic text-black/35">
                  Our Studio.
                </span>
              </h2>

              <div className="max-w-md">
                <div className="flex items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[#b99a63]">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-black/35">
                      Studio Location
                    </p>

                    <p className="mt-2 text-sm leading-6 text-black/60">
                      Palghar, Maharashtra, India
                    </p>
                  </div>

                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Palghar,Maharashtra,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-3 border-b border-black/30 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em]"
                >
                  Get Directions

                  <Navigation
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>

            </div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] overflow-hidden border border-black/10 bg-white sm:h-[500px] lg:h-[600px]"
          >
            <iframe
              title="AS_STUDIO AND AS_EDITOR Location"
              src="https://www.google.com/maps?q=Palghar,Maharashtra,India&output=embed"
              className="h-full w-full border-0 grayscale-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Map Label */}
            <div className="absolute bottom-5 left-5 bg-[#171717] px-5 py-4 text-white shadow-xl sm:bottom-8 sm:left-8">

              <div className="flex items-center gap-3">
                <MapPin
                  size={16}
                  className="text-[#b99a63]"
                />

                <div>
                  <p className="text-[8px] uppercase tracking-[0.25em] text-white/40">
                    AS_STUDIO AND AS_EDITOR
                  </p>

                  <p className="mt-1 text-xs text-white/80">
                    Palghar, Maharashtra
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;