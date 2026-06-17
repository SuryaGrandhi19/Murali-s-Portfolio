import "./Certifications.css";

function Certifications() {

  const certs = [
    "Java Full Stack Development",
    "AWS Data Engineering",
    "Python Programming",
    "SQL Certification",
    "ChatGPT & Generative AI",
    "MERN Stack Development"
  ];

  return (
    <section id="certifications">

      <h2 className="section-title">
        Certifications
      </h2>

      <div className="cert-list">

        {certs.map((cert, index) => (
          <div
            className="cert-card"
            key={index}
          >
            <span className="cert-number">
              0{index + 1}
            </span>

            <h3>{cert}</h3>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Certifications;