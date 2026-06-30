import Navbar from "../components/Navbar";
import { ClockIcon, PinIcon, CalendarIcon } from "../components/Icons";

function Upcoming() {
  const matches = [
    {
      team1: "CSK",
      team2: "MI",
      day: "27",
      month: "JUN",
      date: "27 Jun 2026",
      time: "7:30 PM IST",
      venue: "M. A. Chidambaram Stadium, Chennai",
    },
    {
      team1: "RCB",
      team2: "GT",
      day: "28",
      month: "JUN",
      date: "28 Jun 2026",
      time: "7:30 PM IST",
      venue: "M. Chinnaswamy Stadium, Bengaluru",
    },
    {
      team1: "SRH",
      team2: "RR",
      day: "29",
      month: "JUN",
      date: "29 Jun 2026",
      time: "7:30 PM IST",
      venue: "Rajiv Gandhi Stadium, Hyderabad",
    },
    {
      team1: "KKR",
      team2: "LSG",
      day: "30",
      month: "JUN",
      date: "30 Jun 2026",
      time: "3:30 PM IST",
      venue: "Eden Gardens, Kolkata",
    },
    {
      team1: "PUN",
      team2: "DC",
      day: "01",
      month: "JUL",
      date: "01 Jul 2026",
      time: "7:30 PM IST",
      venue: "Maharaja Yadavindra Singh Stadium, Mullanpur",
    },
  ];

  return (
    <div>
      <Navbar />

      <div className="upcoming-page">
        <h1 className="upcoming-title"><CalendarIcon className="page-title-icon" /> Upcoming Matches</h1>
        <p className="upcoming-subtitle">Fixtures · IPL 2026 Schedule</p>

        <div className="upcoming-list">
          {matches.map((match, index) => (
            <div key={index} className="upcoming-card">
              <div className="upcoming-datebox">
                <span className="upcoming-day">{match.day}</span>
                <span className="upcoming-month">{match.month}</span>
              </div>

              <div className="upcoming-main">
                <div className="upcoming-teams">
                  <div className="upcoming-team">
                    <img
                      src={`/logos/${match.team1.toLowerCase()}.png`}
                      alt={match.team1}
                      className="upcoming-logo"
                    />
                    <span className="upcoming-team-name">{match.team1}</span>
                  </div>

                  <span className="upcoming-vs">VS</span>

                  <div className="upcoming-team">
                    <img
                      src={`/logos/${match.team2.toLowerCase()}.png`}
                      alt={match.team2}
                      className="upcoming-logo"
                    />
                    <span className="upcoming-team-name">{match.team2}</span>
                  </div>
                </div>

                <div className="upcoming-meta">
                  <span><ClockIcon className="info-icon" /> {match.time}</span>
                  <span><PinIcon className="info-icon" /> {match.venue}</span>
                </div>
              </div>

              <span className="upcoming-badge">UPCOMING</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Upcoming;
