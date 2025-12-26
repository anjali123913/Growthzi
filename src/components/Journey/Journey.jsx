import React from "react";
import "./journey.css";

const journeyData = [
  { id: 1, title: "lorem ipsum", desc: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.", side: "left" },
  { id: 2, title: "lorem ipsum", desc: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.", side: "right" },
  { id: 3, title: "lorem ipsum", desc: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.", side: "left" },
  { id: 4, title: "lorem ipsum", desc: "Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.", side: "right" },
];

const Journey = () => {
  return (
    <section className="growthzi-journey">
      <div className="journey-header">
        <h2 className="journey-title">Journey<span>()</span></h2>
      </div>

      <div className="journey-container">
        {/* Central Vertical Line */}
        <div className="center-line"></div>

        {journeyData.map((item) => (
          <div key={item.id} className={`journey-item ${item.side}`}>
            {/* The Dot on the line */}
            <div className="dot"></div>
            
            <div className="journey-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button className="visit-btn">Go to website</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Journey;