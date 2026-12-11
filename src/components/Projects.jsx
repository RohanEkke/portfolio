
import "./projects.css";
import booknookImage from "../assets/img/booknook_img.png"
import { MoveUpRight } from "lucide-react";


const Projects = () => {
  return (
    <section className="projects section" id="projects">
      <div className="projects-container">

        <div className="section-heading">
          <p className="section-label">MY RECENT WORK</p>
          <h2>Featured Projects</h2>
          <p className="projects-description">
            A selection of projects I've worked on, combining
            frontend design and backend development.
          </p>
        </div>

        <div className="project-card">

          <div className="project-image">
            <img
              src={booknookImage}
              alt="BookNook online bookstore website"
            />
          </div>

          <div className="project-details">
            <span className="project-number">01 / FEATURED PROJECT</span>

            <h3>BookNook</h3>

            <p className="project-summary">
              A full-stack online bookstore designed to make
              discovering and purchasing books simple.
              Includes user authentication, book catalogue,
              shopping cart, order management, and AI-powered
              support and recommendations.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Python</span>
              <span>Django REST Framework</span>
              <span>PostgreSQL</span>
              <span>AI Integration</span>
            </div>

            <div className="project-links">
              <a
                href="https://booknook.rohanekke.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Website <MoveUpRight size={15} strokeWidth={3} />
              </a>

              <a
                href="https://github.com/RohanEkke/BookNook"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <MoveUpRight size={15} strokeWidth={3} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
