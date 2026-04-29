// Tournament.jsx

import React, { useEffect, useState } from "react";
import "./index.css";

export default function Tournament() {

  const calculateTimeLeft = () => {

    const tournamentDate =
      new Date("May 30, 2026 18:00:00").getTime();

    const now = new Date().getTime();

    const difference = tournamentDate - now;

    let timeLeft = {};

    if (difference > 0) {

      timeLeft = {

        days: Math.floor(
          difference / (1000 * 60 * 60 * 24)
        ),

        hours: Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        ),

        minutes: Math.floor(
          (difference / (1000 * 60)) % 60
        ),

        seconds: Math.floor(
          (difference / 1000) % 60
        ),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] =
    useState(calculateTimeLeft());

  useEffect(() => {

    const timer = setInterval(() => {

      setTimeLeft(calculateTimeLeft());

    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return (

    <section className="tournament-section">

      <h1 className="tournament-title">
        GLOBAL <span>TOURNAMENT</span>
      </h1>

      <div className="tournament-card">

        <div className="left-content">

          <p className="live-text">
            LIVE ESPORTS EVENT
          </p>

          <h2>
            CYBER ARENA 2026
          </h2>

          <p className="desc">

            Battle against the world’s top gamers
            in the ultimate futuristic championship.

          </p>

          <div className="prize-box">

            <h3>PRIZE POOL</h3>

            <span>$1,000,000</span>

          </div>

          <button className="register-btn">
            REGISTER NOW
          </button>

        </div>

        {/* RIGHT SIDE */}

        <div className="right-content">

          <h3 className="countdown-title">
            EVENT STARTS IN
          </h3>

          <div className="countdown">

            <div className="time-box">
              <h2>{timeLeft.days || 0}</h2>
              <p>DAYS</p>
            </div>

            <div className="time-box">
              <h2>{timeLeft.hours || 0}</h2>
              <p>HOURS</p>
            </div>

            <div className="time-box">
              <h2>{timeLeft.minutes || 0}</h2>
              <p>MINUTES</p>
            </div>

            <div className="time-box">
              <h2>{timeLeft.seconds || 0}</h2>
              <p>SECONDS</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}