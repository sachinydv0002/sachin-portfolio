import React from "react";
import { motion } from "framer-motion";
import "../CSS/Skills.css";

const SKILLS = [
  {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "C",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  },
  {
    name: "C++",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  {
    name: "Java",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "HTML",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Bootstrap",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
  {
    name: "Node.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  {
    name: "FastAPI",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "MySQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "PostgreSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "MongoDB",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "SQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "Git",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "AWS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },
  {
    name: "REST APIs",
    logo: "https://img.icons8.com/color/48/api-settings.png",
  },
  {
    name: "JWT",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jwt/jwt-original.svg",
  },
  {
    name: "OpenCV",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/32/OpenCV_Logo_with_text_svg_version.svg",
  },
  {
    name: "Scikit-learn",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
  },
  {
    name: "Excel",
    logo: "https://img.icons8.com/color/48/microsoft-excel-2019.png",
  },
  {
    name: "Power BI",
    logo: "https://img.icons8.com/color/48/power-bi.png",
  },
  {
    name: "Pandas",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  },
  {
    name: "NumPy",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
  },
];

const ROWS = [
  [
    {
      title: "Programming Languages",
      items: ["Python", "C", "C++", "Java"],
    },
    {
      title: "Web Technologies",
      items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
    },
    {
      title: "Backend & APIs",
      items: [
        "Node.js",
        "Express.js",
        "FastAPI",
        "REST APIs",
        "JWT Authentication",
      ],
    },
    {
      title: "Databases",
      items: ["MySQL", "PostgreSQL", "MongoDB", "SQL"],
    },
  ],
  [
    {
      title: "Data, AI & Tools",
      items: [
        "Power BI",
        "Excel",
        "Pandas",
        "NumPy",
        "OpenCV",
        "Scikit-learn",
      ],
    },
    {
      title: "Cloud & Development",
      items: ["AWS", "Git", "GitHub"],
    },
    {
      title: "Core Concepts",
      items: [
        "Data Structures & Algorithms",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "Artificial Intelligence",
      ],
    },
    {
      title: "Soft Skills",
      items: [
        "Problem Solving",
        "Teamwork",
        "Communication",
        "Adaptability",
        "Time Management",
      ],
    },
  ],
];

export default function Skills() {
  return (
    <section className="skills-container" id="skills">

      {/* Header */}
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl text-cyan-400 font-semibold mb-3">
          My Skills
        </h2>

        <div className="w-28 h-[2px] bg-cyan-400 mx-auto mb-6"></div>

        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          ✨ Technical expertise blended with creativity — explore my core
          competencies below.
        </p>
      </motion.div>


      {/* Skill Icons */}
      <motion.div
        className="skills-stage"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {SKILLS.map((skill, index) => (
          <motion.div
            key={skill.name}
            className="skill-circle"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              delay: index * 0.05,
              duration: 0.5,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.08,
              boxShadow: "0 0 24px rgba(0,255,255,0.28)",
            }}
            viewport={{ once: true }}
          >
            <motion.img
              src={skill.logo}
              alt={skill.name}
              className="skill-icon"
              loading="lazy"
              whileHover={{
                filter:
                  "drop-shadow(0 0 12px rgba(0,255,255,0.9)) brightness(1.6)",
                rotate: [0, 6, -6, 0],
                transition: { duration: 0.5 },
              }}
            />

            <span className="skill-name">{skill.name}</span>
          </motion.div>
        ))}
      </motion.div>


      {/* Skills Categories */}
      <div className="skills-table">
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="skills-row">
            {row.map((column, columnIndex) => (
              <motion.div
                key={column.title}
                className="skill-box"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.04 }}
                transition={{
                  duration: 0.6,
                  delay: (rowIndex + columnIndex) * 0.1,
                }}
                viewport={{ once: true }}
              >
                <h3>{column.title}</h3>

                <ul>
                  {column.items.map((item, index) => (
                    <motion.li
                      key={`${column.title}-${index}`}
                      whileHover={{
                        x: 6,
                        color: "#00ffc8",
                      }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ))}
      </div>

    </section>
  );
}
