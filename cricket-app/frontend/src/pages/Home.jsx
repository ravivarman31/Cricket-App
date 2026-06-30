import { useState } from "react";
import Navbar from "../components/Navbar";
import TeamCard from "../components/TeamCard";
import { Link } from "react-router-dom";
import {
  FlameIcon,
  CricketBallIcon,
  ChartIcon,
  SearchIcon,
  TrophyIcon,
  CalendarIcon,
  EmptyIcon,
} from "../components/Icons";

function Home() {
  const teams = [
    "CSK",
    "MI",
    "RCB",
    "KKR",
    "SRH",
    "GT",
    "PUN",
    "LSG",
    "DC",
    "RR",
  ];

  const [search, setSearch] = useState("");

  const filteredTeams = teams.filter((team) =>
    team.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <main className="app-container">
        {/* Live Match Hero */}
        <section className="live-match-container">
          <h2 className="section-title"><FlameIcon className="title-icon" /> Live Match</h2>

          <div className="live-match-card">
            <div className="live-header">
              <span className="live-badge">
                <span className="live-dot"></span> LIVE
              </span>

              <span className="match-venue">
                IPL 2026 • Match 1 • Chennai
              </span>
            </div>

            <div className="match-details">
              <div className="match-teams-box">
                <div className="team-score-row inactive">
                  <img
                    src="/logos/csk.png"
                    alt="CSK"
                    className="hero-team-logo"
                  />

                  <span className="team-name-text">
                    Chennai Super Kings
                  </span>

                  <span className="score-digits">
                    165/7 (20)
                  </span>
                </div>

                <div className="team-score-row active">
                  <img
                    src="/logos/rcb.png"
                    alt="RCB"
                    className="hero-team-logo"
                  />

                  <span className="team-name-text">
                    Royal Challengers Bengaluru
                  </span>

                  <span className="score-digits">
                    138/3 (15.4)
                  </span>
                </div>
              </div>
            </div>

            
            <div className="match-status-banner">
  <span>RCB need 28 runs in 26 balls</span>

  <span className="match-target">
    Target : 166
  </span>
</div>

<div className="hero-buttons">
  <Link to="/live" className="hero-btn">
    <span className="hero-btn-dot"></span> View Live Match
  </Link>

  <Link to="/points-table" className="hero-btn secondary-btn">
    <ChartIcon width={16} height={16} /> Points Table
  </Link>
</div>
          </div>
        </section>

        {/* Teams */}
        <section className="teams-section">
          <h2 className="section-title">
            <CricketBallIcon className="title-icon" /> Tournament Teams
          </h2>

          <div className="search-wrap">
            <SearchIcon className="search-icon" />
            <input
              type="text"
              placeholder="Search Team..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-box"
            />
          </div>

          <div className="teams-grid">
            {filteredTeams.length > 0 ? (
              filteredTeams.map((team) => (
                <TeamCard
                  key={team}
                  teamName={team}
                />
              ))
            ) : (
              <div className="empty-state"><EmptyIcon width={32} height={32} /><h3>No Team Found</h3></div>
            )}
          </div>
        </section>

        <section className="stats-section">
  <div className="stats-card">
    <CricketBallIcon className="stats-icon" />
    <h3>10</h3>
    <p>Total Teams</p>
  </div>

  <div className="stats-card">
    <span className="stats-icon stats-live-dot"></span>
    <h3>3</h3>
    <p>Live Matches</p>
  </div>

  <div className="stats-card">
    <CalendarIcon className="stats-icon" />
    <h3>5</h3>
    <p>Upcoming</p>
  </div>

  <div className="stats-card">
    <TrophyIcon className="stats-icon" />
    <h3>18</h3>
    <p>IPL Seasons</p>
  </div>
</section>
      </main>
    </div>
  );
}

export default Home;