
import "./about.css";
import mugImage from "../assets/img/portfolio_image_2.png";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-content">
          <p className="section-label">A LITTLE ABOUT ME</p>

          <h2>Building with curiosity.<br />Growing with purpose.</h2>

          <p>
            I'm a web developer passionate about building practical,
            user-friendly web applications. I enjoy turning ideas into
            working products and learning new technologies along the way.
          </p>

          <p>
            My experience includes working with React, Python, Django,
            and databases. I built BookNook, a full-stack online bookstore
            featuring book discovery, shopping cart, order management,
            and AI-powered support.
          </p>

          <p>
            I'm continuously improving my skills and looking forward
            to opportunities where I can learn, contribute, and grow
            as a developer.
          </p>
        </div>

        <div className="about-image">
          <img src={mugImage} alt="Coffee mug and books on a desk" />
        </div>

      </div>
    </section>
  );
};

export default About;
