import type { SkillCategory } from "@/types/skill";

export const skillCategories: SkillCategory[] = [
  {
    category: "Query & Databases",
    items: [
      "SQL / T-SQL",
      "BigQuery",
      "Star & Snowflake Schema",
      "Data Warehousing",
      "ETL Pipelines",
    ],
  },
  {
    category: "BI & Visualisation",
    items: [
      "Power BI",
      "DAX",
      "M Query",
      "Microsoft Fabric",
      "Looker Studio",
      "Sisense",
      "Excel (Advanced)",
    ],
  },
  {
    category: "Programming",
    items: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
  },
  {
    category: "Cloud & Platforms",
    items: ["Azure", "AWS", "Google Cloud BigQuery", "Odoo CRM"],
  },
  {
    category: "ML / Analytics",
    items: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Classification",
      "Regression",
      "EDA",
      "Predictive Modelling",
    ],
  },
];
