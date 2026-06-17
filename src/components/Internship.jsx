import "./Internship.css";


function Internships() {

  const internships = [
    {
      company: "BlackBucks Technologies",
      role: "ChatGPT & Generative AI Intern",
      desc: "Worked with Generative AI tools, prompt engineering, AI-assisted content generation, and explored practical applications of Large Language Models."
    },

    {
      company: "EduSkills",
      role: "Java Full Stack Developer Intern",
      desc: "Developed full-stack web applications using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript while following industry development practices."
    },

    {
      company: "InnovateLoop Solutions",
      role: "MERN Stack Developer Intern",
      desc: "Successfully Completed a MERN stack internship at InnovateLoop Solutions, gaining hands-on experience in React.js, Node.js, Express.js, MongoDB, and full-stack deployment."
    }
  ];

  return (
    <section id="internships">

      <h2 className="section-title">
        Internships
      </h2>

      <div className="internship-list">

        {internships.map((item,index)=>(
          <div
            className="internship-card"
            key={index}
          >
            <h3>{item.company}</h3>

            <h4>{item.role}</h4>

            <p>{item.desc}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Internships;