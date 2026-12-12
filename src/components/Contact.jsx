
import "./contact.css";
import { MoveUpRight } from "lucide-react";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <p className="section-label">GET IN TOUCH</p>

        <h2>Let's Work Together</h2>

        <p className="contact-description">
          I'm currently looking for opportunities to grow as a
          developer. If you have a project, opportunity, or just
          want to connect, feel free to reach out.
        </p>

        <a
          href="mailto:rohanekke10@gmail.com"
          className="contact-button"
        >
          Say Hello <MoveUpRight size={15} strokeWidth={3} />
        </a>

        <div className="contact-links">
          <a href="https://github.com/RohanEkke" target="_blank" rel="noopener noreferrer">
            GitHub <MoveUpRight size={15} strokeWidth={3} />
          </a>

          <a href="https://www.linkedin.com/in/rohan-ekke-9b333926a/" target="_blank" rel="noopener noreferrer">
            LinkedIn <MoveUpRight size={15} strokeWidth={3} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;
