import React, { useState } from "react";
import "../App.css";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState("company"); // company or shop

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `${isLogin ? "Logging in" : "Registering"} as ${userType === "company" ? "Company" : "Shop"}`
    );
  };

  return (
    <section className="auth-section">
      <div className="auth-card">
        <h2>{isLogin ? "Welcome Back 👋" : "Create Your Account"}</h2>
        <p style={{ color: "#555", marginBottom: "1rem" }}>
          {isLogin
            ? "Login to access your MediMind dashboard."
            : "Register your company or shop to start using MediMind AI tools."}
        </p>

        {/* Toggle for user type (only during Register) */}
        {!isLogin && (
          <div className="user-type-toggle">
            <button
              className={userType === "company" ? "active" : ""}
              onClick={() => setUserType("company")}
            >
              🏢 Company
            </button>
            <button
              className={userType === "shop" ? "active" : ""}
              onClick={() => setUserType("shop")}
            >
              🏪 Shop
            </button>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder={
                  userType === "company" ? "Enter Company Name" : "Enter Shop Name"
                }
                required
              />
              <input type="text" placeholder="Owner / Manager Name" required />
            </>
          )}

          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />

          <button type="submit" className="auth-btn">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* Toggle link */}
        <p className="toggle-text">
          {isLogin ? "New to MediMind?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Create one" : " Login here"}
          </span>
        </p>
      </div>
    </section>
  );
};

export default Auth;
