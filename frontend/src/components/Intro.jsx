import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "500+", label: "Sessions Captured" },
  { value: "100+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "50K+", label: "Photos Delivered" },
];

function Intro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="intro"
      ref={ref}
      className="bg-[#faf9f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
              Your Moments. Our Art.
            </p>

            <h2 className="max-w-4xl text-5xl font-medium leading-[0.95] tracking-tight text-[#171717] sm:text-6xl md:text-7xl lg:text-8xl">
              Photography is more than
              <span className="italic text-[#8d806f]">
                {" "}
                taking pictures.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <p className="text-sm leading-7 text-black/60 sm:text-base">
              It's about preserving the feeling of a moment. The laughter,
              the connection, the quiet emotions and the people who make
              your story meaningful.
            </p>

            <p className="mt-5 text-sm leading-7 text-black/60 sm:text-base">
              We create timeless photographs that allow you to experience
              those moments again and again.
            </p>
          </motion.div>
        </div>

        <div className="mt-20 grid border-y border-black/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.3 + index * 0.1,
                duration: 0.6,
              }}
              className={`px-5 py-8 sm:px-8 lg:px-6 ${
                index !== 0 ? "lg:border-l lg:border-black/10" : ""
              }`}
            >
              <p className="font-serif text-4xl text-[#171717] sm:text-5xl">
                {stat.value}
              </p>

              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-black/45">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Intro;