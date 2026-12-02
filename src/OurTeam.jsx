
import "./OurTeam.css";

export default function OurTeam() {

  const team = [
    {
      name: "Kishan Gupta",
      role: "Team Member",
      initial: "KG"
    },
    {
      name: "Arpit Kashyap",
      role: "Team Member",
      initial: "AK"
    },
    {
      name: "Vishnu Baghel",
      role: "Team Member",
      initial: "VB"
    }
  ];

  return (
    <section className="team-section" id="team">

      <div className="section-heading">
        <span className="section-tag">MEET OUR TEAM</span>

        <h2>The People Behind GestureAI</h2>

        <p>
          Together, we are building a smarter
          way to interact with computers.
        </p>
      </div>

      <div className="team-grid">

        {team.map((member, index) => (
          <div className="team-card" key={index}>

            <div className="team-avatar">
              {member.initial}
            </div>

            <h3>{member.name}</h3>

            <p>{member.role}</p>

            <div className="team-line"></div>

            <span className="team-label">
              Gesture Detection Project
            </span>

          </div>
        ))}

      </div>

    </section>
  );
}
