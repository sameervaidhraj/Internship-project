export const portfolioProfile = {
  name: 'Sameer Vaidhraj',
  title: 'Cloud & DevOps Engineer | Full Stack Developer',
  location: 'Madhya Pradesh, India',
  email: 'sameervaidhraj@gmail.com',
  phone: '+91-7999855362',
  github: 'https://github.com/sameervaidhraj',
  linkedin: 'https://www.linkedin.com/in/sameer-vaidhraj-b9b338273',
  summary:
    'Cloud Platform and DevOps Engineer with hands-on experience designing cloud-native infrastructure, deployment automation, CI/CD pipelines, and scalable backend platforms.'
};

export const portfolioStats = [
  { label: 'Projects Completed', value: 4 },
  { label: 'Certifications', value: 3 },
  { label: 'Internship Experience', value: 2 },
  { label: 'Technologies Known', value: 20 }
];

export const skills = [
  {
    category: 'Programming',
    items: ['Python', 'JavaScript', 'Bash', 'SQL']
  },
  {
    category: 'Cloud',
    items: ['AWS', 'Azure', 'OCI', 'Linux']
  },
  {
    category: 'DevOps',
    items: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'GitHub Actions']
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis']
  },
  {
    category: 'Monitoring',
    items: ['Grafana', 'Prometheus', 'CloudWatch']
  }
];

export const experience = [
  {
    role: 'Cloud DevOps Engineer Intern',
    company: 'Aaptatt Pvt. Ltd.',
    duration: 'May 2026 - Present',
    points: [
      'Working on AWS cloud infrastructure, deployment automation, CI/CD pipelines, Linux administration, and cloud operations.',
      'Building automated deployment workflows and infrastructure provisioning processes.',
      'Managing Dockerized applications, monitoring systems, troubleshooting production issues, and improving platform reliability.'
    ]
  },
  {
    role: 'Cloud Computing Intern',
    company: 'Codec Technologies',
    duration: 'Jan 2026 - Apr 2026',
    points: [
      'Worked on AWS deployments, Linux systems administration, automation, and infrastructure monitoring.',
      'Assisted in deployment automation, cloud operations, debugging, and infrastructure management.',
      'Gained hands-on experience with networking, cloud architecture, and DevOps practices.'
    ]
  }
];

export const featuredProjects = [
  {
    title: 'Infrastructure Automation & Platform Engineering',
    description:
      'Built Infrastructure as Code solutions using Terraform, CloudFormation, AWS, and GitHub Actions.',
    technologies: ['Terraform', 'CloudFormation', 'AWS', 'GitHub Actions'],
    category: 'Platform Engineering',
    featured: true,
    githubLink: 'https://github.com/sameervaidhraj',
    liveLink: 'https://vercel.com',
    image: '',
    createdAt: '2026-05-01T00:00:00.000Z'
  },
  {
    title: 'Cloud-Native Application Platform',
    description:
      'Designed and deployed scalable backend services using FastAPI, PostgreSQL, Redis, Docker, and AWS.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    category: 'Backend Systems',
    featured: true,
    githubLink: 'https://github.com/sameervaidhraj',
    liveLink: 'https://render.com',
    image: '',
    createdAt: '2026-04-01T00:00:00.000Z'
  },
  {
    title: 'AWS Monitoring & Reliability Platform',
    description:
      'Built infrastructure monitoring solution using CloudWatch, Prometheus, Grafana, and Linux.',
    technologies: ['CloudWatch', 'Prometheus', 'Grafana', 'Linux'],
    category: 'Observability',
    featured: false,
    githubLink: 'https://github.com/sameervaidhraj',
    liveLink: 'https://aws.amazon.com',
    image: '',
    createdAt: '2026-03-01T00:00:00.000Z'
  },
  {
    title: 'Project Aegis - Secrets Management Platform',
    description:
      'Developed secure platform using FastAPI, PostgreSQL, Redis, Docker, and HashiCorp Vault.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'Vault', 'Docker'],
    category: 'Security',
    featured: true,
    githubLink: 'https://github.com/sameervaidhraj',
    liveLink: 'https://example.com',
    image: '',
    createdAt: '2026-02-01T00:00:00.000Z'
  }
];

export const certificationsSeed = [
  {
    title: 'Oracle Cloud Infrastructure DevOps Professional',
    issuer: 'Oracle',
    issueDate: '2027',
    certificateImage: '',
    credentialURL: ''
  },
  {
    title: 'Oracle Cloud Infrastructure Foundations Associate',
    issuer: 'Oracle',
    issueDate: '2027',
    certificateImage: '',
    credentialURL: ''
  },
  {
    title: 'Microsoft Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    issueDate: '2027',
    certificateImage: '',
    credentialURL: ''
  }
];

export const testimonialsSeed = [
  {
    name: 'Platform Lead',
    designation: 'Engineering Manager',
    company: 'Cloud Team',
    feedback:
      'Sameer brings strong automation instincts and executes infrastructure tasks with a reliability-first mindset.',
    image: ''
  },
  {
    name: 'DevOps Mentor',
    designation: 'Senior DevOps Engineer',
    company: 'Mentorship Network',
    feedback:
      'He is practical, fast to learn, and consistently improves deployment workflows with good operational judgment.',
    image: ''
  }
];
