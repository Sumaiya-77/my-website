import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./pages/ScrollToTop";
import WhatsAppButton from "./pages/WhatsAppButton";

/* Main Pages */
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import About from "./pages/About";
import CheckOut from "./pages/CheckOut";
import Support from "./pages/Support";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Cancellation from "./pages/Cancellation";

/* Service Detail Pages */
import CareerAcceleration from "./pages/CareerAcceleration";
import LinkedInAuthority from "./pages/LinkedInAuthority";
import VideoEditing from "./pages/VideoEditing";
import DigitalMarketing from "./pages/DigitalMarketing";
import BrandIdentity from "./pages/BrandIdentity";
import WebExperiences from "./pages/WebExperiences";
import Refund from "./pages/Refund";

function App() {
  return (
    <Router>
      <ScrollToTop />

      <Header />

      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<About />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/support" element={<Support />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cancellation" element={<Cancellation />} />

        {/* Service Routes */}
        <Route path="/career-acceleration" element={<CareerAcceleration />} />
        <Route path="/linkedin-authority" element={<LinkedInAuthority />} />
        <Route path="/video-editing" element={<VideoEditing />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
        <Route path="/brand-identity" element={<BrandIdentity />} />
        <Route path="/web-experiences" element={<WebExperiences />} />
        <Route path="/refund" element={<Refund />} />
      </Routes>

      <WhatsAppButton />
      <Footer />
    </Router>
  );
}

export default App;