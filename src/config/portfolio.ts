// ============================================================
// PORTFOLIO CONFIGURATION
// Edit this file to update all portfolio content.
// No UI components need to be touched.
// ============================================================

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  technologies: string[];
  achievements?: string[];
  logo?: string;
}

export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  status: 'live' | 'in-progress' | 'archived' | 'completed' | 'planned';
  highlights?: string[];
  featured?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter?: string;
}

export interface Profile {
  name: string;
  firstName: string;
  title: string;
  subtitle: string;
  bio: string;
  longBio: string;
  location: string;
  email: string;
  avatar: string;
  availableForWork: boolean;
}

export interface PortfolioConfig {
  profile: Profile;
  socials: SocialLinks;
  resume: {
    url: string;
    downloadUrl?: string;
    filename: string;
  };
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  interests: string[];
}

// ============================================================
// YOUR DATA
// ============================================================

export const portfolioConfig: PortfolioConfig = {
  profile: {
    name: 'Shubhranshu Pandey',
    firstName: 'Shubhranshu',
    title: 'DevOps Engineer',
    subtitle: 'Software Engineer · DevOps · Cloud',
    bio: 'DevOps Engineer. I love building things and helping others.',
    longBio: `Software Engineer by profession, curious by default. I’m drawn to DevOps, reliability and automation. I enjoy learning by doing, exploring how systems work under the hood, and building things people actually find useful. A little obsessed with making things work better, even if it means spending three hours automating a five-minute task. No regrets.`,
    location: 'Bengaluru, India',
    email: 'shubhranshu.pro@gmail.com',
    avatar: '/shubhranshu.jpg',
    availableForWork: true,
  },

  socials: {
    github: 'https://github.com/shubhranshu-pandey',
    linkedin: 'https://www.linkedin.com/in/shubhranshu-pandey21/',
  },

  resume: {
    url: 'https://drive.google.com/file/d/1M9EHL_ThSu4ViJmP3J3HLwmS4ea9mBEl/view?usp=share_link',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1M9EHL_ThSu4ViJmP3J3HLwmS4ea9mBEl',
    filename: 'Shubhranshu_Pandey_DevOps_dec2026.pdf',
  },

  // ----------------------------------------------------------
  // EXPERIENCE
  // ----------------------------------------------------------
  experience: [
    {
      id: 'current',
      company: 'Mphasis',
      logo: '/mphasis.png',
      position: 'Associate Software Engineer · DevOps',
      startDate: 'Nov 2026',
      endDate: 'Present',
      description: 'I joined Mphasis full-time in Bengaluru after my internship. My focus is on DevOps, particularly CI/CD, cloud infrastructure and monitoring.',
      technologies: ['Linux', 'CI/CD', 'Cloud infrastructure', 'Monitoring'],
    },
    {
      id: 'exp-1',
      company: 'Mphasis',
      logo: '/mphasis.png',
      position: 'Associate Software Engineer Intern (DevOps)',
      startDate: 'Dec 2025',
      endDate: 'Apr 2026',
      description:
        'Completed hands-on training on DevOps tools including Linux, Docker, Jenkins, Git, Terraform, and Nagios.',
      technologies: [
        'Linux', 'Docker', 'Jenkins', 'Git', 'Azure DevOps',
        'Azure', 'Nagios', 'SonarQube', 'Prometheus', 'Grafana',
      ],
      achievements: [
        'Worked on CI/CD pipeline creation and management using Azure DevOps for automating build and deployment workflows.',
        'Deployed and hosted applications on Azure App Service with configuration and environment setup.',
        'Containerized applications using Docker and managed deployments across environments.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Outlier AI',
      logo: '/outlier.webp',
      position: 'Freelance AI Training Contributor',
      startDate: 'Nov 2024',
      endDate: 'Dec 2024',
      description:
        'Assisted in training AI models by labelling, categorizing, and validating large datasets for machine learning tasks.',
      technologies: [],
      achievements: [
        'Contributed to improving AI accuracy through detailed analysis of labelled data and error identification.',
        'Ensured high-quality data processing to enhance AI-driven decision-making across multiple training workflows.',
      ],
    },
    {
      id: 'exp-3',
      company: 'Broadridge',
      logo: '/broadridge.png',
      position: 'Summer Training',
      startDate: 'Jun 2024',
      endDate: 'Jul 2024',
      description:
        'Completed comprehensive hands-on training on DevOps tools, practices, and cloud technologies.',
      technologies: ['Linux', 'Docker', 'Jenkins', 'Git', 'Terraform'],
    },
  ],

  // ----------------------------------------------------------
  // PROJECTS
  // ----------------------------------------------------------
  projects: [
    {
      "id": "project-1",
      "name": "DigiChips",
      "shortDescription": "Real-time chip balances for poker nights, synced across phones.",
      "longDescription": "I built DigiChips for poker nights when nobody brings chips. Socket.IO keeps bets and balances in sync across phones. When the last player leaves, the server deletes the room from Redis.",
      "technologies": [
        "Next.js",
        "TypeScript",
        "Express",
        "Socket.IO",
        "Redis",
        "Docker Compose"
      ],
      "githubUrl": "https://github.com/shubhranshu-pandey/Poker-DigiChips",
      "imageUrl": "/digichips.svg",
      "status": "completed",
      "highlights": [
        "Next.js — Players join a room and place bets.",
        "Express server — Checks balances and broadcasts room updates.",
        "Redis — Stores players, balances and the pot. Empty rooms are deleted."
      ]
    },
    {
      "id": "project-2",
      "name": "Serverless QR Code Generator",
      "shortDescription": "Generate a QR code with Python on AWS Lambda and serve it from S3.",
      "longDescription": "Paste a URL and the browser displays a QR code. I used a Python function on AWS Lambda to generate the image and store it in S3, so there’s no web server to maintain.",
      "technologies": [
        "Python",
        "AWS Lambda",
        "S3",
        "boto3",
        "Docker"
      ],
      "githubUrl": "https://github.com/shubhranshu-pandey/Serverless-QR-Code-generator",
      "imageUrl": "/qrcodegenerator.png",
      "status": "completed",
      "highlights": [
        "Browser — A static page collects the URL.",
        "AWS Lambda — Python generates a QR code and returns the image URL after upload.",
        "Amazon S3 — The browser loads the QR image directly from S3."
      ]
    },
    {
      "id": "project-3",
      "name": "CipherSQLStudio",
      "shortDescription": "Practise SQL with live query results, hints and saved attempts.",
      "longDescription": "I built a SQL practice app where learners can run queries, get hints and revisit past attempts. PostgreSQL runs the exercises while MongoDB stores assignments and progress.",
      "technologies": [
        "React",
        "Monaco Editor",
        "Express",
        "PostgreSQL",
        "MongoDB Atlas",
        "Docker"
      ],
      "githubUrl": "https://github.com/shubhranshu-pandey/CipherSQLStudio",
      "imageUrl": "/sql.svg",
      "status": "completed",
      "highlights": [
        "React + Monaco — Learners open an assignment and write SQL.",
        "Node.js + Express — Routes exercise queries and saves each attempt.",
        "PostgreSQL — Runs practice queries.",
        "MongoDB Atlas — Stores users, assignments and attempts."
      ]
    },
    {
      "id": "project-4",
      "name": "Self-Healing Infrastructure",
      "shortDescription": "A recovery experiment for DigiChips on Kubernetes.",
      "longDescription": "I plan to run DigiChips on Kubernetes and test what happens when a container hangs or a pod disappears. I’ll measure how long recovery takes and check whether players can rejoin with their balances intact.",
      "technologies": [
        "Kubernetes",
        "Docker",
        "Terraform",
        "Prometheus",
        "Grafana",
        "Alertmanager"
      ],
      "imageUrl": "/digichips-recovery.svg",
      "status": "planned",
      "highlights": [
        "DigiChips on Kubernetes — Use Terraform to provision the environment, then deploy the app and configure health probes.",
        "Recovery tests — Hang a container to test liveness restarts. Delete a pod to test replacement by the Deployment.",
        "Prometheus — Chart recovery time in Grafana and route alerts through Alertmanager.",
        "Player reconnect test — Compare balances in Redis before and after reconnecting."
      ]
    }
  ],

  skills: [
    {
      "category": "Cloud",
      "skills": [
        "AWS",
        "Microsoft Azure",
        "EC2",
        "S3",
        "AWS Lambda",
        "IAM",
        "VPC",
        "Route 53",
        "API Gateway",
        "ECR",
        "ECS",
        "CloudFront",
        "Auto Scaling",
        "Serverless Architecture"
      ]
    },
    {
      "category": "CI/CD & automation",
      "skills": [
        "CI/CD",
        "Azure DevOps",
        "Jenkins",
        "GitHub Actions",
        "Terraform",
        "CloudFormation",
        "Ansible",
        "Infrastructure as Code (IaC)",
        "DevSecOps",
        "SonarQube",
        "Git",
        "GitHub"
      ]
    },
    {
      "category": "Containers & networking",
      "skills": [
        "Docker",
        "Docker Compose",
        "Kubernetes",
        "Nginx",
        "Reverse Proxy",
        "Load Balancing",
        "DNS Management"
      ]
    },
    {
      "category": "Monitoring",
      "skills": [
        "Monitoring",
        "Prometheus",
        "Grafana",
        "Alertmanager",
        "Nagios",
        "CloudWatch"
      ]
    },
    {
      "category": "Programming & databases",
      "skills": [
        "Python",
        "Bash",
        "JavaScript",
        "Node.js",
        "Express.js",
        "REST APIs",
        "React",
        "HTML",
        "CSS",
        "C++",
        "C",
        "Java",
        "PostgreSQL",
        "MongoDB",
        "SQLite"
      ]
    },
    {
      "category": "Systems & tools",
      "skills": [
        "Linux",
        "Ubuntu",
        "VS Code",
        "Postman",
        "Jira",
        "ChatGPT"
      ]
    }
  ],

  // INTERESTS
  // ----------------------------------------------------------
  interests: [
    'Cloud & DevOps',
    'Open Source',
    'System Design',
    'Developer Tooling',
  ],
};
