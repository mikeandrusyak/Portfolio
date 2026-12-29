export const cvConfig = {
  name: "Mykhailo Andrusiak",
  title: "DevOps Engineer",
  location: "Wittnau, Switzerland",
  // File in public/. Set to "" for a CV without a photo.
  photo: "/photo.jpg",
  summary:
    "DevOps engineer with 3 years of CI/CD experience at ABB, currently studying Data Science at FHNW. Moved pull request pipelines and a release pipeline from Jenkins to Azure DevOps and automated testing on emulators and hardware.",
  contact: {
    email: "andrusyakmd@gmail.com",
    phone: "+41 79 527 52 47",
    website: "https://mykhailo-andrusiak.vercel.app",
    githubUrl: "https://github.com/mikeandrusyak",
    githubLabel: "github.com/mikeandrusyak",
    linkedinUrl: "https://www.linkedin.com/in/qkw/",
    linkedinLabel: "linkedin.com/in/qkw",
  },
  skills: [
    { category: "CI/CD", items: ["Azure DevOps", "Azure VMSS", "Jenkins", "Ansible", "Test Automation", "Git", "Docker"] },
    { category: "Code & Data", items: ["Python", "R", "Power BI", "Data Analysis", "Data Pipelines", "Machine Learning"] },
  ],
  // Shorter bullet lists for the one-page CV, keyed by company.
  // A company not listed here shows its achievements from data/experience.ts.
  achievements: {
    Alten: [
      "Migrated pull request pipelines and a release pipeline from Jenkins to Azure DevOps, including setting up the agent infrastructure (VM Scale Sets, self-hosted agents); PR checks in Azure are now mandatory",
      "Built a Python scheduler for PR builds with trigger control, cancellation, usage KPIs and retries for unstable failures",
      "Developed a test launcher running emulator and hardware-in-the-loop tests in Jenkins and Azure pipelines",
      "Created Power BI dashboards comparing Jenkins and Azure DevOps, plus error monitoring for CI/CD pipelines",
      "Integrated caching into CI/CD pipelines, reducing build times by ~20% per build",
    ],
    "Retrostyle Games": [
      "Analysed open data on the games and 2D/3D art market, identifying new markets for the company",
    ],
  } as Record<string, string[]>,
  education: [
    {
      degree: "BSc Data Science",
      institution: "FHNW",
      period: "Sep 2024 – Present",
      location: "Switzerland",
    },
  ],
  languages: [
    { name: "English", level: "C1" },
    { name: "German", level: "B2" },
    { name: "Ukrainian", level: "Native" },
  ],
};
