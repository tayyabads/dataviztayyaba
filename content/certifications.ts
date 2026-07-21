import type { Certification } from "@/types/certification";

/**
 * Ordered most-recent first. Dates and verification links are taken
 * directly from each certificate; not all issuers provide a verify URL.
 */
export const certifications: Certification[] = [
  {
    slug: "ai-summit",
    title: "Perspektywy Women in Tech Summit",
    issuer: "Perspektywy Education Foundation",
    date: "June 2026",
    image: "/certificates/ai-summit.jpg",
    fileHref: "/certificates/ai-summit.pdf",
  },
  {
    slug: "british-airways",
    title: "Data Science Job Simulation",
    issuer: "British Airways · Forage",
    date: "April 2025",
    image: "/certificates/british-airways.jpg",
    fileHref: "/certificates/british-airways.jpg",
  },
  {
    slug: "bigquery-looker",
    title: "Data Analytics with Google Cloud BigQuery and Looker Studio",
    issuer: "LinkedIn Learning",
    date: "March 2025",
    image: "/certificates/bigquery-looker.jpg",
    fileHref: "/certificates/bigquery-looker.pdf",
  },
  {
    slug: "data-viz-python",
    title: "Data Visualization with Python",
    issuer: "IBM · Coursera",
    date: "March 2025",
    image: "/certificates/data-viz-python.jpg",
    fileHref: "/certificates/data-viz-python.jpg",
    verifyHref: "https://coursera.org/verify/X59FPN9TEDO2",
  },
  {
    slug: "excel-basics",
    title: "Excel Basics for Data Analysis",
    issuer: "IBM · Coursera",
    date: "August 2024",
    image: "/certificates/excel-basics.jpg",
    fileHref: "/certificates/excel-basics.pdf",
    verifyHref: "https://coursera.org/verify/T5FA58U5UBBR",
  },
  {
    slug: "career-essentials",
    title: "Career Essentials in Data Analysis by Microsoft and LinkedIn",
    issuer: "LinkedIn Learning",
    date: "March 2024",
    image: "/certificates/career-essentials.jpg",
    fileHref: "/certificates/career-essentials.pdf",
  },
  {
    slug: "business-analytics",
    title: "Business Analytics with Excel: Elementary to Advanced",
    issuer: "Johns Hopkins University · Coursera",
    date: "March 2024",
    image: "/certificates/business-analytics.jpg",
    fileHref: "/certificates/business-analytics.pdf",
    verifyHref: "https://coursera.org/verify/5PN8EJ2RR6LU",
  },
  {
    slug: "datacamp-powerbi",
    title: "Data Analyst in Power BI",
    issuer: "DataCamp",
    date: "October 2022",
    image: "/certificates/datacamp-powerbi.jpg",
    fileHref: "/certificates/datacamp-powerbi.pdf",
  },
];
