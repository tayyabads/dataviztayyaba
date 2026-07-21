import type { Project } from "@/types/project";

/**
 * Case study content lives here, separate from the components that
 * render it — sections stay presentational, content stays editable
 * without touching component code.
 */
export const projects: Project[] = [
  {
    slug: "airline-network-dashboard",
    title: "Global Airline Operations Intelligence",
    summary:
      "A five-page Power BI dashboard analyzing global airline route networks, hubs, and fleet operations.",
    role: "BI Developer",
    tools: ["Power BI", "DAX", "M Query"],
    visual: "network",
    situation:
      "Route and network data from OpenFlights existed as raw, disconnected tables with no way to see network structure at a glance.",
    task: "Build an interactive dashboard for exploring airline hub structure, route density, and network reach across 1,100+ airlines and 3,300+ airports.",
    action:
      "Modeled the data in a star schema and built complex DAX measures across five pages — Global Overview, Airline Deep Dive, Hub & Airport Analysis, Geography & Connectivity, and Fleet & Distance Analysis — including an interactive flight-route map.",
    result:
      "A reusable dashboard template for exploring any airline's global network from a single filterable view.",
    coverImage: "/projects/airline-network-dashboard.png",
    gallery: [
      {
        src: "/projects/airline-deep-dive.png",
        caption: "Airline Deep Dive",
      },
      {
        src: "/projects/hub-airport-analysis.png",
        caption: "Hub & Airport Analysis",
      },
      {
        src: "/projects/geography-connectivity.png",
        caption: "Geography & Connectivity",
      },
      {
        src: "/projects/fleet-distance-analysis.png",
        caption: "Fleet & Distance Analysis",
      },
    ],
    repoUrl: "https://github.com/tayyabads/Global-Airline-International-System",
  },
  {
    slug: "bmw-sales-dashboard",
    title: "BMW Global Sales Dashboard",
    summary:
      "A Power BI dashboard tracking BMW model sales, revenue, and channel performance worldwide.",
    role: "BI Developer",
    tools: ["Power BI", "DAX", "M Query"],
    visual: "bar",
    situation:
      "Sales data spanning multiple regions and channels needed a single view leadership could actually use to spot trends by model and market.",
    task: "Build a dashboard covering revenue trends, top-selling models, and sales by country and channel.",
    action:
      "Built revenue-by-weekday trend analysis, a top-selling-models ranking, quantity-sold-by-country breakdown, and a channel split (online, wholesale, dealership) with year-over-year comparisons.",
    result:
      "A single dashboard surfacing $1.13B+ in tracked revenue across five countries and multiple sales channels, with model-level drill-down.",
    coverImage: "/projects/bmw-sales-dashboard.png",
    gallery: [
      {
        src: "/projects/bmw-d2.png",
        caption: "BMW D2",
      },
    ],
    repoUrl: "https://github.com/tayyabads/BMW-analysis-dashboard-",
  },
  {
    slug: "adventureworks-dashboard",
    title: "AdventureWorks Sales Dashboard",
    summary:
      "A Power BI dashboard tracking revenue, orders, and returns for AdventureWorks Bike Shop.",
    role: "BI Developer",
    tools: ["Power BI", "DAX"],
    visual: "area",
    situation:
      "Leadership needed a fast read on revenue trending against goals, alongside which products were driving returns.",
    task: "Build a dashboard combining revenue trending, category-level order volume, and product-level return rates in one view.",
    action:
      "Built a revenue-trend chart with goal tracking, an orders-by-category breakdown, and a top-10-products table with conditional formatting to flag high return rates at a glance.",
    result:
      "A dashboard tracking $24.9M in revenue and 25.2K orders against goals, with return-rate flags built directly into the product table.",
    coverImage: "/projects/adventureworks-dashboard.png",
    gallery: [
      {
        src: "/projects/adventureworks-maps.png",
        caption: "Maps",
      },
      {
        src: "/projects/adventureworks-project-details.png",
        caption: "Project Details",
      },
      {
        src: "/projects/adventureworks-customer-details.png",
        caption: "Customer Details",
      },
    ],
    repoUrl: "https://github.com/tayyabads/Adventure-Workflow-",
  },
  {
    slug: "customer-segmentation",
    title: "Holiday Sales Customer Segmentation",
    summary:
      "A Power BI dashboard segmenting holiday-season shoppers by age, gender, and purchase channel.",
    role: "BI Developer",
    tools: ["Power BI", "DAX"],
    visual: "donut",
    situation:
      "Holiday sales data needed to be broken down by customer segment to understand who was actually driving seasonal revenue.",
    task: "Build a dashboard segmenting customers by age group, gender, shopping channel, and country, with season-over-season comparisons.",
    action:
      "Built segment breakdowns by age and gender, a purchase-channel comparison (in-store, online, market), a country performance ranking, and a best-sellers table with year-over-year growth.",
    result:
      "A dashboard tracking $7.09M in latest-season sales across 10 countries, with clear visibility into which segments and channels drove growth.",
    coverImage: "/projects/customer-segmentation.png",
    gallery: [
      {
        src: "/projects/xmas-pricing-promotions.png",
        caption: "Pricing & Promotions",
      },
    ],
    repoUrl: "https://github.com/tayyabads/Xmas-Gift-Sales-Analysis",
  },
  {
    slug: "heart-disease-prediction",
    title: "Heart Disease Prediction System",
    summary:
      "A machine learning system that predicts heart disease risk from patient health data.",
    role: "Data Scientist",
    tools: ["Python", "Scikit-learn", "Machine Learning"],
    visual: "network",
    situation:
      "Early risk indicators for heart disease are buried across multiple patient health metrics, making manual assessment slow and inconsistent.",
    task: "Build a predictive model and simple interface that takes patient data as input and returns a heart disease risk prediction.",
    action:
      "Trained a classification model on patient health indicators and built a lightweight user interface where patient data is entered and passed to the pretrained model for a real-time prediction.",
    result:
      "A working end-to-end prediction system — patient data in, a clear heart disease / healthy classification out.",
    repoUrl: "https://github.com/tayyabads/Heart-Disease-Prediction-",
  },
];
