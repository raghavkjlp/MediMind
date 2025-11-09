import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">🏥 PhysicianCare</div>
      <Navbar />
      <Link to="/auth" className="register-btn">Register</Link>
    </header>
  );
};

export default Header;
