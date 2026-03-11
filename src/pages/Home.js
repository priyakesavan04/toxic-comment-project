import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {

  const features = [
    {
      title: "Real-time Analysis",
      description: "Instantly detect toxic comments",
      path: "/analyze",
    },
    {
      title: "Emotion Detection",
      description: "Analyze emotional behavior",
      path: "/emotion",
    },
    {
      title: "Behaviour Analysis",
      description: "Understand user intent in comments",
      path: "/behaviour",
    },
    {
      title: "Safe Rewriting",
      description: "Convert toxic text into polite message",
      path: "/rewrite",
    },
    {
      title: "Safe Command Coach",
      description: "Guide users to communicate respectfully",
      path: "/coach",
    },
    {
      title: "Analytics Dashboard",
      description: "View toxicity statistics and insights",
      path: "/dashboard",
    },
  ];

  return (
    <div className="home-container">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">ToxiGuard AI</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/analyze">Analyze</Link>
          <Link to="/emotion">Emotion</Link>
          <Link to="/behaviour">Behaviour</Link>
          <Link to="/rewrite">Safe Rewrite</Link>
          <Link to="/coach">Safe Coach</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <h1>
          Multilingual Context-Aware <br />
          <span>Toxic Comment Classification</span>
        </h1>

        <p>
          Detect toxic comments, analyze emotions, understand behaviour
          and promote healthy communication using Artificial Intelligence.
        </p>

        <div className="hero-buttons">

          <Link to="/analyze" className="btn primary">
            Start Analysis
          </Link>

          <Link to="/dashboard" className="btn secondary">
            View Dashboard
          </Link>

        </div>

      </section>

      {/* Platform Features */}
      <section className="features-section">

        <h2 className="features-title">
          Platform Features
        </h2>

        <div className="features-grid">

          {features.map((feature, index) => (
            <Link
              to={feature.path}
              key={index}
              className="feature-card"
            >
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </Link>
          ))}

        </div>

      </section>

    </div>
  );
}