import React, { useState } from "react";
import "./header.css";
// Icons ke liye aap FontAwesome ya Lucide use kar sakte hain, abhi text rakha hai
import { Menu, X, Linkedin, Github, Mail } from "lucide-react"; 

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="growthzi-header">
      <nav className="growthzi-header-nav">
        <div className="growthzi-header-logo">
        <a href="/">
              <span className="grey">JOHN</span><span className="white">DOE</span>
        </a>
        </div>

        {/* Desktop Menu */}
        <ul className={`growthzi-header-menu ${isOpen ? "open" : ""}`}>
            {/* Mobile Close Button */}
            <li className="mobile-only close-btn" onClick={() => setIsOpen(false)}><X /></li>
            
            <li><a href="/about">About</a></li>
            <li><a href="/skills">Skills</a></li>
            <li><a href="/projects">Projects</a></li>
            <li className="social-link"><Linkedin size={18}/> Linkedin</li>
            <li className="social-link"><Github size={18}/> Github</li>
           
        </ul>

        <div className="nav-right-desktop">
             <div className="social-links-desktop">
                <span><Linkedin size={18}/> Linkedin</span>
                <span><Github size={18}/> Github</span>
             </div>
            <a href="/contact">
             <button className="contact-me-btn"><Mail size={18}/> Contact me</button></a>
        </div>

        {/* Hamburger for Mobile */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <Menu color="white" />
        </div>
      </nav>

   
    </header>
  );
};

export default Header;