import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaRobot } from "react-icons/fa";
import "../App.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="mobile-header">
        <div className="mobile-logo">
          <FaRobot className="robot-icon" /> MediMind
        </div>
        <button className="menu-toggle" onClick={toggleSidebar}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <FaRobot /> MediMind
        </div>
        <ul className="sidebar-links">
          <li>
            <Link
              to="/"
              className={location.pathname === "/" ? "active" : ""}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={location.pathname === "/about" ? "active" : ""}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={location.pathname === "/contact" ? "active" : ""}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              to="/auth"
              className={location.pathname === "/auth" ? "active" : ""}
              onClick={() => setIsOpen(false)}
            >
              Register
            </Link>
          </li>

          <hr />

          <li>
            <Link
              to="/company"
              className={location.pathname === "/company" ? "active" : ""}
              onClick={() => setIsOpen(false)}
            >
              Company Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/dispensary"
              className={location.pathname === "/dispensary" ? "active" : ""}
              onClick={() => setIsOpen(false)}
            >
              Dispensary Dashboard
            </Link>
          </li>
        </ul>
      </aside>
    </>
  );
}

export default Navbar;
