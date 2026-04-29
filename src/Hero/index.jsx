import React from "react";
import "./index.css";

export default function Hero() {

  return (

    <section className="hero">

     

      <video
        autoPlay
        loop
        muted
        playsInline
        className="hero-video"
      >
        <source
          src="/v1.mp4"
          type="video/mp4"
        />
      </video>

      

      <div className="overlay"></div>

      <div className="hero-content">

        <p className="top-text">
          ENTER THE FUTURE OF GAMING
        </p>

        <h1>
          CYBERPUNK <span>GAMING</span> HUB
        </h1>

        <p className="hero-desc">

          Join the ultimate futuristic battlefield.
          Compete in tournaments, stream live matches,
          and dominate the cyber arena.

        </p>

        <div className="hero-buttons">

          <button className="play-btn">
            PLAY NOW
          </button>

          <button className="explore-btn">
            EXPLORE
          </button>

        </div>

      </div>

    </section>

  );
}