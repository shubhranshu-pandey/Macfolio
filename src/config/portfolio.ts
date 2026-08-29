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
  status: 'live' | 'in-progress' | 'archived' | 'completed';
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
    firstName: 'Shubhranshu Pandey',
    title: 'DevOps Engineer',
    subtitle: 'DevOps Engineer · Developer · Problem Solver',
    bio: 'DevOps Engineer. I love building things and helping others.',
    longBio: `At the start of my academic journey in Computer Science, I began building practical, real-world projects with a strong focus on cloud and DevOps fundamentals. I enjoy working with technologies like AWS, Azure, Docker, Linux, and CI/CD tools to design reliable and scalable systems. Through hands-on projects, formal training, and my DevOps internship experience, I have developed a solid understanding of automation, cloud infrastructure, containerization, CI/CD, and deployment workflows. I enjoy continuously learning and applying engineering principles to solve real problems efficiently.`,
    location: 'Bangalore, India',
    email: 'shubhranshu.pro@gmail.com',
    avatar: '/shubhranshu.jpg',
    availableForWork: true,
  },

  socials: {
    github: 'https://github.com/shubhranshu-pandey',
    linkedin: 'https://www.linkedin.com/in/shubhranshu-pandey21/',
  },

  resume: {
    url: 'https://drive.google.com/file/d/1jxDU8EH3Ox8_NsLC3QPwvuunjjnsWnbR/view?usp=sharing',
    downloadUrl: 'https://drive.usercontent.google.com/download?id=1jxDU8EH3Ox8_NsLC3QPwvuunjjnsWnbR&export=download&authuser=0&confirm=t&uuid=a9ea6133-2e66-4074-af3d-ff5ded62c577&at=AFYLz4NfGxXtBpy5nufIDAOmcbmU:1787988685466',
    filename: 'Shubhranshu_Resume.pdf',
  },

  // ----------------------------------------------------------
  // EXPERIENCE
  // ----------------------------------------------------------
  experience: [
    {
      id: 'exp-1',
      company: 'Mphasis',
      logo: '/mphasis.png',
      position: 'Associate Software Engineer Intern (DevOps)',
      startDate: 'Jan 2026',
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
      position: 'AI Training Contributor',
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
      startDate: 'Jun 2025',
      endDate: 'Jul 2025',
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
      id: 'project-1',
      name: 'Lost & Found Portal',
      shortDescription: 'Full-stack web app for reporting, browsing, and claiming lost and found items with a moderated approval workflow.',
      longDescription:
        'A comprehensive Lost & Found Portal built with Node.js, Express, React, and SQLite. Users can submit lost or found items, browse approved listings, and securely claim items. All submissions go through a moderation queue where admins can approve or reject content before it goes public. Features include role-based access control, real-time status updates, and a full RESTful API.',
      technologies: ['React', 'Node.js', 'Express', 'SQLite', 'CSS'],
      githubUrl: 'https://github.com/shubhranshu-pandey/Lost-and-Found',
      liveUrl: '',
      imageUrl: '/lostandfound.png',
      status: 'completed',
      highlights: [
        'Moderated approval workflow: Pending → Approved → Claimed lifecycle for every submission',
        'Secure moderator dashboard with role-based authentication',
        'Full RESTful API with CRUD operations and status transitions',
        'Responsive design that works across all device sizes',
      ],
      featured: true,
    },
    {
      id: 'project-2',
      name: 'Serverless QR Code Generator',
      shortDescription: 'Generate QR codes for any URL via a serverless AWS Lambda backend — codes are stored and served directly from S3.',
      longDescription:
        'A modern web app that generates QR codes for any URL using a serverless backend powered by AWS Lambda and S3. The backend is written in Python and uses the qrcode and Pillow libraries to generate QR images, which are then uploaded to an S3 bucket with public read access. The static frontend (HTML/CSS/JS) sends a POST request to the Lambda function URL and displays the returned S3-hosted image. Includes Docker support for serving the frontend via Nginx.',
      technologies: ['AWS Lambda', 'Amazon S3', 'Python', 'HTML', 'CSS', 'JavaScript', 'Docker', 'Nginx'],
      githubUrl: 'https://github.com/shubhranshu-pandey/Serverless-QR-Code-generator',
      liveUrl: '',
      imageUrl: '/qrcodegenerator.png',
      status: 'completed',
      highlights: [
        'Fully serverless backend — no servers to provision or manage',
        'QR codes stored on S3 and served via public URLs',
        'Lambda function packaged with vendored dependencies for zero-setup deployment',
        'Docker + Nginx setup included for self-hosted frontend deployments',
      ],
      featured: true,
    },
    {
      id: 'project-3',
      name: 'Where Is My Money Going?',
      shortDescription: 'Upload your bank statement and instantly see where your money goes — categorized spending, trends, recurring payments, and insights in one dashboard.',
      longDescription:
        'A smart personal finance app that turns bank and credit-card statements into a clear picture of spending. Users upload a statement and the app extracts and categorizes transactions, identifies spending patterns, tracks recurring payments, and presents spending insights through an intuitive dashboard. Built to make personal finance transparent and actionable without any manual data entry.',
      technologies: ['React', 'Node.js', 'Python', 'AWS'],
      githubUrl: '',
      liveUrl: '',
      imageUrl: '',
      status: 'in-progress',
      highlights: [
        'Automatic transaction extraction and categorization from uploaded statements',
        'Spending pattern analysis with trend tracking over time',
        'Recurring payment detection across billing cycles',
        'Intuitive dashboard with category breakdowns and top merchant insights',
      ],
      featured: true,
    },
  ],

  // ----------------------------------------------------------
  // SKILLS
  // ----------------------------------------------------------
  skills: [
    {
      category: 'Languages',
      skills: ['C++', 'C', 'Python', 'Bash'],
    },
    {
      category: 'Web Technologies',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
    },
    {
      category: 'DevOps & Cloud',
      skills: ['AWS', 'Microsoft Azure', 'Docker', 'Linux', 'Terraform', 'Jenkins', 'Kubernetes', 'CI/CD', 'Prometheus', 'Grafana'],
    },
    {
      category: 'Databases',
      skills: ['MySQL', 'SQLite'],
    },
    {
      category: 'Tools',
      skills: ['GitHub', 'Git', 'Azure DevOps', 'Nginx'],
    },
    {
      category: 'Soft Skills',
      skills: ['Problem-Solving', 'Team Player', 'Project Management', 'Adaptability'],
    },
  ],

  // ----------------------------------------------------------
  // INTERESTS
  // ----------------------------------------------------------
  interests: [
    'Cloud & DevOps',
    'Open Source',
    'System Design',
    'Developer Tooling',
  ],
};
