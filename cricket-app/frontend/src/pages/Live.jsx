import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { PinIcon, CoinIcon, ArrowRightIcon, FlameIcon } from "../components/Icons";

function Live() {
  const liveMatches = [
    {
      id: 1,
      team1: "CSK",
      team2: "RCB",
      score1: "165/7 (20)",
      score2: "138/3 (15.4)",
      battingTeam: 2,
      venue: "M. A. Chidambaram Stadium",
      toss: "RCB won the toss & chose to bowl",
      status: "RCB need 28 runs in 26 balls",
      crr: "8.81",
      rrr: "6.46",
      lastOver: ["1", "4", "W", "2", "6", "."],
    },
    {
      id: 2,
      team1: "MI",
      team2: "KKR",
      score1: "189/6 (20)",
      score2: "56/1 (6.2)",
      battingTeam: 2,
      venue: "Wankhede Stadium",
      toss: "MI won the toss & bat first",
      status: "KKR need 134 runs in 82 balls",
      crr: "8.84",
      rrr: "9.80",
      lastOver: ["0", "1", "4", "1", "6", "2"],
    },
    {
      id: 3,
      team1: "SRH",
      team2: "GT",
      score1: "172/8 (20)",
      score2: "95/4 (11)",
      battingTeam: 2,
      venue: "Rajiv Gandhi Stadium",
      toss: "GT won the toss & field first",
      status: "GT need 78 runs in 54 balls",
      crr: "8.63",
      rrr: "8.67",
      lastOver: ["1", ".", "2", "4", "W", "1"],
    },
  ];

  const ballClass = (ball) => {
    if (ball === "W") return "ball ball-wicket";
    if (ball === "4") return "ball ball-four";
    if (ball === "6") return "ball ball-six";
    if (ball === ".") return "ball ball-dot";
    return "ball";
  };

  return (
    <div>
      <Navbar />

      <div className="live-page">
        <h1 className="live-title"><FlameIcon className="page-title-icon" /> Live Cricket Matches</h1>
        <p className="live-subtitle">Ball-by-ball updates · IPL 2026</p>

        <div className="live-grid">
          {liveMatches.map((match) => (
            <div className="match-card" key={match.id}>
              <div className="match-header">
                <span className="live-pill">LIVE</span>
                <span>IPL 2026</span>
              </div>

              <div className="teams">
                <div className={`team-row ${match.battingTeam === 1 ? "batting" : ""}`}>
                  <img
                    src={`/logos/${match.team1.toLowerCase()}.png`}
                    alt={match.team1}
                    className="live-logo"
                  />

                  <span className="team-name">{match.team1}</span>

                  <strong>{match.score1}</strong>
                </div>

                <div className={`team-row ${match.battingTeam === 2 ? "batting" : ""}`}>
                  <img
                    src={`/logos/${match.team2.toLowerCase()}.png`}
                    alt={match.team2}
                    className="live-logo"
                  />

                  <span className="team-name">{match.team2}</span>

                  <strong>{match.score2}</strong>
                </div>
              </div>

              <div className="match-info">
                <p><PinIcon className="info-icon" /> {match.venue}</p>
                <p><CoinIcon className="info-icon" /> {match.toss}</p>
              </div>

              <div className="run-rate">
                <span>CRR : {match.crr}</span>
                <span>RRR : {match.rrr}</span>
              </div>

              <div className="last-over">
                <p>Last Over</p>

                <div className="balls">
                  {match.lastOver.map((ball, index) => (
                    <span key={index} className={ballClass(ball)}>
                      {ball}
                    </span>
                  ))}
                </div>
              </div>

              <div className="match-status">
                {match.status}
              </div>

              <Link to="/match-details" className="score-btn">
                View Scorecard <ArrowRightIcon width={14} height={14} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Live;
