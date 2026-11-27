import React from "react";
import { motion } from "framer-motion";
import "../CSS/Resume.css";

export default function Resume() {
  const resumePath = "/Sachin-Resume.pdf";

  const skills = [
    "Python",
    "C",
    "C++",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "SQL",
    "MySQL",
    "MongoDB",
    "Power BI",
    "Excel",
    "Git",
    "Problem Solving",
    "Teamwork",
    "Adaptability",
    "Communication"
  ];

  const profileLinks = [
    { name: "🏆 LeetCode", link: "https://leetcode.com/u/sachinydv0002/" },
    { name: "💻 GitHub", link: "https://github.com/sachinydv0002/" },
    { name: "💼 LinkedIn", link: "https://www.linkedin.com/in/sachinydv0002/" },
  ];

  return (
    <section id="resume" className="container resume-container">
      <motion.div
        className="card resume-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="resume-title"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          📄 Resume
        </motion.h2>

        <motion.p
          className="resume-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          A quick glance at my journey.
        </motion.p>

        <motion.div
          className="resume-profile"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="profile-info">
            <h3>👨‍💻 SACHIN KUMAR</h3>
            <p className="profile-degree">B.Tech — Computer Science &amp; Engineering</p>
            <p>📍 Bakhtiyarpur, Patna, Bihar</p>
            <p>✉️ sachincseiot@gmail.com | 📞 +91 7549171480</p>
          </div>
          <div className="profile-summary">
            <strong>Professional Summary:</strong>
            <p>
              B.Tech student with a strong interest in Data Analytics and Full Stack Development. Skilled in Python, SQL, Power BI, and modern web technologies. Passionate about building data-driven applications and solving real-world problems through technology.
            </p>
          </div>
        </motion.div>

        <div className="resume-section resume-about" id="about">
          <h3>About Me</h3>
          <p>
            Hi, I’m <strong>Sachin Kumar</strong> — a passionate{" "}
            <strong>Data Analyst</strong> and{" "}
            <strong>Full Stack Developer</strong> who enjoys turning data into meaningful insights and building scalable web applications. I’m deeply interested in how data-driven solutions and modern technologies can solve real-world problems and create impactful digital experiences.
          </p>
          <p>
            Beyond coding, I enjoy exploring design, experimenting with UI interactions,
            and creating clean, user-friendly experiences. I like blending{" "}
            <strong>creativity</strong> with{" "}
            <strong>technical problem-solving</strong> to build solutions that are both
            functional and visually engaging.
          </p>
          <p>
            B.Tech student with hands-on experience in Data Analytics and Full Stack Development. Proficient in Python, SQL, Power BI, and modern web technologies. Seeking opportunities to apply my skills and contribute to real-world projects and impactful solutions.
          </p>
        </div>

        <div className="resume-section education-section">
          <h3>🎓 Education</h3>
          <div className="education-cards">
            <article className="education-card">
              <h4>B.Tech in Computer Science &amp; Engineering</h4>
              <p><strong>Bihar Engineering University</strong> — Bakhtiyarpur, Patna</p>
              <p>4th Year (Pursuing) | CGPA: 8.41</p>
              <p>2024 – 2027</p>
            </article>
            <article className="education-card">
              <h4>Diploma in Electronics Engineering</h4>
              <p><strong>Ganga Memorial College of Polytechnic</strong> — Harnaut, Nalanda</p>
              <p>(SBTE, Patna)</p>
              <p>State Board of Technical Education, Bihar | CGPA: 8.4</p>
              <p>2021-2024</p>
            </article>
            <article className="education-card">
              <h4>SECONDARY SCHOOL</h4>
              <p><strong>S. U. V. Sarvoday Nagar Banka</strong> — Bihar</p>
              <p>(BSEB Board)</p>
              <p>Bihar Secondary Examination Board, Patna | Percentage: 84%</p>
              <p>2016-2021</p>
              <p>Completed in 2021</p>
            </article>
          </div>
        </div>

        <div className="resume-section">
          <h3>💼 Projects</h3>
          <ul className="resume-list">
            <li>1️⃣ Siva AI – AI-Powered Study Assistant (React + FastAPI + Gemini)</li>
            <li>2️⃣ DriveX – Full Stack File Management Application (MERN Stack)</li>
            <li>3️⃣ ByteBazaar – Full Stack E-commerce Application (PERN Stack)</li>
            <li>4️⃣ Mobile Sales Dashboard – Data Analysis using Power BI</li>
            <li>5️⃣ IPL Data Analysis Dashboard (2008-2025)</li>
            <li>6️⃣ Flipkart UI Clone (HTML + CSS + JS)</li>
            <li>7️⃣ Personal Portfolio Website (React)</li>
          </ul>
        </div>

        <div className="resume-section">
          <h3>⚙️ Skills</h3>
          <div className="skills-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="resume-links">
          {profileLinks.map((site) => (
            <a key={site.name} href={site.link} target="_blank" rel="noreferrer">
              {site.name}
            </a>
          ))}
        </div>

        <motion.div
          className="resume-viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <iframe
            src={`${resumePath}#view=FitH`}
            title="Sachin Kumar Resume"
            className="resume-viewer__pdf"
            aria-label="Resume preview"
          />
          <div className="resume-viewer__fallback">
            <a href={resumePath} target="_blank" rel="noreferrer" className="btn">
              Open Resume in New Tab
            </a>
          </div>
        </motion.div>

        <a href={resumePath} download className="resume-download">
          ⬇️ Download Resume
        </a>
      </motion.div>
    </section>
  );
}
