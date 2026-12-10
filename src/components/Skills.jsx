
import "./skills.css";

import {
  Html5,
  Css,
  Javascript,
  _React,
  Bootstrap,
  Python,
  DjangoIcon,
  Postgresql,
  SqliteIcon,
  Git,
  GithubIcon,
  OpenaiIcon,
  FastapiIcon
} from "@dev.icons/react";

const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML", icon: Html5 },
      { name: "CSS", icon: Css },
      { name: "JavaScript", icon: Javascript },
      { name: "React", icon: _React },
      { name: "Bootstrap", icon: Bootstrap },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Python", icon: Python },
      { name: "Django", icon: DjangoIcon },
      { name: "FastApi", icon: FastapiIcon },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "PostgreSQL", icon: Postgresql },
      { name: "SQLite", icon: SqliteIcon },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", icon: Git },
      { name: "GitHub", icon: GithubIcon },
      { name: "AI", icon: OpenaiIcon },
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <div className="skills-container">
        <div className="section-heading">
          <p className="section-label">MY TECHNICAL EXPERTISE</p>
          <h2>Skills & Technologies</h2>
          <p className="skills-description">
            Technologies and tools I use to build web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skill-card" key={index}>
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <div className="skill-item" key={skill.name}>
                      <div className="skill-icon-box">
                        <Icon className="skill-icon" size={38} />
                      </div>

                      <span>{skill.name}</span>
                    </div>
                    
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
