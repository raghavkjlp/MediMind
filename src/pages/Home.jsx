import React from "react";
import doctorImg from "../assets/doctors.jpg";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-text">
          <h1>AI-Powered Pharmacy Management</h1>
          <p>
            MediMind is your intelligent assistant for pharmacy management. It uses AI to predict
            medicine demand, prevent wastage, alert about expiries, and automate stock rotation.
            Designed for both pharmaceutical companies and dispensaries, MediMind ensures every
            shelf is optimized and every medicine is available when needed.
          </p>
          <button className="cta-btn">Explore More</button>

        </div>
        <div className="hero-image">
          <img src={doctorImg} alt="Doctors" />
        </div>
      </section>
    </div>
  );
}

export default Home;
