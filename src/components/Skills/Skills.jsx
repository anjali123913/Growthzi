import "./skills.css";
// Agar icons use karne hain to Lucide ya React Icons best hain
import { Code, Box, Layers, Database, Cpu, Globe, Braces } from "lucide-react";

const skillsData = [
  { name: "JS", icon: <Code size={24} />, level: "Advanced" },
  { name: "TS", icon: <Braces size={24} />, level: "Intermediate" },
  { name: "HTML", icon: <Globe size={24} />, level: "Advanced" },
  { name: "CSS", icon: <Layers size={24} />, level: "Advanced" },
  { name: "React", icon: <Box size={24} />, level: "Intermediate" },
  { name: "Node", icon: <Cpu size={24} />, level: "Advanced" },
  { name: "MongoDB", icon: <Database size={24} />, level: "Intermediate" },
];

const Skills = () => {
  return (
    <section className="growthzi-skills">
      <div className="skills-container">
        {/* Title style matching aboutMe() */}
        <h2 className="skills-title">
          skills<span>()</span>
        </h2>

        <div className="growthzi-skills-grid">
          {skillsData.map((skill) => (
            <div key={skill.name} className="growthzi-skills-card">
              <div className="skill-info">
                <h3>{skill.name}</h3>
                <span className="skill-level">{skill.level}</span>
              </div>
              <div className="skill-icon-box">
                {skill.icon}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;