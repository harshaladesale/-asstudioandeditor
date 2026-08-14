import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/", type: "route" },
  { name: "About", href: "/about", type: "route" },
  { name: "Services", href: "/services", type: "route" },
  { name: "Gallery", href: "/gallery", type: "route" },
  // { name: "Portfolio", href: "#portfolio", type: "anchor" },
  { name: "Packages", href: "/packages", type: "route" },
  // { name: "Testimonials", href: "#testimonials", type: "anchor" },
  { name: "Contact", href: "/contact", type: "route" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#171717]/95 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

        {/* ================= LOGO ================= */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <div className="flex h-15 w-15 items-center justify-center rounded-full bg-white p-1.5 shadow-lg">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full">
              <img
                src="/images/logo.png"
                alt="ASStudio Photography Logo"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
          </div>

          <div className="hidden sm:block">
            <p className="font-serif text-xl leading-none tracking-wide text-white/70 font-black">
              ASSTUDIO PHOTOGRAPHY
            </p>

            <p className="mt-1 text-[8px] tracking-[0.35em] text-white/60 font-black">
              STORIES • EMOTIONS • MEMORIES
            </p>
          </div>
        </Link>

        {/* ================= DESKTOP NAVIGATION ================= */}
        <div className="hidden items-center gap-7  lg:flex ">
          {navItems.map((item) =>
            item.type === "route" ? (
              <Link
                key={item.name}
                to={item.href}
                className="relative text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-white"
              >
                {item.name}
              </Link>
            ) : (
              <a
                key={item.name}
                href={item.href}
                className="relative text-[11px] font-black uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-white"
              >
                {item.name}
              </a>
            )
          )}
        </div>

        {/* ================= DESKTOP CTA ================= */}
        <a
          href="#contact"
          className="hidden items-center gap-2 border border-white/40 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-black lg:flex"
        >
          Book a Session
          <ArrowUpRight size={14} />
        </a>

        {/* ================= MOBILE BUTTON ================= */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "100vh",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.4,
            }}
            className="absolute left-0 top-0 h-screen w-full overflow-hidden bg-[#171717]"
          >
            <div className="flex h-full flex-col justify-center px-8">
              <div className="space-y-5">
                {navItems.map((item, index) =>
                  item.type === "route" ? (
                    <motion.div
                      key={item.name}
                      initial={{
                        opacity: 0,
                        x: -30,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: index * 0.06,
                      }}
                    >
                      <Link
                        to={item.href}
                        onClick={closeMenu}
                        className="block font-serif text-4xl text-white transition-colors hover:text-white/60"
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={item.name}
                      initial={{
                        opacity: 0,
                        x: -30,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: index * 0.06,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="block font-serif text-4xl text-white transition-colors hover:text-white/60"
                      >
                        {item.name}
                      </a>
                    </motion.div>
                  )
                )}
              </div>

              {/* Mobile CTA */}
              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-10 inline-flex w-fit items-center gap-2 border border-white/40 px-6 py-4 text-xs uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-black"
              >
                Book a Session
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
