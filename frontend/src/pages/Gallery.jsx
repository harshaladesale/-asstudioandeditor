import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Play,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

import { gallery } from "../data/gallery";
import { services } from "../data/services";

function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedService = searchParams.get("service") || "all";

  const [selectedImage, setSelectedImage] = useState(null);

  const activeGallery =
    selectedService === "all"
      ? gallery
      : gallery.filter((item) => item.service === selectedService);

  /*
   * Check whether the gallery item is a video
   */
  const isVideo = (src) => {
    return /\.(mp4|webm|ogg|mov)$/i.test(src);
  };

  /*
   * Create one flat array so next/previous works
   * across both images and videos.
   */
  const allImages = activeGallery.flatMap((item) =>
    item.images.map((image) => ({
      image,
      title: item.title,
      service: item.service,
      type: isVideo(image) ? "video" : "image",
    })),
  );

  const openImage = (index) => {
    setSelectedImage(index);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    setSelectedImage((current) =>
      current === allImages.length - 1 ? 0 : current + 1,
    );
  };

  const previousImage = () => {
    setSelectedImage((current) =>
      current === 0 ? allImages.length - 1 : current - 1,
    );
  };

  /*
   * Keyboard navigation
   */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (selectedImage === null) return;

      if (event.key === "Escape") {
        closeImage();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, allImages.length]);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
      <Navbar />

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative min-h-[75vh] overflow-hidden bg-[#121212] text-white">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/gallery/baby-kids/03.jpg"
            alt="Photography Gallery"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/35" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20" />

          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#171717] via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-[1440px] flex-col justify-end px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-[#b99a63]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#d1b27a]">
              Selected Work
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease: "easeOut",
              }}
              className="max-w-5xl text-7xl font-medium leading-[0.8] tracking-[-0.04em] sm:text-8xl lg:text-[125px]"
            >
              The
              <br />
              <span className="font-serif italic text-white/60">
                Gallery.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.35,
              }}
              className="max-w-md lg:pb-3"
            >
              <p className="text-sm leading-7 text-white/65 sm:text-base">
                A collection of stories, celebrations, emotions and beautiful
                moments captured through our lens.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b99a63]" />

                <span className="text-[9px] uppercase tracking-[0.3em] text-white/40">
                  Photography • Films • Stories
                </span>
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1,
              duration: 1,
            }}
            className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
          >
            <span className="text-[8px] uppercase tracking-[0.35em] text-white/40">
              Explore
            </span>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-8 w-px bg-gradient-to-b from-[#b99a63] to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          FILTERS
      ====================================================== */}
      <section className="sticky top-0 z-30 border-b border-black/10 bg-[#faf9f6]/95 px-5 py-5 backdrop-blur-md sm:px-8 lg:px-12">
        <div className="scrollbar-hide mx-auto flex max-w-[1440px] gap-2 overflow-x-auto pb-1">

          <button
            onClick={() => setSearchParams({})}
            className={`shrink-0 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] transition-all ${
              selectedService === "all"
                ? "bg-[#171717] text-white"
                : "border border-black/10 text-black/50 hover:border-black/30 hover:text-black"
            }`}
          >
            All Work
          </button>

          {services.map((service) => (
            <button
              key={service.slug}
              onClick={() =>
                setSearchParams({
                  service: service.slug,
                })
              }
              className={`shrink-0 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] transition-all ${
                selectedService === service.slug
                  ? "bg-[#171717] text-white"
                  : "border border-black/10 text-black/50 hover:border-black/30 hover:text-black"
              }`}
            >
              {service.title}
            </button>
          ))}
        </div>
      </section>

      {/* =====================================================
          GALLERY
      ====================================================== */}
      <main className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1440px]">

          {activeGallery.map((category) => (
            <section
              key={category.service}
              className="mb-24 last:mb-0"
            >

              {/* Category Heading */}
              <div className="mb-8 flex items-end justify-between gap-5 border-b border-black/10 pb-5">

                <div>
                  <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-[#b99a63]">
                    Photography & Films
                  </p>

                  <h2 className="font-serif text-4xl sm:text-5xl">
                    {category.title}
                  </h2>
                </div>

                <Link
                  to="/contact"
                  className="group hidden items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] sm:flex"
                >
                  Enquire

                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>

              {/* Masonry Grid */}
              <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">

                {category.images.map((media, index) => {

                  const mediaIsVideo = isVideo(media);

                  const globalIndex = allImages.findIndex(
                    (item) =>
                      item.image === media &&
                      item.service === category.service,
                  );

                  return (
                    <motion.button
                      key={media}
                      onClick={() => openImage(globalIndex)}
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
                        amount: 0.1,
                      }}
                      transition={{
                        duration: 0.6,
                        delay: index * 0.05,
                      }}
                      className="group relative mb-4 block w-full overflow-hidden bg-[#171717] text-left"
                    >

                      {/* ===============================
                          VIDEO
                      ================================ */}
                      {mediaIsVideo ? (
                        <div className="relative">

                          <video
                            src={media}
                            muted
                            loop
                            autoPlay
                            playsInline
                            preload="metadata"
                            className="block h-auto max-h-[700px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />

                          {/* Video dark overlay */}
                          <div className="absolute inset-0 bg-black/10 transition-all duration-500 group-hover:bg-black/40" />

                          {/* Play Icon */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-black">
                              <Play
                                size={20}
                                fill="currentColor"
                                className="ml-1"
                              />
                            </span>
                          </div>

                          {/* VIDEO label */}
                          <div className="absolute left-4 top-4">
                            <span className="border border-white/20 bg-black/40 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                              Cinematic Film
                            </span>
                          </div>
                        </div>
                      ) : (

                        /* ===============================
                           IMAGE
                        ================================ */
                        <img
                          src={media}
                          alt={`${category.title} ${index + 1}`}
                          loading="lazy"
                          className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}

                      {/* Hover Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/25" />

                      {/* View Icon */}
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">

                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-xl">
                          {mediaIsVideo ? (
                            <Play
                              size={17}
                              fill="currentColor"
                              className="ml-0.5"
                            />
                          ) : (
                            <ArrowUpRight size={18} />
                          )}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* =====================================================
          CTA
      ====================================================== */}
      <section className="bg-[#171717] px-5 py-24 text-center text-white sm:px-8 lg:py-32">

        <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-[#b99a63]">
          Your Story
        </p>

        <h2 className="mx-auto max-w-4xl font-serif text-6xl leading-[0.9] sm:text-7xl lg:text-8xl">
          Ready to create
          <br />

          <span className="italic text-white/40">
            something beautiful?
          </span>
        </h2>

        <Link
          to="/contact"
          className="group mx-auto mt-10 flex w-fit items-center gap-3 border border-white/20 px-7 py-4 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-white hover:text-black"
        >
          Book Your Session

          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </section>

      <Footer />

      <WhatsAppButton />

      {/* =====================================================
          LIGHTBOX
      ====================================================== */}
      <AnimatePresence>
        {selectedImage !== null && allImages[selectedImage] && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5 sm:p-10"
            onClick={closeImage}
          >

            {/* Close */}
            <button
              onClick={closeImage}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
              aria-label="Close media"
            >
              <X size={20} />
            </button>

            {/* Previous */}
            <button
              onClick={(event) => {
                event.stopPropagation();
                previousImage();
              }}
              className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black sm:left-8"
              aria-label="Previous media"
            >
              <ArrowLeft size={18} />
            </button>

            {/* Next */}
            <button
              onClick={(event) => {
                event.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black sm:right-8"
              aria-label="Next media"
            >
              <ArrowRight size={18} />
            </button>

            {/* Media */}
            <motion.div
              initial={{
                scale: 0.95,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.95,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="relative flex max-h-[90vh] max-w-[90vw] flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >

              {/* VIDEO LIGHTBOX */}
              {allImages[selectedImage].type === "video" ? (
                <video
                  key={allImages[selectedImage].image}
                  src={allImages[selectedImage].image}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[78vh] max-w-[90vw] object-contain"
                />
              ) : (

                /* IMAGE LIGHTBOX */
                <img
                  src={allImages[selectedImage].image}
                  alt={allImages[selectedImage].title}
                  className="max-h-[78vh] max-w-[90vw] object-contain"
                />
              )}

              {/* Caption */}
              <div className="mt-5 text-center text-white">

                <p className="font-serif text-2xl">
                  {allImages[selectedImage].title}
                </p>

                <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-white/40">
                  {selectedImage + 1} / {allImages.length}
                </p>

                {allImages[selectedImage].type === "video" && (
                  <p className="mt-2 text-[8px] uppercase tracking-[0.3em] text-[#b99a63]">
                    Cinematic Film
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;