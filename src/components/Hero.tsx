import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "../styles/Hero.css";

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Chandu_Marru_Resume.pdf";
    link.download = "Chandu_Marru_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewWork = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants} className="hero-title">
          Hi, I'm <span className="highlight">Chandu Marru</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="hero-subtitle">
          Senior Java Full Stack Developer with 8+ Years of Experience
        </motion.p>

        <motion.p variants={itemVariants} className="hero-description">
          Building scalable enterprise applications across banking, finance,
          healthcare, and retail domains. Specialized in Java, Spring Boot,
          Microservices, React.js, and cloud-native architectures.
        </motion.p>

        <motion.div variants={itemVariants} className="hero-buttons">
          <button className="btn btn-primary" onClick={handleViewWork}>
            View My Work
          </button>
          <button className="btn btn-secondary" onClick={handleDownloadResume}>
            Download Resume
          </button>
        </motion.div>

        <motion.div variants={itemVariants} className="hero-social">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <FaLinkedin />
          </a>
          <a href="mailto:chandu@example.com" className="social-link">
            <FaEnvelope />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-image"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="avatar-placeholder">
          <span>CM</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
