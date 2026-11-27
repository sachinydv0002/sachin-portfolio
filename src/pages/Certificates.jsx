import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../CSS/Certificates.css";

// ✅ Certificates data (added URLs for View button)
const CERTS = {
  tech: [
    {
      title: "Data Analyst",
      org: "Novitech R&D Pvt. Ltd.",
      date: "Dec 2025 - Feb 2026",
      img: "/certs/novitech.png",
      link: "/certs/novitech.png",
    },
    {
      title: "Web Design Technologies",
      org: "Polytropic Services Pvt. Ltd",
      date: "Jun 2025",
      img: "/certs/polytropic.jpg",
      link: "/certs/polytropc.jpg",
    },
    {
      title: "Deloitte Data Analytics Job Simulation",
      org: "Deloitte via Forage",
      date: "February 2026",
      img: "/certs/Deloitte.jpg",
      link: "/certs/Deloitte.jpg",
    }
  ],
  other: [
    {
      title: "Data Analytics MasterClass (30 Days)",
      org: "NoviTech R&D Pvt. Ltd",
      date: "Jan – Feb 2026",
      img: "/certs/novitech1.png",
      link: "/certs/novitech1.png"
    },
    {
      title: "Introduction to IoT and Digital Transformation",
      org: "Cisco Networking Academy",
      date: "Jan 2026",
      img: "/certs/cisco.png",
      link: "/certs/cisco.png",
    },
    {
      title: "Frontend Developer (React)",
      org: "HackerRank",
      date: "Feb 2026",
      img: "/certs/hackerrank.png",
      link: "/certs/hackerrank.png",
    },
  ],
};

export default function Certificates() {
  const [tab, setTab] = useState("tech");
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="certs-section container">
      <div className="certs-card card">
        <h2>
          Certificates 🏅
        </h2>
        <p className="lead">
          Explore my certifications — technical & others.
        </p>

        {/* Tabs */}
        <div className="certs-tabs">
          {["tech", "other"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={tab === t ? "tab active" : "tab"}
            >
              {t === "tech" ? "Tech" : "Others"}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div
          className="certs-grid"
        >
          <AnimatePresence>
            {CERTS[tab].map((c, idx) => (
              <motion.div
                key={c.title}
                className="cert card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 15px rgba(0, 123, 255, 0.4)",
                }}
              >
                <img
                  src={c.img}
                  alt={c.title}
                />
                <strong>{c.title}</strong>
                <div className="muted">
                  {c.org} • {c.date}
                </div>

                <div style={{ marginTop: 12 }}>
                  <button
                    className="btn"
                    onClick={() => setSelectedCert(c)}
                  >
                    View
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.img
              src={selectedCert.img}
              alt={selectedCert.title}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
