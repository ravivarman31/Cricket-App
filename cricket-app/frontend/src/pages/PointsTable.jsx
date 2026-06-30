import Navbar from "../components/Navbar";

function PointsTable() {
  const teams = [
    { team: "CSK", full: "Chennai Super Kings", played: 10, won: 8, lost: 2, tied: 0, nrr: "+0.851", points: 16, form: ["W", "W", "L", "W", "W"] },
    { team: "RCB", full: "Royal Challengers Bengaluru", played: 10, won: 7, lost: 3, tied: 0, nrr: "+0.642", points: 14, form: ["W", "L", "W", "W", "W"] },
    { team: "MI", full: "Mumbai Indians", played: 10, won: 6, lost: 4, tied: 0, nrr: "+0.305", points: 12, form: ["L", "W", "W", "L", "W"] },
    { team: "GT", full: "Gujarat Titans", played: 10, won: 5, lost: 5, tied: 0, nrr: "+0.110", points: 10, form: ["W", "L", "W", "L", "L"] },
    { team: "KKR", full: "Kolkata Knight Riders", played: 10, won: 5, lost: 5, tied: 0, nrr: "-0.045", points: 10, form: ["L", "W", "L", "W", "W"] },
    { team: "DC", full: "Delhi Capitals", played: 10, won: 5, lost: 5, tied: 0, nrr: "-0.120", points: 10, form: ["W", "W", "L", "L", "L"] },
    { team: "LSG", full: "Lucknow Super Giants", played: 10, won: 4, lost: 6, tied: 0, nrr: "-0.210", points: 8, form: ["L", "L", "W", "L", "W"] },
    { team: "RR", full: "Rajasthan Royals", played: 10, won: 4, lost: 6, tied: 0, nrr: "-0.380", points: 8, form: ["L", "W", "L", "L", "W"] },
    { team: "SRH", full: "Sunrisers Hyderabad", played: 10, won: 3, lost: 7, tied: 0, nrr: "-0.560", points: 6, form: ["L", "L", "L", "W", "L"] },
    { team: "PUN", full: "Punjab Kings", played: 10, won: 2, lost: 8, tied: 0, nrr: "-0.720", points: 4, form: ["L", "L", "W", "L", "L"] },
  ];

  return (
    <div>
      <Navbar />

      <div className="pt-page">
        <div className="pt-header">
          <h1 className="pt-title">IPL 2026 Points Table</h1>
          <p className="pt-subtitle">Indian Premier League · Standings</p>
        </div>

        <div className="pt-legend">
          <span className="pt-legend-item">
            <span className="pt-dot pt-dot-qualify"></span> Playoff Qualification
          </span>
          <span className="pt-legend-item">
            <span className="pt-dot pt-dot-elim"></span> Eliminated
          </span>
        </div>

        <div className="pt-table-wrap">
          <table className="pt-table">
            <thead>
              <tr>
                <th className="pt-col-rank">#</th>
                <th className="pt-col-team">Team</th>
                <th>M</th>
                <th>W</th>
                <th>L</th>
                <th>T</th>
                <th>NRR</th>
                <th>Pts</th>
                <th className="pt-col-form">Form</th>
              </tr>
            </thead>

            <tbody>
              {teams.map((t, index) => {
                const rank = index + 1;
                const isQualify = rank <= 4;
                const nrrPositive = t.nrr.startsWith("+");

                return (
                  <tr
                    key={t.team}
                    className={`pt-row ${isQualify ? "pt-row-qualify" : ""}`}
                  >
                    <td className="pt-col-rank">
                      <span className={`pt-rank-badge ${isQualify ? "pt-rank-badge-top" : ""}`}>
                        {rank}
                      </span>
                    </td>

                    <td className="pt-col-team">
                      <div className="pt-team-cell">
                        <img
                          src={`/logos/${t.team.toLowerCase()}.png`}
                          alt={t.team}
                          className="pt-logo"
                        />
                        <div className="pt-team-names">
                          <span className="pt-team-short">{t.team}</span>
                          <span className="pt-team-full">{t.full}</span>
                        </div>
                      </div>
                    </td>

                    <td>{t.played}</td>
                    <td className="pt-won">{t.won}</td>
                    <td className="pt-lost">{t.lost}</td>
                    <td>{t.tied}</td>
                    <td className={nrrPositive ? "pt-nrr-pos" : "pt-nrr-neg"}>
                      {t.nrr}
                    </td>
                    <td className="pt-points">{t.points}</td>

                    <td className="pt-col-form">
                      <div className="pt-form">
                        {t.form.map((res, i) => (
                          <span
                            key={i}
                            className={`pt-form-pill ${
                              res === "W" ? "pt-form-win" : "pt-form-loss"
                            }`}
                          >
                            {res}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="pt-footnote">
          Top 4 teams qualify for the Playoffs · NRR = Net Run Rate
        </p>
      </div>
    </div>
  );
}

export default PointsTable;
