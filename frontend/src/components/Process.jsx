import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Get in Touch",
    description:
      "Tell us about your event, your vision and the moments you want captured.",
  },
  {
    number: "02",
    title: "Plan Your Session",
    description:
      "We discuss locations, timelines, concepts and everything needed for the shoot.",
  },
  {
    number: "03",
    title: "Photography Day",
    description:
      "Relax, enjoy the experience and let us document the moments naturally.",
  },
  {
    number: "04",
    title: "Professional Editing",
    description:
      "Your photographs are carefully selected, edited and professionally finished.",
  },
  {
    number: "05",
    title: "Receive Your Memories",
    description:
      "Your final photographs are delivered through a beautiful online gallery.",
  },
];

function Process() {
  return (
    <section className="bg-[#171717] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
            How It Works
          </p>

          <h2 className="max-w-3xl text-6xl font-medium leading-[0.9] sm:text-7xl lg:text-8xl">
            From your idea
            <br />
            <span className="italic text-white/45">to your memories.</span>
          </h2>
        </div>

        {/* Desktop */}
        <div className="hidden border-t border-white/15 lg:grid lg:grid-cols-5">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`min-h-[300px] border-white/15 p-7 ${
                index !== 0 ? "border-l" : ""
              }`}
            >
              <span className="text-[10px] tracking-[0.2em] text-[#b99a63]">
                {step.number}
              </span>

              <h3 className="mt-20 font-serif text-3xl">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-6 text-white/45">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile / Tablet */}
        <div className="border-t border-white/15 lg:hidden">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="grid grid-cols-[55px_1fr] gap-5 border-b border-white/15 py-8"
            >
              <span className="text-[10px] tracking-[0.2em] text-[#b99a63]">
                {step.number}
              </span>

              <div>
                <h3 className="font-serif text-3xl">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/45">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;