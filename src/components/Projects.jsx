import { motion } from "framer-motion";
import "./Project.css";
const projects = [
 {



    title: "E-Commerce Website",

    image: "/images/e commerce.jpg",

    description: "Built a MERN-based e-commerce website with secure authentication,product listings, a shopping cart, and a responsive, user-friendly interface.",

    github: "https://github.com/SuryaGrandhi19/E-commerce-frontend",

    demo: "https://e-commerce-frontend-srj8.onrender.com/"

  },

  {

    title: "Weather Forecast App",

    image: "/images/weather.jpg",

    description: "Developed a React.js weather app providing real-time forecasts and 24-hour insights using the OpenWeatherMap API.",

    github: "https://github.com/SuryaGrandhi19/Weather-Forecasting",

    demo: "https://weather-forecasting-7tge.onrender.com/"

  },
   {

    title: "Restaurant Web App",

    image: "/images/restuarant image.jpg",

    description: "Developed a restaurant website using Node.js, Express, and MongoDB with user and admin dashboards for real-time order tracking. Enabled efficient order management through a responsive full-stack system.",

    github: "https://github.com/SuryaGrandhi19/Restaurant-App",

    demo: "https://restaurant-app-e4wp.onrender.com/"

  },

  {
     title: "Phishing Website Detection",
    image: "/images/phishing.jpg",
    description:
      "Machine learning based phishing website detection system that identifies fraudulent websites and protects users from cyber threats.",
    github: "https://github.com/SuryaGrandhi19/Pishing-Link-Detection",
    demo:"https://github.com/SuryaGrandhi19/Pishing-Link-Detection"
  
  },

   {
    title: "ID Gen Pro",

    image: "/images/card.jpg",

    description: "Built an ID card generator with image upload, editable details, QR code generation, and PDF/image export for event and corporate use",

    github: "https://github.com/SuryaGrandhi19/ID-CARD-GENERATOR",

    demo: "https://suryagrandhi19.github.io/ID-CARD-GENERATOR/"

  },

 

];

function Projects() {
  return (
    <section id="projects">

      <h1 className="project-heading">
        Projects
      </h1>

      {projects.map((project, index) => (

        <motion.div
          className={`project-row ${
            index % 2 !== 0 ? "reverse" : ""
          }`}
          key={index}
          initial={{
            opacity: 0,
            y: 100
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8
          }}
          viewport={{ once: true }}
        >

          <div className="project-content">

            <h2>{project.title}</h2>

            <p>
              {project.description}
            </p>

            <div className="project-btns">

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="demo-btn"
              >
                Live Demo
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="github-btn"
              >
                GitHub
              </a>

            </div>

          </div>

          <div className="project-image-box">

            <img
              src={project.image}
              alt={project.title}
            />

          </div>

        </motion.div>

      ))}

    </section>
  );
}

export default Projects;