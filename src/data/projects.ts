export type ProjectId =
  | "city-care"
  | "doctor-prescription-interpreter"
  | "leettracker"
  | "lumina-webworks"
  | "lifi-text-transmission"
  | "mlflow-experiments";

export interface ProjectProcessStep {
  title: string;
  detail: string;
}

export interface ProjectContextItem {
  label: string;
  value: string;
}

export interface Project {
  id: ProjectId;
  number: string;
  title: string;
  category: string;
  /** Accent colour that gives each project its own identity within the theme. */
  color: string;
  description: string;
  overview: string;
  motivation: string;
  objective: string;
  features: string[];
  stack: string[];
  /** Optional: concept projects may not have a public repository yet. */
  github?: string;
  process?: ProjectProcessStep[];
  hardware?: string[];
  context?: ProjectContextItem[];
  note?: string;
}

/**
 * Featured projects. Previews are abstract CSS compositions built in
 * ProjectPreview.tsx — they are labelled "Concept preview" in the UI and
 * are never presented as real application screenshots.
 */
export const projects: Project[] = [
  {
    id: "city-care",
    number: "01",
    title: "City Care",
    category: "Full-Stack Platform",
    color: "#86E6A8",
    description:
      "A smart waste management and complaint tracking platform that connects citizens, inspectors, officers, collectors, and administrators.",
    overview:
      "City Care is a role-based waste management and complaint tracking platform that brings citizens, inspectors, officers, collectors, and administrators into one shared workflow.",
    motivation:
      "Civic waste complaints can be difficult to follow when reporting, assignment, field work, and resolution evidence are not connected. City Care frames those steps as one shared system.",
    objective:
      "Build a role-based platform where citizens can report issues and each operational role can manage its part of the complaint lifecycle.",
    features: [
      "Complaint reporting with images",
      "Role-based dashboards",
      "Complaint assignment and tracking",
      "Resolution evidence",
      "Interactive maps and analytics",
    ],
    stack: [
      "Django",
      "Django REST Framework",
      "React",
      "Vite",
      "Tailwind CSS",
      "SQLite",
    ],
    github: "https://github.com/harikrish-8/city-care",
  },
  {
    id: "doctor-prescription-interpreter",
    number: "02",
    title: "Doctor Prescription Interpreter",
    category: "AI / ML",
    color: "#8ED6A2",
    description:
      "An AI application concept that explores image processing and OCR to extract readable text from difficult-to-read handwritten prescriptions.",
    overview:
      "Doctor Prescription Interpreter is an AI-based application concept designed to interpret difficult-to-read handwritten medical prescriptions through image processing and Optical Character Recognition.",
    motivation:
      "Handwritten prescriptions can be difficult to read. This concept explores how image processing and OCR could make prescription text easier to review and understand in digital form.",
    objective:
      "Explore how AI and image processing can help convert handwritten prescription information into readable digital text.",
    features: [
      "Upload handwritten prescription images",
      "Image preprocessing to improve quality",
      "Handwritten text recognition using OCR",
      "Extract and display recognized text",
      "Support for regional-language understanding",
    ],
    stack: ["Python", "AI / ML", "Image Processing", "OCR"],
    process: [
      {
        title: "Upload",
        detail:
          "A handwritten prescription image is provided as the starting input for the concept workflow.",
      },
      {
        title: "Preprocess",
        detail:
          "Image preprocessing is used to improve clarity and prepare the document for recognition.",
      },
      {
        title: "Recognize",
        detail:
          "OCR and handwriting-recognition techniques are applied to identify prescription text.",
      },
      {
        title: "Extract",
        detail:
          "Recognized content is extracted and presented as readable digital text.",
      },
      {
        title: "Understand",
        detail:
          "The concept includes support for regional-language understanding of the extracted text.",
      },
    ],
    note:
      "This is an AI application concept. It does not provide medically verified prescriptions, diagnoses, medication recommendations, or clinically validated results.",
  },
  {
    id: "leettracker",
    number: "03",
    title: "LeetTracker",
    category: "Analytics Platform",
    color: "#FFB454",
    description:
      "A student coding progress tracking and analytics platform designed to monitor LeetCode performance across classes and departments.",
    overview:
      "LeetTracker is a student coding progress tracking and analytics platform built to monitor LeetCode performance across classes and departments.",
    motivation:
      "Tracking coding practice consistently across multiple students and departments is difficult without a shared analytics view.",
    objective:
      "Create a progress-tracking platform with admin and faculty access, leaderboards, analytics dashboards, and exportable reports.",
    features: [
      "Student progress tracking",
      "Admin and faculty access",
      "Analytics dashboards",
      "Leaderboards",
      "PDF reports",
      "QR code generation",
    ],
    stack: ["Python", "Streamlit", "Pandas", "Plotly", "OpenPyXL"],
    github: "https://github.com/harikrish-8/leettracker",
  },
  {
    id: "lumina-webworks",
    number: "04",
    title: "Lumina Webworks",
    category: "Digital Studio Website",
    color: "#8FB8FF",
    description:
      "A modern digital studio website showcasing web and application development services with an enquiry management system.",
    overview:
      "Lumina Webworks is a modern digital studio website that presents web and application development services through responsive pages, project showcases, and an enquiry flow.",
    motivation:
      "A digital studio needs a considered place to explain its services, present selected work, and make it easy for prospective clients to start a conversation.",
    objective:
      "Build a responsive studio website that showcases web and application work and captures project enquiries with clear validation.",
    features: [
      "Modern responsive pages",
      "Project showcases and case studies",
      "Enquiry form",
      "Form validation",
      "Optional database and email integration",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/harikrish-8/lumina-webworks",
  },
  {
    id: "lifi-text-transmission",
    number: "05",
    title: "Simplex Text Transmission Using Li-Fi Technology",
    category: "IoT / Embedded Systems",
    color: "#FFC45B",
    description:
      "An individual mini-project demonstrating one-way text communication through visible light using an LED transmitter, LDR receiver, and ESP32.",
    overview:
      "Simplex Text Transmission Using Li-Fi Technology is an individual mini-project that demonstrates wireless text communication through visible light instead of radio-frequency technologies such as Wi-Fi and Bluetooth.",
    motivation:
      "Most everyday wireless communication depends on radio-frequency links. This mini-project explores visible light as an alternative carrier for a simple one-way text link.",
    objective:
      "Design and demonstrate a simple one-way wireless text transmission system using visible light communication and an ESP32-based receiving circuit.",
    features: [
      "One-way optical text transmission",
      "LED-panel light transmitter",
      "LDR light-intensity receiver",
      "ESP32 signal processing and decoding",
      "USB serial output to a laptop",
      "Visible Light Communication demonstration",
    ],
    stack: [
      "Li-Fi",
      "Visible Light Communication",
      "ESP32",
      "LDR Sensor",
      "Serial Communication",
    ],
    process: [
      {
        title: "Text Encoding",
        detail:
          "The input text is converted into binary data using a Li-Fi application.",
      },
      {
        title: "Light Transmission",
        detail:
          "The LED panel transmits binary information through rapid light pulses.",
      },
      {
        title: "Light Detection",
        detail:
          "The LDR sensor detects changes in light intensity.",
      },
      {
        title: "Signal Processing",
        detail:
          "The ESP32 reads the electrical variations produced by the LDR.",
      },
      {
        title: "Data Decoding",
        detail:
          "The ESP32 reconstructs binary data into readable characters.",
      },
      {
        title: "Output Display",
        detail:
          "The received text is sent to a laptop through USB serial communication.",
      },
    ],
    hardware: [
      "ESP32 Microcontroller",
      "LDR Sensor",
      "LED Panel",
      "Breadboard",
      "Jumper Wires",
      "USB-to-Micro-USB Cable",
      "Laptop",
    ],
    context: [
      { label: "Course", value: "Physics for Information Science (24UPY261)" },
      { label: "Project type", value: "Course mini-project" },
    ],
    note:
      "This project demonstrates a concept prototype. No specific transmission speeds or operating distances are claimed.",
  },
  {
    id: "mlflow-experiments",
    number: "06",
    title: "MLflow Experiments",
    category: "Machine Learning",
    color: "#FF8E7A",
    description:
      "A machine learning experimentation project exploring classification models, class imbalance handling, and experiment tracking.",
    overview:
      "MLflow Experiments is a machine learning project that explores classification models, class-imbalance handling, model evaluation, and experiment tracking.",
    motivation:
      "Classification experiments become harder to compare when model choices, imbalance handling, and evaluation results are not tracked consistently.",
    objective:
      "Explore several classification models and class-imbalance techniques while tracking experiments and comparing evaluation results with MLflow.",
    features: [
      "Logistic Regression",
      "Random Forest",
      "XGBoost",
      "SMOTETomek",
      "Model evaluation",
      "MLflow experiment tracking",
    ],
    stack: [
      "Python",
      "Jupyter Notebook",
      "Scikit-learn",
      "XGBoost",
      "MLflow",
    ],
    github: "https://github.com/harikrish-8/mlflow-project",
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}
