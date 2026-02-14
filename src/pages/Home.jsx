import React from 'react';
import { FaDownload, FaLinkedin, FaGithub, FaEnvelope, FaUserCircle } from 'react-icons/fa';
import '../styles/Home.css';
import CertBadge from '../components/CertBadge';

const Home = () => {
  return (
    <div className="resume-grid container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="profile-header">
          <div className="profile-avatar">
            <FaUserCircle />
          </div>
          <h2>Gary Walls</h2>
          <p>Full Stack Developer</p>
          
          <div className="contact-links">
            <a href="#" aria-label="LinkedIn"><FaLinkedin size={24} /></a>
            <a href="#" aria-label="GitHub"><FaGithub size={24} /></a>
            <a href="mailto:email@example.com" aria-label="Email"><FaEnvelope size={24} /></a>
          </div>
        </div>

        <div className="section">
          <h3>Skills</h3>
          <ul>
            <li>React & Vite</li>
            <li>JavaScript (ES6+)</li>
            <li>HTML5 & CSS3</li>
            <li>Node.js</li>
            <li>Azure</li>
            <li>Power Platform</li>
          </ul>
        </div>
        
        <div className="section">
          <h3>Languages</h3>
          <ul>
            <li>English (Native)</li>
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        <section className="summary">
          <h2>Profile</h2>
          <p>
            Passionate developer with experience in building web applications using modern technologies.
            Dedicated to creating clean, efficient, and user-friendly solutions. 
            (Placeholder text - waiting for user resume content).
          </p>
        </section>

        <section className="experience">
          <h2>Experience</h2>
          <div className="job">
            <h3>Senior Developer</h3>
            <p className="company">Tech Corp | 2023 - Present</p>
            <ul>
              <li>Lead a team of 5 developers.</li>
              <li>Architected new microservices.</li>
            </ul>
          </div>
          <div className="job">
            <h3>Junior Developer</h3>
            <p className="company">Startup Inc | 2021 - 2023</p>
            <ul>
              <li>Developed frontend using React.</li>
              <li>Implemented REST APIs.</li>
            </ul>
          </div>
        </section>

        <section className="education">
          <h2>Education</h2>
          <div className="edu">
            <h3>BS Computer Science</h3>
            <p>University of Knowledge | 2019 - 2023</p>
          </div>
        </section>

        <section className="certifications">
            <h2>Certifications</h2>
            <div className="cert-grid">
                <CertBadge 
                  title="Azure Developer Associate" 
                  issuer="Microsoft" 
                  link="https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/"
                />
                <CertBadge 
                  title="Power Platform Fundamentals" 
                  issuer="Microsoft" 
                  link="https://learn.microsoft.com/en-us/credentials/certifications/power-platform-fundamentals/"
                />
            </div>
        </section>

        <div className="actions" style={{ marginTop: '2rem' }}>
          <button className="download-btn" onClick={() => window.print()}>
            <FaDownload /> Download / Print Resume
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
