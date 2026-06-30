import { Link } from "react-router-dom";
import { CricketBallIcon } from "./Icons";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <CricketBallIcon width={22} height={22} />
        <span>CricBuzz</span> Live
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/team" className="nav-link">Teams</Link>
        <Link to="/live" className="nav-link">Live</Link>
        <Link to="/points-table" className="nav-link">Points Table</Link>
        <Link to="/upcoming" className="nav-link">Upcoming</Link>
      </div>
    </nav>
  );
}

export default Navbar;
