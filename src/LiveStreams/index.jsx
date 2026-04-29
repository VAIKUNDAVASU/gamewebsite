import React from "react";
import "./index.css";

const streams = [

  {
    title: "VALORANT CHAMPIONS",
    streamer: "ShadowX",
    viewers: "24.5K Watching",
    image:
      "https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "PUBG GLOBAL MATCH",
    streamer: "NeonViper",
    viewers: "18.2K Watching",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "GTA RP NIGHT",
    streamer: "CyberReign",
    viewers: "31.9K Watching",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1200&auto=format&fit=crop",
  },

];

export default function LiveStreams() {

  return (

    <section className="streams-section">

      <h1 className="streams-title">
        LIVE <span>STREAMS</span>
      </h1>

      <div className="streams-container">

        {streams.map((stream, index) => (

          <div className="stream-card" key={index}>

            <div className="live-badge">
              LIVE
            </div>

            <img
              src={stream.image}
              alt={stream.title}
            />

            <div className="stream-content">

              <h2>{stream.title}</h2>

              <p className="streamer">
                Streamer: {stream.streamer}
              </p>

              <p className="viewers">
                {stream.viewers}
              </p>

              <button>
                WATCH NOW
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}