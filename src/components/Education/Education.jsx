import "./education.css";

const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    university: "XYZ University,",
    duration: "2020 – 2024",
    details: [
      "Specialized in Backend Development, Database Management & Distributed Systems",
      "Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, Software Engineering, Web Technologies"
    ]
  },
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    university: "XYZ University, 2020 – 2024",
    duration: "2020 – 2024",
    details: [
      "Specialized in Backend Development, Database Management & Distributed Systems",
      "Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, Software Engineering, Web Technologies"
    ]
  }
];

const Education = () => {
  return (
    <section className="growthzi-education">
      <h2 className="edu-title">Education<span>()</span></h2>

      <div className="growthzi-education-list">
        {educationData.map((edu, index) => (
          <div key={index} className="growthzi-education-item">
            <div className="edu-main-info">
              <div className="edu-text-group">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-university">{edu.university}</p>
                <ul className="edu-bullets">
                  {edu.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
              <div className="edu-year">{edu.duration}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;