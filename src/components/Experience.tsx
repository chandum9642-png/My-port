import React from "react";
import { motion } from "framer-motion";
import "../styles/Experience.css";

interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  description: string[];
  technologies: string[];
}

const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      company: "Comcast",
      position: "Prompt Engineer / Java Full Stack Developer",
      duration: "October 2025 – Present",
      description: [
        "Working on full-stack solutions and prompt engineering for intelligent enterprise-grade interfaces",
        "Building scalable digital media platform solutions with modern technologies",
        "Developing intelligent systems using AI/ML and advanced prompt engineering techniques",
      ],
      technologies: [
        "Java",
        "React",
        "Node.js",
        "Prompt Engineering",
        "Cloud Services",
        "Microservices",
      ],
    },
    {
      company: "TD Bank",
      position: "Senior Full Stack Developer",
      duration: "September 2024 – September 2025",
      description: [
        "Architected banking microfrontends with real-time dashboards and advanced state management",
        "Integrated WebSockets for real-time updates across multiple devices",
        "Optimized performance using SSR, ISR, lazy-loading, and code-splitting to reduce bundle size",
        "Delivered secure, enterprise-grade UI components with modern front-end technologies",
      ],
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "WebSocket",
        "Node.js",
        "PostgreSQL",
        "AWS",
      ],
    },
    {
      company: "Win Supply",
      position: "Senior Full Stack Developer",
      duration: "July 2023 – August 2024",
      description: [
        "Developed modular microfrontend applications for supply chain operations",
        "Integrated SAP and Infor CloudSuite with real-time inventory tracking and predictive analytics",
        "Improved responsiveness with caching strategies, dynamic theming, and WebSocket-based updates",
        "Enhanced reliability during peak load periods in large-scale operational environments",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "SAP Integration",
        "Real-time Analytics",
        "Docker",
      ],
    },
    {
      company: "AIG",
      position: "Full Stack Developer",
      duration: "April 2022 – February 2023",
      description: [
        "Modernized insurance claims and risk management portals",
        "Built secure OAuth-based integrations and accessible UI components",
        "Implemented real-time policy updates and improved user experience across platforms",
        "Delivered solutions used by thousands of policyholders and internal users",
      ],
      technologies: [
        "Java",
        "Spring Security",
        "React",
        "OAuth 2.0",
        "MongoDB",
        "Azure",
      ],
    },
    {
      company: "EWall Solutions",
      position: "Software Developer",
      duration: "January 2017 – November 2021",
      description: [
        "Developed scalable Java applications using Spring Framework and microservices architecture",
        "Built serverless components and enterprise integrations for enterprise clients",
        "Contributed to both front-end and back-end development with Java, JavaScript, and cloud services",
        "Applied MVC, TDD, and CI/CD practices to deliver stable, maintainable solutions",
      ],
      technologies: [
        "Java",
        "Spring Framework",
        "JavaScript",
        "Microservices",
        "AWS Lambda",
        "Jenkins",
      ],
    },
  ];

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
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="experience" id="experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.h2>

        <motion.div
          className="experience-timeline"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="experience-item"
              variants={itemVariants}
            >
              <div className="timeline-marker">
                <div className="marker-circle"></div>
              </div>
              <div className="experience-content">
                <h3>{exp.position}</h3>
                <p className="company">{exp.company}</p>
                <p className="duration">{exp.duration}</p>

                <ul className="responsibilities">
                  {exp.description.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </ul>

                <div className="tech-used">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
