import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import CompanyDashboard from "./pages/CompanyDashboard";
import DispensaryDashboard from "./pages/DispensaryDashboard";

import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/company" element={<CompanyDashboard />} />
          <Route path="/dispensary" element={<DispensaryDashboard />} />
        </Routes>
        <Footer />
      </main>
    </Router>
  );
}

export default App;
