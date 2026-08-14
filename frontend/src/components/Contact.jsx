import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Clock,
  Navigation,
} from "lucide-react";
import { siteConfig } from "../data/config";
import { FaInstagram } from "react-icons/fa";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    location: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!form.service) {
      newErrors.service = "Please select a service.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);

    setForm({
      name: "",
      phone: "",
      email: "",
      service: "",
      date: "",
      location: "",
      message: "",
    });

    setErrors({});
  };

  const inputClass =
    "w-full border-b border-black/15 bg-transparent px-0 py-4 text-sm outline-none transition-colors placeholder:text-black/30 focus:border-black";

  return (
    <>
      <Navbar />

      {/* =====================================================
          CONTACT HERO
      ====================================================== */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden bg-[#171717] text-white">

        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90"
            alt="Wedding photography"
            className="h-full w-full object-cover"
          />

          {/* Main Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Strong Black Top Shade */}
          {/* <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/95 via-black/70 to-transparent" /> */}

          {/* Bottom Gradient */}
          {/* <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#f4f0e8] via-black/40 to-transparent" /> */}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[#b99a63]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#d1b27a]">
                Get In Touch
              </p>
            </div>

            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">

              <h1 className="text-7xl font-medium leading-[0.8] tracking-[-0.04em] sm:text-8xl lg:text-[120px]">
                Let's
                <br />
                <span className="font-serif italic text-white/50">
                  Talk.
                </span>
              </h1>

              <p className="max-w-md text-sm leading-7 text-white/60 lg:pb-2">
                Have a photography project in mind? Tell us about your
                story and let's create something beautiful together.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          CONTACT SECTION
      ====================================================== */}
      <section
        id="contact"
        className="bg-[#f4f0e8] px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px]">

          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

            {/* =================================================
                CONTACT INFORMATION
            ================================================== */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-[#b99a63]">
                Start A Conversation
              </p>

              <h2 className="text-6xl font-medium leading-[0.9] sm:text-7xl lg:text-8xl">
                Let's talk
                <br />
                <span className="italic text-black/40">
                  about your story.
                </span>
              </h2>

              <p className="mt-8 max-w-md text-sm leading-7 text-black/55">
                Have a photography project in mind? Tell us a little
                about it and we'll get back to you with the next steps.
              </p>

              {/* Contact Details */}
              <div className="mt-12 space-y-7">

                {/* Phone */}
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 transition-colors group-hover:border-[#b99a63]">
                    <Phone size={16} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Phone
                    </p>

                    <p className="mt-1 text-sm">
                      {siteConfig.phone}
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 transition-colors group-hover:border-[#b99a63]">
                    <Mail size={16} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Email
                    </p>

                    <p className="mt-1 text-sm">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10">
                    <MapPin size={16} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Location
                    </p>

                    <p className="mt-1 text-sm">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10">
                    <Clock size={16} strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Working Hours
                    </p>

                    <p className="mt-1 text-sm">
                      {siteConfig.workingHours}
                    </p>
                  </div>
                </div>

                {/* Instagram */}
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-fit items-center gap-3 border-b border-black/20 pb-2 text-[9px] uppercase tracking-[0.2em]"
                >
                  <FaInstagram size={15} />

                  Instagram

                  <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.div>

            {/* =================================================
                CONTACT FORM
            ================================================== */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {submitted ? (
                <div className="flex min-h-[500px] flex-col items-center justify-center border border-black/10 bg-[#faf9f6] p-8 text-center">

                  <CheckCircle2
                    size={55}
                    strokeWidth={1}
                    className="text-[#b99a63]"
                  />

                  <h3 className="mt-7 font-serif text-5xl">
                    Thank You.
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-black/50">
                    Your enquiry has been received. We'll get back to you
                    shortly to discuss your photography requirements.
                  </p>

                  <button
                    onClick={resetForm}
                    className="mt-8 border-b border-black pb-2 text-[9px] uppercase tracking-[0.2em]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-[#faf9f6] p-6 shadow-sm sm:p-10 lg:p-12"
                >

                  <div className="mb-10">
                    <p className="text-[9px] uppercase tracking-[0.3em] text-[#b99a63]">
                      Enquiry Form
                    </p>

                    <h3 className="mt-3 font-serif text-4xl">
                      Tell us about your project.
                    </h3>
                  </div>

                  <div className="grid gap-x-8 sm:grid-cols-2">

                    {/* Name */}
                    <div>
                      <label className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                        Name *
                      </label>

                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={inputClass}
                      />

                      {errors.name && (
                        <p className="mt-2 text-xs text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="mt-6 sm:mt-0">
                      <label className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                        Phone *
                      </label>

                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                        className={inputClass}
                      />

                      {errors.phone && (
                        <p className="mt-2 text-xs text-red-500">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="mt-6">
                      <label className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                        Email *
                      </label>

                      <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Your email address"
                        className={inputClass}
                      />

                      {errors.email && (
                        <p className="mt-2 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Service */}
                    <div className="mt-6">
                      <label className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                        Photography Service *
                      </label>

                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select service</option>

                        <option value="Wedding Photography">
                          Wedding Photography
                        </option>

                        <option value="Wedding Cinematic Videography">
                          Wedding Cinematic Videography
                        </option>

                        <option value="Pre-Wedding Shoot">
                          Pre-Wedding Shoot
                        </option>

                        <option value="Engagement Photography">
                          Engagement Photography
                        </option>

                        <option value="Baby & Kids Photography">
                          Baby & Kids Photography
                        </option>

                        <option value="Maternity Photography">
                          Maternity Photography
                        </option>

                        <option value="Birthday Photography">
                          Birthday Photography
                        </option>

                        <option value="Event Photography">
                          Event Photography
                        </option>

                        <option value="Drone Photography & Videography">
                          Drone Photography & Videography
                        </option>

                        <option value="Product Photography">
                          Product Photography
                        </option>

                        <option value="Corporate Event Photography">
                          Corporate Event Photography
                        </option>

                        <option value="Housewarming Photography">
                          Housewarming Photography
                        </option>

                        <option value="Graduation Photography">
                          Graduation Photography
                        </option>

                        <option value="Car Delivery Shoot">
                          Car Delivery Shoot
                        </option>

                        <option value="Modeling Portfolio">
                          Modeling Portfolio
                        </option>

                        <option value="Commercial Photography & Videography">
                          Commercial Photography & Videography
                        </option>

                        <option value="Professional Photo & Video Editing">
                          Professional Photo & Video Editing
                        </option>
                      </select>

                      {errors.service && (
                        <p className="mt-2 text-xs text-red-500">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    {/* Date */}
                    <div className="mt-6">
                      <label className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                        Preferred Date
                      </label>

                      <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>

                    {/* Location */}
                    <div className="mt-6">
                      <label className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                        Location
                      </label>

                      <input
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="Event location"
                        className={inputClass}
                      />
                    </div>

                    {/* Message */}
                    <div className="mt-8 sm:col-span-2">
                      <label className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                        Message
                      </label>

                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Tell us about your photography requirements..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="group mt-10 flex w-full items-center justify-between bg-[#171717] px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-500 hover:bg-[#b99a63] hover:text-black"
                  >
                    Send Enquiry

                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MAP SECTION
      ====================================================== */}
      <section className="bg-[#171717] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1440px]">

          {/* Map Header */}
          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-12 bg-[#b99a63]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#b99a63]">
                  Find Us
                </p>
              </div>

              <h2 className="text-6xl font-medium leading-[0.85] sm:text-7xl lg:text-8xl">
                Come
                <br />
                <span className="font-serif italic text-white/40">
                  Say Hello.
                </span>
              </h2>
            </div>

            <div className="max-w-md lg:pb-2">
              <p className="text-sm leading-7 text-white/45">
                Visit us in Palghar, Maharashtra. We'd love to meet you
                and discuss your next photography or videography project.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <MapPin
                  size={15}
                  className="text-[#b99a63]"
                />

                <span className="text-[9px] uppercase tracking-[0.25em] text-white/50">
                  {siteConfig.location}
                </span>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] overflow-hidden border border-white/10 sm:h-[500px] lg:h-[600px]"
          >
            <iframe
              title="AS_STUDIO AND AS_EDITOR Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14296.963187538815!2d73.06318044662477!3d19.52885147863921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be775d886fc3b23%3A0x6febcce1233e63ac!2sAS_STUDIO%20AND%20AS_EDITOR!5e1!3m2!1sen!2sin!4v1786603047875!5m2!1sen!2sin"
              className="h-full w-full border-0 grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Map Information Card */}
            <div className="absolute bottom-5 left-5 bg-[#171717]/95 px-6 py-5 shadow-2xl backdrop-blur-md sm:bottom-8 sm:left-8">

              <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-[#b99a63]">
                AS_STUDIO AND AS_EDITOR
              </p>

              <p className="mt-2 text-sm text-white/80">
                {siteConfig.location}
              </p>

              <a
                href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14296.963187538815!2d73.06318044662477!3d19.52885147863921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be775d886fc3b23%3A0x6febcce1233e63ac!2sAS_STUDIO%20AND%20AS_EDITOR!5e1!3m2!1sen!2sin!4v1786603047875!5m2!1sen!2sin"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-2 border-b border-[#b99a63] pb-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-white"
              >
                Open in Google Maps

                <Navigation
                  size={12}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;