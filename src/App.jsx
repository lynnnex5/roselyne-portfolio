
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./components/home";
import AboutProfile from "./pages/About";
import Services from "./pages/services";
import Contact from "./pages/Contact";

import "./App.css";

/* Placeholder for pages that are not built yet */
function PagePlaceholder({ title }) {
  return (
    <main className="rp-page-placeholder">
      <div className="rp-placeholder-content">
        <span className="rp-placeholder-label">
          PORTFOLIO / COMING SOON
        </span>

        <h1>{title}</h1>

        <p>
          This page is currently being designed and developed.
          Check back soon to see what's coming.
        </p>

        <a href="/" className="rp-placeholder-link">
          ← BACK TO HOME
        </a>
      </div>
    </main>
  );
}

/* Main application */
export default function App() {
  return (
    <BrowserRouter>
      <div className="rp-app">
        <Navbar />

        <Routes>
          {/* Home page */}
          <Route path="/" element={<Home />} />

          {/* Actual About page */}
          <Route path="/about" element={<AboutProfile />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/projects"
            element={<PagePlaceholder title="Projects" />}
          />

          <Route
            path="/testimonials"
            element={<PagePlaceholder title="Testimonials" />}
          />

          <Route
            path="/contact"
            element={<PagePlaceholder title="Contact" />}
          />

          {/* Unknown URL */}
          <Route
            path="*"
            element={<PagePlaceholder title="Page Not Found" />}
          />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
