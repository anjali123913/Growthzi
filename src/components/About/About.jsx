import React from "react";
import "./about.css";
import avatar from "../../assets/images/avatar.png";
// Icons ke liye aap image ya React Icons use kar sakte hain
import { Code2, Braces } from "lucide-react"; 

const About = () => {
  return (
    <section className="growthzi-about-section">
      {/* --- Part 1: Hero & Stats --- */}
      <div className="hero-container">
        <div className="hero-text-content">
          <p className="sub-text">Hello, i am</p>
          <h1 className="main-name">&lt; John <br /> Doe /&gt;</h1>
          <h2 className="main-role">Backend Developer</h2>
          
          <div className="stats-row">
            <div className="stat-box">
              <span className="stat-num">5</span>
              <p>YEARS OF <br/> EXPERIENCE</p>
            </div>
            <div className="stat-box">
              <span className="stat-num">13</span>
              <p>PROJECTS COMPLETED <br/> AROUND THE WORLD</p>
            </div>
          </div>
        </div>

        <div className="hero-image-content">
          <div className="avatar-circle">
            <img src={avatar} alt="John Doe" className="profile-img" />
       
          </div>
        </div>
      </div>

      {/* --- Part 2: About Me & Cards --- */}
      <div className="about-details-container">
        <div className="about-text-area">
          <h2 className="about-title">aboutMe<span>()</span></h2>
          <p className="about-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Integer velit turpis, finibus eu condimentum ut, posuere at ipsum. 
            Maecenas vel consequat mauris. Quisque sodales ipsum aliquet aliquam placerat. 
            Proin varius condimentum sapien. Mauris quis elit nibh.
          </p>
        </div>

        <div className="about-cards-area">
          <div className="info-card">
            <div className="card-info">
              <h3>Backend Developer</h3>
              <a href="#projects">Projects</a>
            </div>
            <div className="card-icon"><Code2 size={32} /></div>
          </div>

          <div className="info-card">
            <div className="card-info">
              <h3>Freelancer</h3>
              <a href="#hire">Hire me!</a>
            </div>
            <div className="card-icon"><Braces size={32} /></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;