import { Link } from "react-router-dom";

function TeamCard({ teamName }) {
  return (
    <Link to={`/team/${teamName}`} className="team-card-link">
      <div className="team-card">

        <img
          src={`/logos/${teamName.toLowerCase()}.png`}
          alt={teamName}
          className="team-logo"
        />

        <h3>{teamName}</h3>

        <span className="team-card-subtitle">
          View Squad Roster
        </span>

      </div>
    </Link>
  );
}

export default TeamCard;