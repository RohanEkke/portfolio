
import "./hero.css";
import heroImage from "../assets/img/portfolio_image_1.png";
import { MoveUpRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero" id="home" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-intro">HELLO, I'M ROHAN</p>

          <h1>
            Building the Web,
            <br />
            One Idea at a Time.
          </h1>

          <p className="hero-description">
            I'm a web developer focused on building practical,
            user-friendly web applications using modern technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-btn">
              View My Work <MoveUpRight size={15} strokeWidth={3} />
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
