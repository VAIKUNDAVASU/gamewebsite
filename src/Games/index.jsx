import React, { useState } from "react";
import "./index.css";

const games = [

  {
    title: "CYBER WAR",

    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",

    rating: "4.9 ★",

    description:
      "Battle in futuristic cyber arenas with elite weapons and neon warfare.",

    trailer:
      "https://www.youtube.com/",
  },

  {
    title: "SHADOW OPS",

    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",

    rating: "4.8 ★",

    description:
      "Enter the dark world of stealth missions and futuristic assassins.",

    trailer:
      "https://www.youtube.com/",
  },

  {
    title: "NEON RACERS",

    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1200&auto=format&fit=crop",

    rating: "5.0 ★",

    description:
      "Race through glowing cyber cities with ultra-speed futuristic vehicles.",

    trailer:
      "https://www.youtube.com/",
  },

];

export default function Games() {

  const [selectedGame, setSelectedGame] =
    useState(null);

  return (

    <section className="games-section">

      <h1 className="games-title">
        TRENDING <span>GAMES</span>
      </h1>

      <div className="games-container">

        {games.map((game, index) => (

          <div
            className="game-card"
            key={index}
            onClick={() => setSelectedGame(game)}
          >

            <img
              src={game.image}
              alt={game.title}
            />

            <div className="game-content">

              <h2>{game.title}</h2>

              <p>{game.rating}</p>

              <button>
                VIEW DETAILS
              </button>

            </div>

          </div>

        ))}

      </div>

      

      {selectedGame && (

        <div
          className="modal-overlay"
          onClick={() => setSelectedGame(null)}
        >

          <div
            className="game-modal"
            onClick={(e) => e.stopPropagation()}
          >

            

            <span
              className="close-btn"
              onClick={() => setSelectedGame(null)}
            >
              ✕
            </span>

            {/* IMAGE */}

            <img
              src={selectedGame.image}
              alt={selectedGame.title}
            />

           

            <div className="modal-content">

              <h2>{selectedGame.title}</h2>

              <p className="modal-rating">
                Rating: {selectedGame.rating}
              </p>

              <p className="modal-desc">
                {selectedGame.description}
              </p>

              <div className="modal-buttons">

                <a
                  href={selectedGame.trailer}
                  target="_blank"
                  rel="noreferrer"
                >
                  <button className="trailer-btn">
                    WATCH TRAILER
                  </button>
                </a>

                <button className="download-btn">
                  DOWNLOAD
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}