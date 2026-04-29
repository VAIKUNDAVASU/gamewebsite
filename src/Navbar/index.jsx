import React, { useState } from "react";
import "./index.css";

import {
  Link,
  useLocation
} from "react-router-dom";

export default function Navbar() {

  const location = useLocation();

  const [menuOpen, setMenuOpen] =
    useState(false);

  return (

    <nav className="navbar">

    

      <Link
        to="/"
        className="logo-link"
      >

        <h1 className="logo">
          GAME<span>X</span>
        </h1>

      </Link>

      <div
        className={`menu-toggle ${
          menuOpen ? "active" : ""
        }`}
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >

        <span></span>
        <span></span>
        <span></span>

      </div>

      <ul
        className={`nav-links ${
          menuOpen ? "show-menu" : ""
        }`}
      >

        <li>

          <Link
            to="/"
            className={
              location.pathname === "/"
                ? "active-link"
                : ""
            }
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Home
          </Link>

        </li>

        <li>

          <Link
            to="/games"
            className={
              location.pathname ===
              "/games"
                ? "active-link"
                : ""
            }
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Games
          </Link>

        </li>

        <li>

          <Link
            to="/tournaments"
            className={
              location.pathname ===
              "/tournaments"
                ? "active-link"
                : ""
            }
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Tournaments
          </Link>

        </li>

        <li>

          <Link
            to="/leaderboard"
            className={
              location.pathname ===
              "/leaderboard"
                ? "active-link"
                : ""
            }
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Leaderboard
          </Link>

        </li>

        <li>

          <Link
            to="/contact"
            className={
              location.pathname ===
              "/contact"
                ? "active-link"
                : ""
            }
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Contact
          </Link>

        </li>

      </ul>

     

      <Link to="/register">

        <button className="join-btn">
          JOIN NOW
        </button>

      </Link>

    </nav>
  );
}