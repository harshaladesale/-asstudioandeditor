import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Intro from "../components/Intro";
import About1 from "../components/About1";
// import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import FeaturedStory from "../components/FeaturedStory";
import WhyChooseUs from "../components/WhyChooseUs";
// import Process from "../components/Process";
// import Packages from "../components/Packages";
import Testimonials from "../components/Testimonials";
import InstagramGallery from "../components/InstagramGallery";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
// import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Portfolio />

        <Intro />
        <About1 />
        {/* <Services /> */}
        <FeaturedStory />
        <WhyChooseUs />
        {/* <Process /> */}
        {/* <Packages /> */}
        <InstagramGallery />
        <FAQ />
        <CTA />
        <Testimonials />

        {/* <Contact /> */}
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default Home;
