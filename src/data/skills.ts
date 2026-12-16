import type { ElementType } from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  GitFork,
  LayoutTemplate,
  Network,
  Server,
  TestTube2,
  Wrench,
} from "lucide-react";
import {
  SiApachemaven,
  SiC,
  SiCss,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiMlflow,
  SiMysql,
  SiNextdotjs,
  SiNumpy,
  SiOpenjdk,
  SiPandas,
  SiPlotly,
  SiPostgresql,
  SiPytest,
  SiPython,
  SiR,
  SiReact,
  SiScikitlearn,
  SiSqlite,
  SiStreamlit,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiVitest,
} from "react-icons/si";

export type TechIcon = ElementType<{ className?: string }>;

export interface Tech {
  name: string;
  icon: TechIcon;
  /** Refined brand colour used only on hover, to keep the grid calm by default. */
  color: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  blurb: string;
  icon: TechIcon;
  techs: Tech[];
}

/**
 * Add, remove, or reorder technologies here. The Tech Stack section
 * (and its bento layout) updates automatically.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "The syntax I think in.",
    icon: Code2,
    techs: [
      { name: "Python", icon: SiPython, color: "#6FA8FF" },
      { name: "Java", icon: SiOpenjdk, color: "#F89820" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#5B9DFF" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "R", icon: SiR, color: "#75AADB" },
      { name: "SQL", icon: Database, color: "#C4F36B" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces that feel considered.",
    icon: LayoutTemplate,
    techs: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#9B7BFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Vite", icon: SiVite, color: "#BD34FE" },
      { name: "Framer Motion", icon: SiFramer, color: "#FFFFFF" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs and logic behind the screen.",
    icon: Server,
    techs: [
      { name: "Django", icon: SiDjango, color: "#44B78B" },
      { name: "Django REST Framework", icon: Network, color: "#FF7A7A" },
      { name: "Flask", icon: SiFlask, color: "#E6E6E6" },
      { name: "FastAPI", icon: SiFastapi, color: "#2DD4BF" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML / Data Science",
    blurb: "Turning data into decisions.",
    icon: BrainCircuit,
    techs: [
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "Pandas", icon: SiPandas, color: "#FF6BB5" },
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "XGBoost", icon: GitFork, color: "#F97316" },
      { name: "MLflow", icon: SiMlflow, color: "#38BDF8" },
      { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
      { name: "Plotly", icon: SiPlotly, color: "#8EA2FF" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Structured, reliable storage.",
    icon: Database,
    techs: [
      { name: "MySQL", icon: SiMysql, color: "#5CA8E6" },
      { name: "SQLite", icon: SiSqlite, color: "#6EC6FF" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#7DA2FF" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Testing",
    blurb: "Ship fast. Break nothing.",
    icon: Wrench,
    techs: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Maven", icon: SiApachemaven, color: "#FF6B8A" },
      { name: "JUnit", icon: SiJunit5, color: "#25A162" },
      { name: "Pytest", icon: SiPytest, color: "#4CC2FF" },
      { name: "Playwright", icon: TestTube2, color: "#7ED957" },
      { name: "Vitest", icon: SiVitest, color: "#A6E22E" },
      { name: "VS Code", icon: Code2, color: "#3BA7FF" },
    ],
  },
];
