import Navbar from "../components/Navbar";
import TeamCard from "../components/TeamCard";

function Team() {
  const teams = [
    "CSK",
    "MI",
    "RCB",
    "KKR",
    "SRH",
    "GT",
    "LSG",
    "RR",
    "PUN",
    "DC"
  ];

  return (
    <div>
      <Navbar />

      <h1>All Teams</h1>

      <div className="teams-grid">
        {teams.map((team) => (
          <TeamCard key={team} teamName={team} />
        ))}
      </div>
    </div>
  );
}

export default Team;