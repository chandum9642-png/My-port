import React from "react";
import { motion } from "framer-motion";
import "../styles/About.css";

const About: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="about" id="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          <motion.div className="about-text" variants={fadeInUp}>
            <p>
              I'm a Senior Java Full Stack Developer with 8+ years of hands-on
              experience in designing and maintaining enterprise-level
              applications. My expertise spans across banking, finance,
              healthcare, and retail domains.
            </p>

            <p>
              I specialize in building scalable microservices architectures,
              designing RESTful and GraphQL APIs, and developing modern frontend
              applications. My passion lies in writing clean, maintainable,
              production-ready code that solves real-world business problems.
            </p>

            <p>
              Throughout my career, I've successfully led technical initiatives,
              mentored junior developers, and contributed to architectural
              decisions that enhanced system reliability and performance. I'm
              proficient in cloud platforms (AWS, Azure), containerization
              (Docker, Kubernetes), and CI/CD automation.
            </p>

            <p>
              My approach is agile-driven, with a strong focus on test-driven
              development, security, and maintainability. I thrive in
              collaborative environments and believe in clear communication and
              documentation.
            </p>
          </motion.div>

          <motion.div className="about-highlights" variants={fadeInUp}>
            <div className="highlight-box">
              <h3>8+</h3>
              <p>Years of Experience</p>
            </div>
            <div className="highlight-box">
              <h3>50+</h3>
              <p>Projects Delivered</p>
            </div>
            <div className="highlight-box">
              <h3>15+</h3>
              <p>Technologies Mastered</p>
            </div>
            <div className="highlight-box">
              <h3>100%</h3>
              <p>Dedication to Quality</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
