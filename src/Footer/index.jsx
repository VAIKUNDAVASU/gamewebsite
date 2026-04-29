import React from "react";
import "./index.css";

import {
  FaDiscord,
  FaYoutube,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {

  return (

    <footer className="footer">


      <div className="footer-line"></div>

      <div className="footer-content">

        <div className="footer-left">

          <h1>
            GAME<span>X</span>
          </h1>

          <p>

            The ultimate cyberpunk gaming platform
            for tournaments, livestreams, and esports warriors.

          </p>

        </div>

        <div className="footer-right">

          <a href="/">
            <FaDiscord />
          </a>

          <a href="/">
            <FaYoutube />
          </a>

          <a href="/">
            <FaInstagram />
          </a>

          <a href="/">
            <FaXTwitter />
          </a>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 GAMEX • ALL RIGHTS RESERVED
        </p>

      </div>

    </footer>
  );
}