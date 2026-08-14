import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { portfolio } from "../data/portfolio";

const categories = [
  "All",
  "Weddings",
  "Pre-Wedding",
  "Maternity",
  "Baby",
  "Portraits",
  "Events",
];

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredPortfolio = useMemo(() => {
    if (activeCategory === "All") return portfolio;

    return portfolio.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const currentIndex = selectedImage
    ? filteredPortfolio.findIndex(
        (item) => item.id === selectedImage.id
      )
    : -1;

  const nextImage = () => {
    const nextIndex =
      currentIndex === filteredPortfolio.length - 1
        ? 0
        : currentIndex + 1;

    setSelectedImage(filteredPortfolio[nextIndex]);
  };

  const previousImage = () => {
    const previousIndex =
      currentIndex <= 0
        ? filteredPortfolio.length - 1
        : currentIndex - 1;

    setSelectedImage(filteredPortfolio[previousIndex]);
  };

  return (
    <section
      id="portfolio"
      className="bg-[#faf9f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        
        {/* Heading */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
              Our Portfolio
            </p>

            <h2 className="text-6xl font-medium leading-[0.9] sm:text-7xl lg:text-8xl">
              Selected
              <br />
              <span className="italic text-black/45">Stories.</span>
            </h2>
          </div>

          {/* Categories */}
          <div className="flex max-w-xl flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`border px-4 py-2 text-[9px] uppercase tracking-[0.18em] transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-black/15 text-black/55 hover:border-black/40 hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <motion.div
          layout
          className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {filteredPortfolio.map((item, index) => (
            <motion.button
              layout
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.05,
              }}
              onClick={() => setSelectedImage(item)}
              className="group relative mb-5 block w-full overflow-hidden text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/35" />

              <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-[9px] uppercase tracking-[0.25em] text-white/70">
                  {item.category}
                </p>

                <p className="mt-1 font-serif text-2xl text-white">
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5 sm:p-10"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black sm:right-8 sm:top-8"
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>

            {/* Previous */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                previousImage();
              }}
              className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black sm:left-8"
              aria-label="Previous image"
            >
              <ArrowLeft size={18} />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-6xl"
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[82vh] max-w-full object-contain"
              />

              <div className="mt-4">
                <p className="text-[9px] uppercase tracking-[0.25em] text-white/50">
                  {selectedImage.category}
                </p>

                <p className="mt-1 font-serif text-3xl text-white">
                  {selectedImage.title}
                </p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black sm:right-8"
              aria-label="Next image"
            >
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Portfolio;