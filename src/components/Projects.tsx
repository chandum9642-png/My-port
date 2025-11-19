import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "../styles/Projects.css";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  live?: string;
  highlights: string[];
  codeSnippet?: string;
  codeLanguage?: string;
}

const Projects: React.FC = () => {
  const [expandedProject, setExpandedProject] = React.useState<number | null>(
    null
  );
  const projects: Project[] = [
    {
      title: "Microservices Payment Gateway",
      description:
        "Enterprise-grade payment processing system with distributed architecture handling millions of transactions daily.",
      image: "💳",
      technologies: [
        "Java",
        "Spring Boot",
        "Kafka",
        "PostgreSQL",
        "Docker",
        "Kubernetes",
      ],
      github: "https://github.com/chandurao77/payment-gateway",
      live: "https://payment-gateway-demo.herokuapp.com",
      highlights: [
        "Processed 2M+ daily transactions with 99.9% uptime",
        "Reduced latency by 40% through optimization",
        "Implemented distributed transaction management",
      ],
      codeSnippet: `@Service
@Transactional
public class PaymentProcessor {
  @Autowired
  private KafkaTemplate<String, PaymentEvent> kafkaTemplate;
  
  public PaymentResponse processPayment(PaymentRequest request) {
    try {
      Payment payment = validateAndCreatePayment(request);
      kafkaTemplate.send("payments-topic", payment.getId(), 
        new PaymentEvent(payment));
      return new PaymentResponse(payment.getId(), "PROCESSING");
    } catch (Exception e) {
      handlePaymentFailure(request, e);
    }
  }
}`,
      codeLanguage: "java",
    },
    {
      title: "Healthcare Data Analytics Platform",
      description:
        "Real-time analytics platform for healthcare data aggregation and visualization with GraphQL APIs.",
      image: "🏥",
      technologies: [
        "React",
        "GraphQL",
        "Node.js",
        "MongoDB",
        "AWS",
        "Elasticsearch",
      ],
      github: "https://github.com/chandurao77/healthcare-analytics",
      live: "https://healthcare-analytics.vercel.app",
      highlights: [
        "Real-time data processing for 100K+ daily users",
        "Interactive dashboards with React and Redux",
        "GraphQL API for flexible data querying",
      ],
      codeSnippet: `const GET_PATIENT_ANALYTICS = gql\`
  query GetPatientAnalytics($patientId: ID!) {
    patient(id: $patientId) {
      id
      name
      records {
        date
        bloodPressure
        glucose
        heartRate
      }
      insights {
        riskScore
        recommendations
      }
    }
  }
\`;

export function PatientDashboard({ patientId }) {
  const { data, loading } = useQuery(GET_PATIENT_ANALYTICS, {
    variables: { patientId }
  });
  return <Analytics data={data} />;
}`,
      codeLanguage: "typescript",
    },
    {
      title: "E-Commerce Platform Backend",
      description:
        "Scalable REST API for e-commerce platform managing inventory, orders, and customer interactions.",
      image: "🛍️",
      technologies: [
        "Java",
        "Spring Boot",
        "MySQL",
        "Redis",
        "AWS S3",
        "Docker",
      ],
      github: "https://github.com/chandurao77/ecommerce-backend",
      live: "https://ecommerce-api.herokuapp.com/swagger-ui.html",
      highlights: [
        "Managed 500K+ product SKUs",
        "Implemented caching layer reducing DB queries by 60%",
        "Comprehensive Swagger API documentation",
      ],
      codeSnippet: `@RestController
@RequestMapping("/api/products")
public class ProductController {
  @Autowired
  private ProductService productService;
  @Autowired
  private RedisTemplate<String, Product> redisTemplate;
  
  @GetMapping("/{id}")
  @Cacheable(value = "products", key = "#id")
  public ResponseEntity<Product> getProduct(@PathVariable Long id) {
    String cacheKey = "product:" + id;
    Product cached = redisTemplate.opsForValue().get(cacheKey);
    if (cached != null) return ResponseEntity.ok(cached);
    
    Product product = productService.findById(id);
    redisTemplate.opsForValue().set(cacheKey, product, 
      Duration.ofHours(24));
    return ResponseEntity.ok(product);
  }
}`,
      codeLanguage: "java",
    },
    {
      title: "Retail Analytics Dashboard",
      description:
        "Interactive analytics dashboard for retail chain with real-time reporting and business intelligence.",
      image: "📊",
      technologies: [
        "Angular",
        "TypeScript",
        "Spring Boot",
        "PostgreSQL",
        "Chart.js",
      ],
      github: "https://github.com/chandurao77/retail-analytics",
      live: "https://retail-analytics.netlify.app",
      highlights: [
        "Real-time sales analytics across 200+ stores",
        "Advanced filtering and drill-down capabilities",
        "Responsive design for mobile and desktop",
      ],
      codeSnippet: `import { Component, OnInit } from '@angular/core';
import { AnalyticsService } from './analytics.service';
import { ChartOptions } from 'chart.js';

@Component({
  selector: 'app-sales-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class SalesDashboardComponent implements OnInit {
  chartOptions: ChartOptions = { responsive: true };
  salesData: any;
  
  constructor(private analyticsService: AnalyticsService) {}
  
  ngOnInit() {
    this.analyticsService.getRealtimeSales()
      .subscribe(data => {
        this.salesData = data;
        this.updateChart();
      });
  }
}`,
      codeLanguage: "typescript",
    },
    {
      title: "Event-Driven Notification System",
      description:
        "Asynchronous notification platform using Apache Kafka for multi-channel event processing and delivery.",
      image: "📬",
      technologies: [
        "Java",
        "Spring Boot",
        "Apache Kafka",
        "RabbitMQ",
        "MongoDB",
        "Docker",
      ],
      github: "https://github.com/chandurao77/notification-system",
      live: "https://notification-system-api.herokuapp.com",
      highlights: [
        "Processed 1M+ events daily with <100ms latency",
        "Multi-channel notification delivery (Email, SMS, Push)",
        "Fault-tolerant architecture with dead-letter queues",
      ],
      codeSnippet: `@Component
@EnableKafka
public class NotificationConsumer {
  @Autowired
  private EmailService emailService;
  @Autowired
  private SMSService smsService;
  
  @KafkaListener(topics = "notification-events", 
    groupId = "notification-group")
  public void consume(NotificationEvent event) {
    try {
      switch(event.getChannel()) {
        case EMAIL:
          emailService.send(event.getRecipient(), event);
          break;
        case SMS:
          smsService.send(event.getRecipient(), event);
          break;
        case PUSH:
          pushService.send(event.getRecipient(), event);
      }
    } catch (Exception e) {
      publishToDeadLetterQueue(event, e);
    }
  }
}`,
      codeLanguage: "java",
    },
    {
      title: "Banking Core System",
      description:
        "Core banking system with account management, transactions, and compliance reporting modules.",
      image: "🏦",
      technologies: [
        "Java",
        "Spring Security",
        "Oracle DB",
        "Hibernate",
        "Spring Batch",
        "Jenkins",
      ],
      github: "https://github.com/chandurao77/banking-core",
      live: "https://banking-core-demo.herokuapp.com",
      highlights: [
        "Managed accounts for 500K+ customers",
        "Automated batch processing for end-of-day operations",
        "PCI-DSS compliance and security implementations",
      ],
      codeSnippet: `@Service
@Transactional
public class AccountService {
  @Autowired
  private AccountRepository accountRepository;
  @Autowired
  private TransactionRepository transactionRepository;
  
  public TransactionResponse transfer(
    Long fromAccountId, Long toAccountId, BigDecimal amount) {
    Account fromAccount = accountRepository.findById(fromAccountId)
      .orElseThrow(() -> new AccountNotFoundException());
    
    if (fromAccount.getBalance().compareTo(amount) < 0) {
      throw new InsufficientFundsException();
    }
    
    fromAccount.setBalance(fromAccount.getBalance().subtract(amount));
    Account toAccount = accountRepository.findById(toAccountId)
      .orElseThrow();
    toAccount.setBalance(toAccount.getBalance().add(amount));
    
    Transaction transaction = new Transaction(fromAccountId, 
      toAccountId, amount, TransactionStatus.COMPLETED);
    transactionRepository.save(transaction);
    
    return new TransactionResponse(transaction.getId(), "SUCCESS");
  }
}`,
      codeLanguage: "java",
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="projects" id="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <motion.div
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              variants={itemVariants}
            >
              <div className="project-image">{project.image}</div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-highlights">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="highlight">
                      <span className="checkmark">✓</span>
                      {highlight}
                    </div>
                  ))}
                </div>

                <div className="project-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                {project.codeSnippet && (
                  <div className="project-code">
                    <button
                      className="code-toggle"
                      onClick={() =>
                        setExpandedProject(
                          expandedProject === index ? null : index
                        )
                      }
                    >
                      {expandedProject === index ? "Hide Code" : "View Code"}
                    </button>
                    {expandedProject === index && (
                      <pre className="code-snippet">
                        <code className={`language-${project.codeLanguage}`}>
                          {project.codeSnippet}
                        </code>
                      </pre>
                    )}
                  </div>
                )}

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <FaGithub /> Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
