import { motion } from "framer-motion";
import { ArrowUpRight, Check, Star } from "lucide-react";
import { packageCategories } from "../data/packages";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Packages() {
  return (
    <>
      <Navbar />

      <main className="bg-[#f7f5f0] text-[#171717]">

        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="relative min-h-[72vh] overflow-hidden bg-[#171717] text-white">

          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="/images/packages/01.jpg"
              alt="Photography Packages"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/20" />

            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#171717] to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-[1440px] flex-col justify-end px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-7 flex items-center gap-4"
            >
              <span className="h-px w-12 bg-[#b99a63]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#d1b27a]">
                Investment
              </p>
            </motion.div>

            <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.15,
                  ease: "easeOut",
                }}
                className="max-w-5xl text-7xl font-medium leading-[0.8] tracking-[-0.04em] sm:text-8xl lg:text-[125px]"
              >
                Our
                <br />

                <span className="font-serif italic text-white/55">
                  Packages.
                </span>
              </motion.h1>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.35,
                }}
                className="max-w-md lg:pb-3"
              >
                <p className="text-sm leading-7 text-white/60 sm:text-base">
                  Carefully designed photography and videography packages
                  for pre-weddings, weddings and unforgettable celebrations.
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b99a63]" />

                  <span className="text-[9px] uppercase tracking-[0.3em] text-white/40">
                    Photography • Films • Memories
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =====================================================
            INTRO
        ====================================================== */}
        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">

            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
                Choose Your Experience
              </p>

              <h2 className="max-w-4xl text-5xl font-medium leading-[0.9] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
                Beautiful
                <br />

                <span className="font-serif italic text-black/35">
                  moments, preserved.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-black/45 lg:justify-self-end">
              From your first pre-wedding memories to the most important
              moments of your wedding day, choose a package that fits
              your story.
            </p>
          </div>
        </section>

        {/* =====================================================
            PACKAGE CATEGORIES
        ====================================================== */}
        <section className="px-5 pb-28 sm:px-8 lg:px-12 lg:pb-40">
          <div className="mx-auto max-w-[1440px]">

            <div className="space-y-32">

              {packageCategories.map((category, categoryIndex) => (
                <section key={category.id}>

                  {/* Category Header */}
                  <div className="mb-10 flex flex-col justify-between gap-6 border-b border-black/10 pb-8 sm:flex-row sm:items-end">

                    <div>
                      <div className="mb-5 flex items-center gap-4">
                        <span className="text-[10px] font-semibold tracking-[0.25em] text-[#b99a63]">
                          0{categoryIndex + 1}
                        </span>

                        <span className="h-px w-10 bg-[#b99a63]" />

                        <span className="text-[9px] uppercase tracking-[0.3em] text-black/35">
                          Collection
                        </span>
                      </div>

                      <h3 className="font-serif text-4xl leading-none sm:text-5xl lg:text-6xl">
                        {category.title}
                      </h3>
                    </div>

                    <p className="max-w-sm text-sm leading-6 text-black/40 sm:text-right">
                      {category.subtitle}
                    </p>
                  </div>

                  {/* =================================================
                      CATEGORY IMAGE
                  ================================================== */}
                  {/* <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      duration: 0.8,
                    }}
                    className="group relative mb-10 h-[280px] overflow-hidden sm:h-[400px] lg:h-[500px]"
                  >
                    <img
                      src={category.image}
                      alt={category.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/20 transition-all duration-700 group-hover:bg-black/30" />

                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />

                    <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-5 sm:bottom-10 sm:left-10 sm:right-10">

                      <div>
                        <p className="text-[9px] uppercase tracking-[0.3em] text-[#d1b27a]">
                          {category.title}
                        </p>

                        <p className="mt-2 font-serif text-2xl text-white sm:text-4xl">
                          Make your memories unforgettable.
                        </p>
                      </div>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-sm">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </motion.div> */}

                  {/* =================================================
                      PACKAGE CARDS
                  ================================================== */}
                  <div className="grid gap-5 lg:grid-cols-3">

                    {category.packages.map((pkg, index) => {

                      const isPremium = pkg.name === "Premium";

                      return (
                        <motion.article
                          key={pkg.name}
                          initial={{
                            opacity: 0,
                            y: 35,
                          }}
                          whileInView={{
                            opacity: 1,
                            y: 0,
                          }}
                          viewport={{
                            once: true,
                            amount: 0.15,
                          }}
                          transition={{
                            duration: 0.65,
                            delay: index * 0.1,
                          }}
                          className={`group relative flex flex-col overflow-hidden border transition-all duration-500 ${
                            isPremium
                              ? "border-[#b99a63] bg-[#171717] text-white shadow-2xl lg:-translate-y-3"
                              : "border-black/10 bg-white hover:-translate-y-2 hover:shadow-xl"
                          }`}
                        >

                          {/* Premium Gold Line */}
                          {isPremium && (
                            <div className="absolute left-0 right-0 top-0 h-1 bg-[#b99a63]" />
                          )}

                          {/* Most Popular */}
                          {isPremium && (
                            <div className="absolute right-0 top-0 flex items-center gap-2 bg-[#b99a63] px-4 py-2.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-black">
                              <Star
                                size={11}
                                fill="currentColor"
                              />
                              Most Popular
                            </div>
                          )}

                          <div className="flex flex-1 flex-col p-7 sm:p-9">

                            {/* Package Name */}
                            <div>
                              <p
                                className={`text-[9px] font-semibold uppercase tracking-[0.28em] ${
                                  isPremium
                                    ? "text-[#b99a63]"
                                    : "text-black/35"
                                }`}
                              >
                                {pkg.name} Package
                              </p>

                              {/* Price */}
                              <h4 className="mt-5 font-serif text-4xl leading-none sm:text-5xl">
                                {pkg.price}
                              </h4>
                            </div>

                            {/* Divider */}
                            <div
                              className={`my-8 h-px ${
                                isPremium
                                  ? "bg-white/10"
                                  : "bg-black/10"
                              }`}
                            />

                            {/* Features Heading */}
                            <p
                              className={`mb-5 text-[9px] font-semibold uppercase tracking-[0.25em] ${
                                isPremium
                                  ? "text-white/35"
                                  : "text-black/35"
                              }`}
                            >
                              Package Includes
                            </p>

                            {/* Features */}
                            <ul className="flex-1 space-y-4">

                              {pkg.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-3"
                                >
                                  <span
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                      isPremium
                                        ? "bg-[#b99a63]/15"
                                        : "bg-[#b99a63]/10"
                                    }`}
                                  >
                                    <Check
                                      size={11}
                                      className="text-[#b99a63]"
                                    />
                                  </span>

                                  <span
                                    className={`text-sm leading-5 ${
                                      isPremium
                                        ? "text-white/65"
                                        : "text-black/60"
                                    }`}
                                  >
                                    {feature}
                                  </span>
                                </li>
                              ))}

                            </ul>

                            {/* Note */}
                            {pkg.note && (
                              <div
                                className={`mt-8 border-l-2 border-[#b99a63] pl-4 text-xs leading-6 ${
                                  isPremium
                                    ? "text-white/45"
                                    : "text-black/40"
                                }`}
                              >
                                <span className="font-semibold">
                                  Note:
                                </span>{" "}
                                {pkg.note}
                              </div>
                            )}

                            {/* CTA */}
                            <div className="mt-9">
                              <a
                                href="#contact"
                                className={`group/btn flex w-full items-center justify-between px-5 py-4 text-[9px] font-semibold uppercase tracking-[0.2em] transition-all duration-500 ${
                                  isPremium
                                    ? "bg-white text-black hover:bg-[#b99a63]"
                                    : "bg-[#171717] text-white hover:bg-[#b99a63] hover:text-black"
                                }`}
                              >
                                Enquire Now

                                <ArrowUpRight
                                  size={15}
                                  className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                                />
                              </a>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>

            {/* =====================================================
                CUSTOM PACKAGE CTA
            ====================================================== */}
            <motion.section
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="relative mt-32 overflow-hidden bg-[#171717] text-white"
            >
              <div className="absolute inset-0">
                <img
                  src="/images/packages/01.jpg"
                  alt="Custom photography"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/70" />

                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
              </div>

              <div className="relative z-10 px-7 py-14 sm:px-12 sm:py-16 lg:px-20 lg:py-20">

                <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
                  Custom Packages
                </p>

                <h3 className="max-w-4xl font-serif text-4xl leading-[0.95] sm:text-5xl lg:text-7xl">
                  Need something
                  <br />

                  <span className="italic text-white/45">
                    different?
                  </span>
                </h3>

                <p className="mt-7 max-w-xl text-sm leading-7 text-white/45">
                  Customized packages are also available based on your
                  photography and videography requirements.
                </p>

                <a
                  href="#contact"
                  className="group mt-9 flex w-fit items-center gap-4 border border-white/30 px-7 py-4 text-[9px] font-semibold uppercase tracking-[0.2em] transition-all duration-500 hover:bg-white hover:text-black"
                >
                  Discuss Your Requirements

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>
            </motion.section>

            {/* =====================================================
                BOTTOM NOTE
            ====================================================== */}
            <div className="mt-16 border-t border-black/10 pt-8 text-center">

              <p className="text-[10px] uppercase tracking-[0.2em] text-black/35">
                DM for paid shoots, reels and editing
              </p>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-black/40">
                Customized packages are also available based on your
                photography and videography requirements.
              </p>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Packages;