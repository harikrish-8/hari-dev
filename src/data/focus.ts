import type { ElementType } from "react";
import { BarChart3, Braces, BrainCircuit, Layers } from "lucide-react";

export interface FocusArea {
  id: "ai-ml" | "full-stack" | "software-engineering" | "data-science";
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: ElementType<{ className?: string }>;
}

/**
 * Areas I actively explore and build in. These describe interests and
 * project work — not commercial services or employment history.
 */
export const focusAreas: FocusArea[] = [
  {
    id: "ai-ml",
    number: "01",
    title: "AI & Machine Learning",
    description:
      "Exploring machine learning models, data processing, classification, and intelligent applications.",
    tags: ["Models", "Data", "Evaluation"],
    icon: BrainCircuit,
  },
  {
    id: "full-stack",
    number: "02",
    title: "Full Stack Development",
    description:
      "Building frontend and backend applications with modern frameworks and technologies.",
    tags: ["Frontend", "Backend", "Integration"],
    icon: Layers,
  },
  {
    id: "software-engineering",
    number: "03",
    title: "Software Engineering",
    description:
      "Developing structured applications with databases, reusable components, and maintainable code.",
    tags: ["Architecture", "Databases", "Maintainability"],
    icon: Braces,
  },
  {
    id: "data-science",
    number: "04",
    title: "Data Science",
    description:
      "Working with datasets, analytics, visualizations, and machine learning experiments.",
    tags: ["Datasets", "Analytics", "Visualization"],
    icon: BarChart3,
  },
];
