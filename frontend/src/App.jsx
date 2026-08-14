import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Gallery from "./pages/Gallery";
import Packages from "./components/Packages";
import WhatsapBtn from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <WhatsapBtn />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/packages" element={<Packages />} />
      </Routes>
    </>
  );
}

export default App;
