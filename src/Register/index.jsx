import React from "react";
import "./index.css";

export default function Register() {

  return (

    <section className="register-page">

      <div className="register-card">

        <h1>
          JOIN <span>GAME X</span>
        </h1>

        <p>
          Enter the futuristic cyberpunk gaming arena.
        </p>

        <form>

          <input
            type="text"
            placeholder="Enter Your Name"
          />

          <input
            type="email"
            placeholder="Enter Your Email"
          />

          <input
            type="password"
            placeholder="Create Password"
          />

          <button type="submit">
            CREATE ACCOUNT
          </button>

        </form>

      </div>

    </section>
  );
}