import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact-section">

      <h2>Contact Me</h2>

      <p className="contact-text">
        I'm currently available for Full-Time Roles,
        Internships, and Freelance Opportunities.
      </p>

      <div className="availability-badge">
        🟢 Available for Work
      </div>

      <div className="contact-card">

        <h3>Let's Connect</h3>

        <p>
          Interested in hiring me?
          Feel free to reach out through email,
          phone, LinkedIn, or GitHub.
        </p>

        <div className="contact-info">

          <div>
            <FaEnvelope />
            <span>
              muraligrandhi119@gmail.com
            </span>
          </div>

          <div>
            <FaPhone />
            <span>
              +91 7674944967
            </span>
          </div>

          <div>
            <FaLinkedin />
            <a
              href="www.linkedin.com/in/murali-grandhi-500aba36b"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>

          <div>
            <FaGithub />
            <a
              href="https://github.com/SuryaGrandhi19"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile
            </a>
          </div>

        </div>

        <a
          href="mailto:muraligrandhi119@gmail.com"
          className="hire-btn"
        >
          Hire Me
        </a>

      </div>

    </section>
  );
}

export default Contact;