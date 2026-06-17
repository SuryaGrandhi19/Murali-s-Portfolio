
function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-image">
        <img
          src="/images/Murali-Pic.jpg"
          alt="Murali Krishna"
        />
      </div>

      <div className="about-content">

        <span className="about-tag">
          About Me
        </span>

        <h2>
          Passionate Full Stack Developer
        </h2>

        <p>
          Motivated <span>MERN Stack Developer</span> with
          hands-on experience in building responsive,
          scalable, and user-friendly web applications.

          Skilled in <span>React.js</span>,
          <span> Node.js</span>,
          <span> Express.js</span>, and
          <span> MongoDB</span>, with a strong
          foundation in software development principles.

          Passionate about solving real-world problems,
          learning emerging technologies, and creating
          impactful digital experiences that deliver value
          to users and businesses.
        </p>

        <div className="about-highlights">

          <div className="highlight-box">
            <h3>10+</h3>
            <p>Technologies</p>
          </div>

          <div className="highlight-box">
            <h3>3+</h3>
            <p>Internships</p>
          </div>

          <div className="highlight-box">
            <h3>5+</h3>
            <p>Projects</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;