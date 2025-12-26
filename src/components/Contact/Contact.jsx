import React from "react";
import "./contact.css";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="growthzi-contact">
      <h2 className="contact-title">Contact<span>()</span></h2>
      
      <div className="growthzi-contact-wrapper">
        {/* Left Side: Map & Info */}
        <div className="growthzi-contact-info">
          <div className="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.562065053423!2d77.2273!3d28.6129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzQ2LjQiTiA3N8KwMTMnMzguMyJF!5e0!3m2!1sen!2sin!4v1625555555555!5m2!1sen!2sin" 
              width="100%" height="250" style={{ border: 0, borderRadius: "15px" }} 
              allowFullScreen="" loading="lazy">
            </iframe>
          </div>
          
          <div className="info-details">
            <div className="info-item">
              <Mail className="info-icon" />
              <div>
                <p>Email</p>
                <span>john.doe@example.com</span>
              </div>
            </div>
            <div className="info-item">
              <Phone className="info-icon" />
              <div>
                <p>Phone</p>
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="growthzi-contact-form-container">
          <form className="growthzi-contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="send-btn">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;