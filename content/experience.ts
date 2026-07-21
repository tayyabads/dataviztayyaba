import type { Experience } from "@/types/experience";

/**
 * Ordered most-recent first, mirroring a reverse-chronological resume.
 */
export const experience: Experience[] = [
  {
    role: "Reporting Analyst",
    company: "Great Computer Solutions (GCS)",
    location: "Lahore, Pakistan",
    dateRange: "May 2026 – Present",
    summary:
      "Driving reporting automation, data validation, and analytics that improve operational efficiency and business decision-making.",
    highlights: [
      "Collaborate with senior engineers to support QA and automation workflows.",
      "Perform comprehensive data validation, quality assurance, and process monitoring to ensure reporting accuracy.",
      "Develop ad-hoc reports and analytical solutions for troubleshooting and operational improvements.",
      "Support business teams with reliable, data-driven insights for informed decision-making.",
    ],
    technologies: ["SQL", "Python", "Excel", "Reporting Automation"],
  },
  {
    role: "Mid-Senior Business Intelligence Analyst",
    company: "Dubizzle Group",
    location: "Lahore, Pakistan",
    dateRange: "October 2025 – April 2026",
    summary:
      "Worked on enterprise-scale Business Intelligence initiatives for one of the leading digital marketplaces across the MENAP region.",
    highlights: [
      "Led the end-to-end migration of 50+ enterprise Sisense dashboards to Microsoft Power BI & Microsoft Fabric.",
      "Designed scalable semantic models and implemented enterprise reporting architecture.",
      "Built executive KPI dashboards supporting millions of users across Marketing and Operations.",
      "Optimized complex SQL queries, improving execution performance by approximately 40%.",
      "Partnered with Data Engineering teams to establish a single source of truth for business reporting.",
      "Conducted stakeholder validation, testing, and successful production deployments.",
    ],
    technologies: [
      "Power BI",
      "Microsoft Fabric",
      "SQL Server",
      "DAX",
      "Power Query",
      "Azure",
    ],
  },
  {
    role: "Data Analyst Trainer",
    company: "AcademixPath",
    location: "Remote",
    dateRange: "October 2025 – January 2026",
    summary:
      "Prepared aspiring data professionals for careers in Business Intelligence and Analytics through industry-focused training.",
    highlights: [
      "Trained 20+ students in Power BI, SQL, Python, and Advanced Excel.",
      "Achieved a 90% course completion rate through project-based learning.",
      "Designed 5+ real-world capstone projects, including Customer Churn Prediction, Sales Analytics, and Customer Segmentation.",
      "Mentored students individually, with 70% securing internships or freelance opportunities within three months.",
    ],
    technologies: ["Power BI", "SQL", "Python", "Excel", "Artificial Intelligence"],
  },
  {
    role: "Data Analyst Trainer",
    company: "AuratTech Institute – Mehmood Trust",
    location: "Islamabad, Pakistan",
    dateRange: "May 2025 – September 2025",
    summary:
      "Delivered practical analytics education while promoting technology careers among women entering the data industry.",
    highlights: [
      "Delivered structured training in Excel, SQL, Power BI, and Python.",
      "Designed adaptive learning pathways that enabled beginners to build professional dashboards within 8 weeks.",
      "Helped achieve 80%+ graduate participation in analytics job applications.",
      "Developed hands-on business case studies to strengthen practical analytical skills.",
    ],
  },
  {
    role: "Data Analyst",
    company: "Fistems",
    location: "Lahore, Pakistan",
    dateRange: "January 2025 – March 2025",
    summary:
      "Focused on Business Intelligence development, reporting automation, and data pipeline optimization.",
    highlights: [
      "Developed 5+ interactive Power BI dashboards, improving reporting efficiency by 90%.",
      "Eliminated manual Excel reporting through automated Power BI reporting pipelines.",
      "Reduced data retrieval time by 80% using SQL optimization techniques.",
      "Built ETL pipelines processing 10,000+ records from multiple data sources for real-time KPI reporting.",
    ],
    technologies: ["Power BI", "SQL", "Python", "ETL", "Excel"],
  },
  {
    role: "Python Developer / Junior Data Analyst",
    company: "The Compuwiz Technology",
    location: "Gujrat, Pakistan",
    dateRange: "October 2022 – March 2024",
    summary:
      "Worked on Python-based data processing, machine learning, and business analytics solutions.",
    highlights: [
      "Reduced data processing time by 80% through Python automation using Pandas and NumPy.",
      "Conducted Exploratory Data Analysis (EDA) to identify business trends and anomalies.",
      "Developed machine learning models using Scikit-learn for prediction and process automation.",
      "Designed ETL pipelines integrating structured and semi-structured datasets using Python and SQL.",
      "Improved analytical decision-making through automated reporting and predictive insights.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQL", "Machine Learning"],
  },
];
