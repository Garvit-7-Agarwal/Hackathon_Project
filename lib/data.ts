export type Career = {
  id: string;
  name: string;
  description: string;
  requiredSkills: string[];
  avgSalary: string;
  trend: "High Growth" | "Stable" | "Growing";
};

export const CAREER_PATHS: Career[] = [
  {
    id: "ai-ml-engineer",
    name: "AI/ML Engineer",
    description:
      "Design, build, and deploy machine learning models. Work on cutting-edge AI applications and solve complex problems with data.",
    requiredSkills: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "SQL",
      "Cloud Computing (AWS, GCP, or Azure)",
      "Docker",
    ],
    avgSalary: "$155,000",
    trend: "High Growth",
  },
  {
    id: "data-scientist",
    name: "Data Scientist",
    description:
      "Extract insights from data using statistical analysis and machine learning. Communicate findings to drive business decisions.",
    requiredSkills: [
      "Python",
      "R",
      "SQL",
      "Statistics",
      "Machine Learning",
      "Data Visualization (Tableau, PowerBI)",
      "Communication",
    ],
    avgSalary: "$140,000",
    trend: "High Growth",
  },
  {
    id: "frontend-developer",
    name: "Frontend Developer",
    description:
      "Build engaging and responsive user interfaces for web applications. Focus on user experience and visual design.",
    requiredSkills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "Responsive Design",
    ],
    avgSalary: "$110,000",
    trend: "Growing",
  },
  {
    id: "backend-developer",
    name: "Backend Developer",
    description:
      "Develop server-side logic, manage databases, and build APIs that power web and mobile applications.",
    requiredSkills: [
      "Node.js",
      "Python",
      "Go",
      "REST APIs",
      "GraphQL",
      "SQL",
      "NoSQL (MongoDB, Firestore)",
      "System Design",
    ],
    avgSalary: "$125,000",
    trend: "Growing",
  },
  {
    id: "ux-ui-designer",
    name: "UX/UI Designer",
    description:
      "Create intuitive and visually appealing digital products. Conduct user research and design user flows, wireframes, and prototypes.",
    requiredSkills: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Figma",
      "Adobe XD",
      "Interaction Design",
      "Visual Design",
    ],
    avgSalary: "$95,000",
    trend: "Stable",
  },
  {
    id: "devops-engineer",
    name: "DevOps Engineer",
    description:
      "Automate and streamline the software development lifecycle, from coding and deployment to maintenance and updates.",
    requiredSkills: [
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Terraform",
      "AWS",
      "Scripting (Bash, Python)",
      "Linux",
    ],
    avgSalary: "$130,000",
    trend: "High Growth",
  },
];
