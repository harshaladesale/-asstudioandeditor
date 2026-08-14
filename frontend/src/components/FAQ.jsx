import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faq } from "../data/faq";

function FAQ() {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="bg-[#faf9f6] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-14 text-center">
          <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-[#b99a63]">
            Frequently Asked Questions
          </p>

          <h2 className="font-serif text-6xl leading-[0.9] sm:text-7xl">
            Everything you
            <br />
            <span className="italic text-black/40">need to know.</span>
          </h2>
        </div>

        <div className="border-t border-black/10">
          {faq.map((item, index) => {
            const isOpen = active === index;

            return (
              <div key={item.question} className="border-b border-black/10">
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-5 py-6 text-left"
                >
                  <div className="flex items-start gap-5">
                    <span className="mt-1 text-[9px] tracking-[0.2em] text-[#b99a63]">
                      0{index + 1}
                    </span>

                    <span className="font-serif text-2xl text-[#171717] sm:text-3xl">
                      {item.question}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10"
                  >
                    <Plus size={15} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pl-10 text-sm leading-7 text-black/50 sm:pl-14">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;