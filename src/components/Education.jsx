import "./Education.css";

function Education() {

  const education = [
    {
      degree: "Bachelor of Technology (B.Tech)- CSE(AIML)",
      institute: "SRKR ENGINEERING COLLEGE - BHIMAVARAM",
      year: "2023 - 2026",
      score: "CGPA: 8.5",
      desc: "Computer Science and Engineering with focus on Full Stack Development, Data Structures, Machine Learning, and Software Engineering."
    },

    {
      degree: "Diploma in Computer Engineering",
      institute: "SWARNANDHRA COLLEGE OF ENGINEERING AND TECHNOLOGY - NARSAPURAM",
      year: "2020 - 2023",
      score: "Percentage: 90%",
      desc: "Learned programming fundamentals, database management systems, networking, operating systems, and web technologies."
    },

    
  ];

  return (
    <section id="education">

      <h2 className="section-title">
        Education
      </h2>

      <div className="education-timeline">

        {education.map((item,index)=>(
          <div
            className="education-card"
            key={index}
          >

            <div className="education-dot"></div>

            <div className="education-content">

              <h3>{item.degree}</h3>

              <h4>{item.institute}</h4>

              <span className="education-year">
                {item.year}
              </span>

              <p className="education-score">
                {item.score}
              </p>

              <p>
                {item.desc}
              </p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Education;