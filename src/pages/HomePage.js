import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>ATS Friendly Resume</h1>
        <Link to="/login"><button className="hero-btn">ATS Friendly Resume</button></Link>
      </section>

      <section className="team">
        <h2>Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src="/images/ayushiPic.jpg" alt="Ayushi"/>
            <h4>Ayushi</h4>
             <h3>Frontend Development (React.js)</h3>
      <ul>
        <li>Designs and implements the user interface using React.js.</li>
        <li>Collaborates with the team to ensure seamless integration of frontend and backend.</li>
        <li>Implements responsive design and ensures cross-browser compatibility.</li>
      </ul>

          </div>
          <div className="team-member">
            <img src="/images/ananyaPic.jpg" alt="Ananya"/>
            <h4>Ananya</h4>
           <h3>Backend Development (Node.js)</h3>
      <ul>
        <li>Designs and implements server-side logic and database integration using Node.js.</li>
        <li>Ensures secure data storage and retrieval using MongoDB.</li>
        <li>Develops RESTful APIs for communication between frontend and backend.</li>
      </ul>

          </div>
          <div className="team-member">
            <img src="/images/arpitPic.jpg" alt="Arpit"/>
            <h4>Arpit</h4>
            <h3>Database Management (MongoDB)</h3>
      <ul>
        <li>Designs and implements the database schema for resume and portfolio data.</li>
        <li>Ensures data consistency and integrity.</li>
        <li>Collaborates with the backend developer to implement data models and queries.</li>
      </ul>

          </div>
          <div className="team-member">
            <img src="/images/amanPic.jpg" alt="Aman"/>
            <h4>Aman</h4>
            <h3>AI Integration (OpenAI)</h3>
      <ul>
        <li>Integrates OpenAI's language models to generate ATS-friendly resume content.</li>
        <li>Develops algorithms for parsing and analyzing job descriptions.</li>
        <li>Collaborates with the team to integrate AI features into the application.</li>
      </ul>

          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
