import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Experienced Photographer",
    description:
      "Years of experience capturing real moments with confidence and creativity.",
  },
  {
    number: "02",
    title: "Creative Storytelling",
    description:
      "Every gallery is thoughtfully created to tell a story rather than simply collect images.",
  },
  {
    number: "03",
    title: "Premium Quality",
    description:
      "Professional equipment, careful composition and high-quality editing.",
  },
  {
    number: "04",
    title: "Personalized Experience",
    description:
      "Every session is planned around your personality, preferences and vision.",
  },
  {
    number: "05",
    title: "Professional Editing",
    description:
      "Each selected image receives detailed professional color and finishing work.",
  },
  {
    number: "06",
    title: "Attention to Detail",
    description:
      "From the smallest expression to the atmosphere of the location, nothing is overlooked.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-[#faf9f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
              Why Choose Us
            </p>

            <h2 className="text-6xl font-medium leading-[0.9] sm:text-7xl lg:sticky lg:top-32 lg:text-8xl">
              More than
              <br />
              <span className="italic text-black/40">photographs.</span>
            </h2>
          </div>

          <div className="border-t border-black/10">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group grid gap-5 border-b border-black/10 py-8 sm:grid-cols-[70px_1fr_40px] sm:items-start"
              >
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#b99a63]">
                  {benefit.number}
                </span>

                <div>
                  <h3 className="font-serif text-3xl text-[#171717] sm:text-4xl">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-black/50">
                    {benefit.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="hidden text-black/30 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:block"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;