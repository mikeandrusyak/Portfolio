export const experience = [
  {
    title: 'DevOps Engineer',
    company: 'Alten',
    period: 'Jun 2025 – Present',
    description: 'Embedded with ABB\'s build infrastructure team via Alten. Modernising CI/CD for embedded and FPGA software, from pipeline design and test automation to metrics and daily operations.',
    skills: ['Azure DevOps', 'Jenkins', 'CI/CD', 'Python', 'Power BI', 'Test Automation', 'Ansible', 'Data Engineering'],
    achievements: [
      'Migrated pull request pipelines and a release pipeline from Jenkins to Azure DevOps; PR checks in Azure are now mandatory for the software team',
      'Set up the Azure DevOps agent infrastructure for the migration, including VM Scale Set (VMSS) and self-hosted agents',
      'Built a Python scheduler for PR builds with trigger control, cancellation, usage KPIs and retries for unstable failures',
      'Developed a test launcher running emulator and hardware-in-the-loop tests in Jenkins and Azure pipelines',
      'Created Power BI dashboards comparing Jenkins and Azure DevOps performance',
      'Built an error-monitoring system for CI/CD pipelines',
      'Designed a migration plan for legacy CI/CD pipelines, reducing migration times by ~30%',
      'Integrated caching into CI/CD pipelines, reducing build times by ~20% per build',
      'Designed a new database schema for centralised, clean storage of pipeline data',
    ],
  },
  {
    title: 'CI/CD Intern',
    company: 'ABB',
    period: 'Jan 2024 – Jun 2025',
    description: 'Hands-on internship inside ABB\'s CI/CD infrastructure. Delivered automation tooling that eliminated hours of manual work per release cycle and improved pipeline observability across multiple teams.',
    skills: ['CI/CD', 'Ansible', 'Automation', 'Jenkins', 'Git'],
    achievements: [
      'Automated provisioning scripts, decreasing manual setup time from 4 hours to 30 minutes',
      'Built a KPI dashboard for monitoring CI/CD pipeline performance',
      'Moved legacy build pipelines to a new Jenkins server and resolved simulation differences between build machines',
      'Implemented a caching strategy that cut build artifact fetch times by 40%',
    ],
  },
  {
    title: 'Data Science Intern',
    company: 'Retrostyle Games',
    period: 'Jul 2022 – Sep 2022',
    description: 'Data science internship focused on market research for the games industry. Collected and cleaned open-source data, then built visualisations that surfaced actionable insights for business development.',
    skills: ['Data Cleaning', 'Algorithms', 'Python', 'Exploratory Analysis'],
    achievements: [
      'Parsed open data sources for market analysis of games and 2D/3D art services',
      'Cleaned the collected data and built clear visualisations that identified new markets for the company',
    ],
  },
];

export type Experience = typeof experience[number];
