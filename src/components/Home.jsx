import { FaDownload } from "react-icons/fa";

function Home() {
  return (
    <section id="home" className="hero">

      <h1>
        Hi, I'm Murali Krishna
      </h1>

      <h2>
        MERN Stack Developer
      </h2>

      <p>
        Passionate about building scalable
        and responsive web applications.
      </p>

      <a
        href="/resume.pdf"
        download
        className="resume-btn"
      >
        <FaDownload />
        Download Resume
      </a>

    </section>
  );
}

export default Home;