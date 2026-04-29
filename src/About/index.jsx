import React from "react";
import "./index.css";

export default function About() {

  return (

    <section className="about-section">


      <div className="about-left">

        <p className="about-top-text">
          ABOUT OUR COMMUNITY
        </p>

        <h1>
          ENTER THE <span>CYBER ARENA</span>
        </h1>

        <p className="about-desc">

          Join one of the world’s biggest futuristic
          gaming communities. Compete with elite players,
          stream live matches, participate in global
          tournaments, and experience next-level cyberpunk gaming.

        </p>

        <button className="about-btn">
          JOIN COMMUNITY
        </button>

      </div>

      <div className="about-right">

        <div className="stat-card">

          <h2>12M+</h2>

          <p>ACTIVE PLAYERS</p>

        </div>

        <div className="stat-card">

          <h2>850+</h2>

          <p>GLOBAL TOURNAMENTS</p>

        </div>

        <div className="stat-card">

          <h2>4.9★</h2>

          <p>COMMUNITY RATING</p>

        </div>

        <div className="stat-card">

          <h2>120+</h2>

          <p>LIVE STREAMERS</p>

        </div>

      </div>

    </section>
  );
}