import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AboutUs from "./components/AboutUs";

import HomePage from "./pages/HomePage";
import TemplateLoginPage from "./pages/TemplateLoginPage";
import TemplatesPage from "./pages/TemplatesPage";
import ResumeFormPage from "./pages/ResumeFormPage";
import ThankYouPage from "./pages/ThankYouPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<TemplateLoginPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/resume-form" element={<ResumeFormPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
      </Routes>
      <AboutUs />
      <Footer />
    </Router>
  );
}

export default App;
