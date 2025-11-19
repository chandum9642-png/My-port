import React from "react";
import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaDatabase,
  FaAws,
  FaGraduationCap,
  FaServer,
} from "react-icons/fa";
import "../styles/Skills.css";

interface SkillCategory {
  category: string;
  skills: string[];
  icon: React.ReactNode;
}

const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      category: "Core Backend",
      skills: [
        "Java",
        "Spring Boot",
        "Spring Core",
        "Microservices",
        "REST APIs",
        "GraphQL",
        "Multithreading",
      ],
      icon: <FaJava />,
    },
    {
      category: "Frontend",
      skills: [
        "React.js",
        "Angular",
        "TypeScript",
        "Redux",
        "HTML5",
        "CSS3",
        "Material UI",
      ],
      icon: <FaReact />,
    },
    {
      category: "Databases",
      skills: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "CosmosDB",
        "Redis",
        "Elasticsearch",
      ],
      icon: <FaDatabase />,
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "AWS",
        "Azure",
        "Docker",
        "Kubernetes",
        "Jenkins",
        "GitHub Actions",
        "Terraform",
      ],
      icon: <FaAws />,
    },
    {
      category: "Messaging & Events",
      skills: ["Apache Kafka", "RabbitMQ", "JMS", "Event-Driven Architecture"],
      icon: <FaServer />,
    },
    {
      category: "Testing & Security",
      skills: [
        "JUnit",
        "Mockito",
        "Jest",
        "OAuth 2.0",
        "JWT",
        "Spring Security",
        "TDD",
      ],
      icon: <FaGraduationCap />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Skills & Expertise
        </motion.h2>

        <motion.div
          className="skills-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {skillCategories.map((cat, index) => (
            <motion.div
              key={index}
              className="skill-card"
              variants={itemVariants}
            >
              <div className="skill-icon">{cat.icon}</div>
              <h3>{cat.category}</h3>
              <ul className="skill-list">
                {cat.skills.map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="tech-stack"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Technology Stack</h3>
          <div className="tech-badges">
            {[
              "Java",
              "Spring Boot",
              "React",
              "Node.js",
              "PostgreSQL",
              "MongoDB",
              "Docker",
              "Kubernetes",
              "AWS",
              "Azure",
              "Kafka",
              "GraphQL",
            ].map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
