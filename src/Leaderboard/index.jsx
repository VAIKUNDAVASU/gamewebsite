import React from "react";
import "./index.css";

const players = [

  {
    rank: "#1",
    name: "SHADOW X",
    xp: "98,450 XP",
    badge: "LEGEND",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },

  {
    rank: "#2",
    name: "NEON VIPER",
    xp: "91,200 XP",
    badge: "MASTER",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },

  {
    rank: "#3",
    name: "CYBER REIGN",
    xp: "87,890 XP",
    badge: "ELITE",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
  },

];

export default function Leaderboard() {

  return (

    <section className="leaderboard-section">

      <h1 className="leaderboard-title">
        TOP <span>PLAYERS</span>
      </h1>

      <div className="players-container">

        {players.map((player, index) => (

          <div className="player-card" key={index}>

            <div className="rank-badge">
              {player.rank}
            </div>

            <img
              src={player.image}
              alt={player.name}
            />

            <h2>{player.name}</h2>

            <p className="xp">
              {player.xp}
            </p>

            <span className="badge">
              {player.badge}
            </span>

          </div>

        ))}

      </div>

    </section>
  );
}