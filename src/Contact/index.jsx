import React from "react";
import "./index.css";

export default function Contact() {

  return (

    <section className="contact-section">

      <h1 className="contact-title">
        CONTACT <span>US</span>
      </h1>

      <div className="contact-container">

        <div className="contact-left">

          <p className="contact-top-text">
            JOIN THE FUTURE OF GAMING
          </p>

          <h2>
            LET’S BUILD THE NEXT
            <span> CYBER ARENA</span>
          </h2>

          <p className="contact-desc">

            Connect with our esports community,
            participate in tournaments,
            collaborate with streamers,
            and experience futuristic gaming like never before.

          </p>

          <div className="contact-info">

            <div className="info-box">
              <h3>Email</h3>
              <p>gamexofficial@gmail.com</p>
            </div>

            <div className="info-box">
              <h3>Discord</h3>
              <p>discord.gg/gamex</p>
            </div>

            <div className="info-box">
              <h3>Location</h3>
              <p>Cyber City • Neo Tokyo</p>
            </div>

          </div>

        </div>

        <div className="contact-right">

          <form>

            <input
              type="text"
              placeholder="Enter Your Name"
            />

            <input
              type="email"
              placeholder="Enter Your Email"
            />

            <textarea
              rows="6"
              placeholder="Enter Your Message"
            ></textarea>

            <button type="submit">
              SEND MESSAGE
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}