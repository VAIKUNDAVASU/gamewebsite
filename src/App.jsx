import React from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from './Navbar'
import Hero from './Hero'
import Games from './Games'
import Tournament from './Tournament'
import Leaderboard from './Leaderboard'
import LiveStreams from './LiveStreams'
import About from './About'
import Footer from './Footer'
import MouseGlow from './MouseGlow'
import Contact from './Contact'
import Register from "./Register";

function Layout({ children, showFooter = true }) {
  return (
    <div className="page-wrapper">
      <MouseGlow />
      <Navbar />

      <main className="main-content">
        {children}
      </main>

      {showFooter && <Footer />}
    </div>
  );
}
function HomePage() {
  return (
    <Layout showFooter={true}>
      <Hero />
      <Games />
      <Tournament />
      <Leaderboard />
      <LiveStreams />
      <About />
      <Contact />
    </Layout>
  )
}
function GamesPage() {
  return (
    <Layout showFooter={false}>
      <Games />
    </Layout>
  )
}

function TournamentPage() {
  return (
    <Layout showFooter={false}>
      <Tournament />
    </Layout>
  )
}

function LeaderboardPage() {
  return (
    <Layout showFooter={false}>
      <Leaderboard />
    </Layout>
  )
}

function ContactPage() {
  return (
    <Layout showFooter={false}>
      <Contact />
    </Layout>
  )
}

function RegisterPage() {
  return (
    <Layout showFooter={false}>
      <Register />
    </Layout>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<HomePage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/tournaments" element={<TournamentPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/register" element={<RegisterPage />} />

      </Routes>
    </BrowserRouter>
  );
}