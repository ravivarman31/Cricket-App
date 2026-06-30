import { useParams, Link } from "react-router-dom";
import teams from "../data/teams";

function TeamDetails() {
  const { teamName } = useParams();

  const team = teams.find(
    (t) => t.name.toLowerCase() === teamName.toLowerCase()
  );

  if (!team) {
    return (
      <div className="details-container" style={{ textAlign: 'center' }}>
        <div className="back-nav">
          <Link to="/" className="btn-back">
            <span>←</span> Back to Dashboard
          </Link>
        </div>
        <h2 style={{ color: 'var(--accent-red)', margin: '40px 0' }}>Team Not Found</h2>
      </div>
    );
  }

  // Filter players by roles
  const wicketKeepers = team.players.filter(
    (p) => p.role === "Wicket Keeper"
  );

  const batsmen = team.players.filter(
    (p) => p.role === "Batsman"
  );

  const allRounders = team.players.filter(
    (p) => p.role === "All Rounder"
  );

  const bowlers = team.players.filter(
    (p) => p.role === "Bowler"
  );

  // Helper to extract player initials (e.g. "Virat Kohli" -> "VK")
  const getPlayerInitials = (name) => {
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="details-container">
      {/* Back Navigation */}
      <div className="back-nav">
        <Link to="/" className="btn-back">
          <span>←</span> Back to Dashboard
        </Link>
      </div>

      {/* Squad Header Banner */}
      <div className="squad-hero">
        <div className="squad-logo-large">
          {team.name.substring(0, 2)}
        </div>
        <div className="squad-meta">
          <h1>{team.name}</h1>
          <p>Official IPL Tournament Squad • {team.players.length} Players</p>
        </div>
      </div>

      {/* Wicket Keepers Section */}
      {wicketKeepers.length > 0 && (
        <section className="squad-section">
          <h2 className="squad-section-title">Wicket Keepers</h2>
          <div className="players-grid">
            {wicketKeepers.map((p, i) => (
              <div key={i} className="player-card">
                <div className="player-avatar">
                  {getPlayerInitials(p.name)}
                </div>
                <div className="player-info">
                  <span className="player-name">{p.name}</span>
                  <span className="player-role badge-wk">{p.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Batsmen Section */}
      {batsmen.length > 0 && (
        <section className="squad-section">
          <h2 className="squad-section-title">Batsmen</h2>
          <div className="players-grid">
            {batsmen.map((p, i) => (
              <div key={i} className="player-card">
                <div className="player-avatar">
                  {getPlayerInitials(p.name)}
                </div>
                <div className="player-info">
                  <span className="player-name">{p.name}</span>
                  <span className="player-role">{p.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* All Rounders Section */}
      {allRounders.length > 0 && (
        <section className="squad-section">
          <h2 className="squad-section-title">All Rounders</h2>
          <div className="players-grid">
            {allRounders.map((p, i) => (
              <div key={i} className="player-card">
                <div className="player-avatar">
                  {getPlayerInitials(p.name)}
                </div>
                <div className="player-info">
                  <span className="player-name">{p.name}</span>
                  <span className="player-role" style={{ color: 'var(--accent-orange)' }}>{p.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bowlers Section */}
      {bowlers.length > 0 && (
        <section className="squad-section">
          <h2 className="squad-section-title">Bowlers</h2>
          <div className="players-grid">
            {bowlers.map((p, i) => (
              <div key={i} className="player-card">
                <div className="player-avatar">
                  {getPlayerInitials(p.name)}
                </div>
                <div className="player-info">
                  <span className="player-name">{p.name}</span>
                  <span className="player-role" style={{ color: 'var(--accent-neon)' }}>{p.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default TeamDetails;