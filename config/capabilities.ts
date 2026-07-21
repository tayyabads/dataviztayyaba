import type { LucideIcon } from "lucide-react";
import { LineChart, BarChart3, Cog, Sparkles } from "lucide-react";

export type CapabilityColor = "blue" | "pink" | "green" | "purple";

export interface Capability {
  title: string;
  description: string;
  icon: LucideIcon;
  color: CapabilityColor;
}

export const capabilities: Capability[] = [
  {
    title: "Data Analysis",
    description: "Clean, analyze, and interpret data.",
    icon: LineChart,
    color: "blue",
  },
  {
    title: "Data Visualization",
    description: "Build interactive dashboards & reports.",
    icon: BarChart3,
    color: "pink",
  },
  {
    title: "Machine Learning",
    description: "Build predictive models and solutions.",
    icon: Cog,
    color: "green",
  },
  {
    title: "AI & Automation",
    description: "Automate processes and build AI apps.",
    icon: Sparkles,
    color: "purple",
  },
];
