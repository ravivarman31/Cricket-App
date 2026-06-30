import Navbar from "../components/Navbar";

function MatchDetails() {
  return (
    <div>
      <Navbar />

      <div className="page-container">
        <h1 className="page-title">CSK vs RCB</h1>

        <div className="match-card">
          <div className="match-header">
            <span className="live-pill">LIVE</span>
            <span>IPL 2026</span>
          </div>

          <div className="teams">
            <div className="team-row batting">
              <img src="/logos/csk.png" alt="CSK" className="live-logo" />
              <span className="team-name">CSK</span>
              <strong>165/7 (20)</strong>
            </div>

            <div className="team-row">
              <img src="/logos/rcb.png" alt="RCB" className="live-logo" />
              <span className="team-name">RCB</span>
              <strong>138/3 (15.4)</strong>
            </div>
          </div>

          <div className="match-status">RCB need 28 runs in 26 balls</div>
        </div>

        <div className="score-section">
          <h2>Batters</h2>

          <div className="player-row">
            <span>Virat Kohli *</span>
            <span>65 (42)</span>
          </div>

          <div className="player-row">
            <span>Glenn Maxwell</span>
            <span>34 (18)</span>
          </div>
        </div>

        <div className="score-section">
          <h2>Bowlers</h2>

          <div className="player-row">
            <span>R Jadeja</span>
            <span>2/24</span>
          </div>

          <div className="player-row">
            <span>Pathirana</span>
            <span>1/30</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MatchDetails;
