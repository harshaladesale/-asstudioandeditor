import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

const images = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
    "/images/gallery/pre-wedding/02.jpg",
  "/images/gallery/baby-kids/05.jpg",
  "/images/gallery/birthday/01.jpg",
  "/images/gallery/engagement/03.jpg",
  "/images/gallery/engagement/01.jpg",
];

function InstagramGallery() {
  return (
    <section className="bg-[#171717] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#b99a63]">
              Follow Our Stories
            </p>

            <h2 className="font-serif text-5xl sm:text-6xl">
              Life through our lens.
            </h2>
          </div>

          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-fit items-center gap-2 border-b border-white/30 pb-2 text-[10px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
          >
            <FaInstagram size={15} />
            Follow on Instagram
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
          {images.map((image, index) => (
            <motion.a
              key={image}
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="group relative aspect-square overflow-hidden"
            >
              <img
                src={image}
                alt={`Photography Instagram post ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 group-hover:bg-black/40">
                <FaInstagram
                  size={25}
                  className="scale-75 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InstagramGallery;