import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const heroImages = [
  "/images/gallery/engagement/01.jpg",
  "/images/gallery/baby-kids/02.jpg",
  "/images/gallery/maternity/01.jpg",
  "/images/gallery/engagement/04.jpg",
  "/images/gallery/baby-kids/03.jpg",
  "/images/gallery/baby-kids/04.jpg",
  "/images/gallery/graduation/01.jpg",
];

function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  // Change image every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden bg-[#171717]"
    >
      {/* =====================================================
          BACKGROUND SLIDESHOW
      ====================================================== */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={heroImages[currentImage]}
            src={heroImages[currentImage]}
            alt="Professional photography"
            initial={{
              opacity: 0,
              scale: 1.08,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 1.03,
            }}
            transition={{
              opacity: {
                duration: 1.2,
                ease: "easeInOut",
              },
              scale: {
                duration: 4,
                ease: "easeOut",
              },
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* =====================================================
          DARK OVERLAY
      ====================================================== */}

      <div className="absolute inset-0 bg-black/35" />

      {/* Cinematic gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

      {/* Left dark shade */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-5xl">
          {/* Small Label */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4,
              duration: 0.8,
            }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-white/70" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/80">
              Capturing Moments · Creating Memories
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.55,
              duration: 1,
            }}
            className="max-w-4xl text-6xl font-semibold leading-[0.9] tracking-[-0.03em] text-white sm:text-7xl md:text-8xl lg:text-[110px]"
          >
            Premium
            <br />
            <span className="font-serif italic text-white/80">
              Photography Studio
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.8,
              duration: 0.8,
            }}
            className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base"
          >
            Professional photography crafted with emotion, creativity and
            attention to every beautiful detail.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 1,
              duration: 0.8,
            }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-3 bg-white px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-black transition-all hover:bg-[#b99a63]"
            >
              View Our Work
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-black"
            >
              Book a Session
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          SLIDE INDICATORS
      ====================================================== */}

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`h-1 transition-all duration-500 ${
              currentImage === index ? "w-10 bg-white" : "w-4 bg-white/30"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* =====================================================
          SLIDE NUMBER
      ====================================================== */}

      <div className="absolute bottom-8 right-6 z-20 hidden text-white/60 md:block">
        <span className="font-serif text-2xl">
          {String(currentImage + 1).padStart(2, "0")}
        </span>

        <span className="mx-2 text-white/30">/</span>

        <span className="text-[10px] tracking-[0.2em]">
          {String(heroImages.length).padStart(2, "0")}
        </span>
      </div>

      {/* =====================================================
          SCROLL INDICATOR
      ====================================================== */}

      <motion.a
        href="#intro"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.5,
        }}
        className="absolute bottom-8 right-6 z-10 hidden items-center gap-3 text-white/70 md:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.3em]">
          Scroll to explore
        </span>

        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30">
          <ArrowDown size={14} />
        </span>
      </motion.a>
    </section>
  );
}

export default Hero;
