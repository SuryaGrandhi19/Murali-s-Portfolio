import "./Skills.css";

const skills = [
  "Java",
  "Python",
  "ReactJS",
  "NodeJS",
  "MongoDB",
  "ExpressJS",
  "SQL",
  "HTML",
  "CSS",
  "JavaScript",
  "GitHub",
  "Machine Learning"
];

function Skills() {
  return (
    <section id="skills" className="skills-section">

      <h2 className="section-title">
        Technical Skills
      </h2>

      <div className="skills-grid">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="skill-card"
          >
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;