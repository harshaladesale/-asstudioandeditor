import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { services } from "../data/services";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Services() {
  return (
    <>
      <Navbar />

      <main className="bg-[#f8f5ef] text-[#171717]">

        {/* ================= HERO ================= */}
        {/* <section className="relative overflow-hidden bg-[#f1dfc8] px-5 pb-20 pt-36 sm:px-8 lg:px-12 lg:pb-28">
          
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#e7a98b]/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#9eb8a8]/30 blur-3xl" />

          <div className="relative mx-auto max-w-[1440px]">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 text-[10px] font-bold uppercase tracking-[0.35em] text-[#a36b48]"
            >
              What We Capture
            </motion.p>

            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-5xl text-6xl font-bold leading-[0.88] tracking-[-0.04em] sm:text-7xl lg:text-[105px]"
              >
                Stories
                <br />
                <span className="font-serif italic text-[#8b6f61]">
                  Worth Remembering.
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="max-w-md"
              >
                <p className="text-sm leading-7 text-black/60 sm:text-base">
                  From weddings and babies to maternity, birthdays,
                  corporate events and commercial productions, we capture
                  every beautiful chapter of your story.
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#b99a63]" />

                  <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-black/40">
                    Photography • Films • Memories
                  </span>
                </div>
              </motion.div>

            </div>
          </div>
        </section> */}

        {/* ================= SERVICES ================= */}
        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

          <div className="mx-auto max-w-[1440px]">

            {/* Heading */}
            <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

              <div>
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#b99a63]">
                  Explore
                </p>

                <h2 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                  Our Services
                  <span className="font-serif italic text-black/30">
                    .
                  </span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-6 text-black/45">
                Choose a service to explore our complete collection of
                photographs and cinematic work.
              </p>

            </div>

            {/* ================= IMAGE GRID ================= */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {services.map((service, index) => (

                <motion.div
                  key={service.slug}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.1,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: (index % 3) * 0.08,
                  }}
                >

                  <Link
                    to={`/gallery?service=${service.slug}`}
                    className="group relative block overflow-hidden rounded-2xl bg-black"
                  >

                    {/* Image */}
                    <div className="relative aspect-[4/5] overflow-hidden">

                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />

                      {/* Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                      {/* Hover colour */}
                      <div className="absolute inset-0 bg-[#d49a78]/0 transition duration-500 group-hover:bg-[#d49a78]/10" />

                    </div>

                    {/* Number */}
                    <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-[9px] font-bold text-white backdrop-blur-md">
                      {service.number}
                    </div>

                    {/* Arrow */}
                    <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#d8ae7d]">
                      <ArrowUpRight size={17} />
                    </div>

                    {/* Text */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">

                      <p className="mb-2 text-[8px] font-bold uppercase tracking-[0.3em] text-white/60">
                        Photography & Films
                      </p>

                      <h3 className="max-w-sm font-serif text-3xl leading-tight text-white sm:text-4xl">
                        {service.title}
                      </h3>

                      <div className="mt-4 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white/70 transition-transform duration-500 group-hover:translate-x-2">
                        View Gallery
                        <ArrowUpRight size={13} />
                      </div>

                    </div>

                  </Link>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* ================= CTA ================= */}
        <section className="bg-[#22201d] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">

          <div className="mx-auto max-w-[1000px] text-center">

            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.35em] text-[#d2ad72]">
              Have Something Special In Mind?
            </p>

            <h2 className="font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-8xl">
              Let's create
              <br />
              <span className="italic text-white/40">
                something beautiful.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/45">
              Don't see exactly what you're looking for?
              Contact us and we'll create a customized photography
              or videography experience for you.
            </p>

            <Link
              to="/contact"
              className="group mx-auto mt-9 flex w-fit items-center gap-3 bg-white px-7 py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-black transition-all hover:bg-[#d5b17a]"
            >
              Discuss Your Project

              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Services;