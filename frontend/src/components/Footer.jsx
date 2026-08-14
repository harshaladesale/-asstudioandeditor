import {
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "../data/config";
import { FaInstagram , FaFacebook,FaYoutube} from "react-icons/fa";

function Footer() {
  const services = [
    "Wedding Photography",
    "Pre-Wedding",
    "Maternity",
    "Baby Photography",
    "Portraits",
    "Events",
  ];

  return (
    <footer className="bg-[#171717] px-5 pb-6 pt-20 text-white sm:px-8 lg:px-12 lg:pt-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.8fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-block">
              <p className="font-serif text-4xl">
                {siteConfig.studioName}
              </p>

              <p className="mt-2 text-[8px] uppercase tracking-[0.35em] text-white/35">
                Stories • Emotions • Memories
              </p>
            </a>

            <p className="mt-7 max-w-sm text-sm leading-7 text-white/40">
              Creating timeless photographs that preserve your most
              meaningful moments.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 border-b border-white/30 pb-2 text-[9px] uppercase tracking-[0.2em]"
            >
              Start Your Story
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-6 text-[9px] uppercase tracking-[0.25em] text-white/30">
              Navigation
            </p>

            <div className="space-y-3">
              {[
                ["Home", "/home"],
                ["About", "/about"],
                ["Services", "/services"],
                ["Gallery", "/gallery"],
                ["Packages", "/packages"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="block w-fit text-sm text-white/55 transition-colors hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="mb-6 text-[9px] uppercase tracking-[0.25em] text-white/30">
              Services
            </p>

            <div className="space-y-3">
              {services.map((service) => (
                <a
                  key={service}
                  href="#services"
                  className="block w-fit text-sm text-white/55 transition-colors hover:text-white"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-6 text-[9px] uppercase tracking-[0.25em] text-white/30">
              Contact
            </p>

            <div className="space-y-4 text-sm text-white/55">
              <a
                href={`tel:${siteConfig.phone}`}
                className="block hover:text-white"
              >
                {siteConfig.phone}
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="block break-all hover:text-white"
              >
                {siteConfig.email}
              </a>

              <p>{siteConfig.location}</p>
            </div>

            <div className="mt-7 flex gap-2">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/50 transition-colors hover:border-white/40 hover:text-white"
              >
                <FaInstagram size={15} />
              </a>

              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/50 transition-colors hover:border-white/40 hover:text-white"
              >
                <FaFacebook size={15} />
              </a>

              <a
                href={siteConfig.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/50 transition-colors hover:border-white/40 hover:text-white"
              >
                <FaYoutube size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/10 pt-6">
          <div className="flex flex-col justify-between gap-3 text-[9px] uppercase tracking-[0.15em] text-white/25 sm:flex-row">
            <p>
              © 2026 {siteConfig.photographerName}. All Rights Reserved.
            </p>

            <p>
              Designed & Developed by <a className="text-white" href="https://localvocalizetechnology.tech/">Local Vocalize</a> 
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;