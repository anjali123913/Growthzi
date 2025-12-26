import React from "react";
import "./testimonials.css";
import clientImg from "../../assets/images/client.png"; // Priya Sharma image path

const testimonialData = [
  {
    name: "Priya Sharma",
    role: "Product Manager",
    text: "Working with Akarshak has been effortless. He understands requirements quickly, communicates clearly, and provides clean backend code with strong database structure. His API designs are exceptionally efficient and well-documented.",
  },
  {
    name: "Priya Sharma",
    role: "Product Manager",
    text: "Working with Akarshak has been effortless. He understands requirements quickly, communicates clearly, and provides clean backend code with strong database structure. His API designs are exceptionally efficient and well-documented.",
  },
  {
    name: "Priya Sharma",
    role: "Product Manager",
    text: "Working with Akarshak has been effortless. He understands requirements quickly, communicates clearly, and provides clean backend code with strong database structure. His API designs are exceptionally efficient and well-documented.",
  },
];

const Testimonials = () => {
  return (
    <section className="growthzi-testimonials">
      <h2 className="testimonials-title">Testimonials<span>()</span></h2>

      <div className="growthzi-testimonials-grid">
        {testimonialData.map((item, index) => (
          <div key={index} className={`growthzi-testimonial-card ${index === 1 ? 'featured' : ''}`}>
            <div className="card-header">
              <div className="client-image-container">
                <img src={clientImg} alt={item.name} loading="lazy" />
              </div>
              <div className="client-info">
                <h3 className="client-name">{item.name},</h3>
                <span className="client-role">{item.role}</span>
              </div>
            </div>
            <p className="testimonial-body">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;