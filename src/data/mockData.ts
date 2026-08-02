import { StudentProfile, CareerRecommendation } from '../types';

export const initialStudentProfile: StudentProfile = {
  id: 'STU-2026-89412',
  fullName: 'Alex Johnson',
  email: 'alex.johnson@university.edu',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  academic: {
    department: 'Computer Science & Engineering',
    currentSemester: 7,
    cgpa: 8.65,
    courseGrades: {
      'Data Structures & Algorithms': 92,
      'Database Management Systems': 88,
      'Operating Systems': 84,
      'Software Engineering': 90,
      'Computer Networks': 78,
      'Artificial Intelligence': 86,
    },
  },
  technicalSkills: [
    { id: '1', name: 'Python', category: 'Programming', proficiency: 'Advanced', yearsExperience: 3 },
    { id: '2', name: 'React.js', category: 'Frontend', proficiency: 'Intermediate', yearsExperience: 2 },
    { id: '3', name: 'PostgreSQL', category: 'Database', proficiency: 'Intermediate', yearsExperience: 1.5 },
    { id: '4', name: 'Docker', category: 'DevOps', proficiency: 'Beginner', yearsExperience: 0.5 },
    { id: '5', name: 'TypeScript', category: 'Programming', proficiency: 'Intermediate', yearsExperience: 1.5 },
    { id: '6', name: 'FastAPI', category: 'Backend', proficiency: 'Intermediate', yearsExperience: 1 },
  ],
  softSkills: ['Problem Solving', 'Team Leadership', 'Analytical Thinking', 'Technical Writing'],
  projects: [
    {
      id: 'p1',
      title: 'Distributed E-Commerce Microservices',
      description: 'Built scalable backend microservices with Async Task queues and Docker containers.',
      techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Redis'],
      githubUrl: 'https://github.com/alexj/ecommerce-micro',
      complexity: 'Advanced',
    },
    {
      id: 'p2',
      title: 'Smart Student Placement Analytics Dashboard',
      description: 'Analytics dashboard built with React and Chart.js for tracking campus readiness.',
      techStack: ['React', 'TypeScript', 'TailwindCSS', 'Recharts'],
      githubUrl: 'https://github.com/alexj/placement-analytics',
      complexity: 'Intermediate',
    },
  ],
  certifications: [
    {
      id: 'c1',
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: 2025,
      credentialUrl: 'https://aws.amazon.com/verification/12345',
    },
    {
      id: 'c2',
      title: 'Meta Front-End Developer Certificate',
      issuer: 'Coursera / Meta',
      year: 2024,
    },
  ],
  assessment: {
    technicalCompleted: true,
    aptitudeCompleted: true,
    personalityCompleted: true,
    technicalScore: 88,
    aptitudeScores: {
      quantitative: 86,
      logical: 92,
      verbal: 82,
    },
    personalityScores: {
      ocean: {
        openness: 88,
        conscientiousness: 84,
        extraversion: 62,
        agreeableness: 76,
        neuroticism: 28,
      },
      riasec: {
        investigative: 92,
        realistic: 65,
        artistic: 55,
        social: 60,
        enterprising: 70,
        conventional: 80,
      },
    },
  },
  preferredIndustries: ['FinTech', 'SaaS Enterprise', 'Cloud Infrastructure'],
  targetRoles: ['Backend Engineering Specialist', 'Full Stack Developer', 'Cloud / DevOps Engineer'],
};

export const defaultRecommendations: CareerRecommendation[] = [
  {
    id: 'rec-1',
    title: 'Backend Systems Engineer',
    industry: 'Cloud Infrastructure / FinTech',
    matchPercentage: 94.2,
    confidenceScore: 0.95,
    salaryRange: { min: 85000, max: 125000, avg: 102000 },
    marketGrowth: '+22% YoY (High Demand)',
    matchBreakdown: {
      technicalFit: 96,
      aptitudeFit: 92,
      personalityFit: 94,
      academicFit: 90,
    },
    xaiExplanation:
      'Your high score in Data Structures (92%), advanced Python & FastAPI skills, intermediate PostgreSQL proficiency, and high Investigative RIASEC score (92) strongly align with scalable backend architecture roles. Your logical reasoning score (92) confirms high readiness for distributed system design.',
    missingSkills: [
      { name: 'Redis Caching & PubSub', category: 'Database', priority: 'Critical', estimatedHours: 15 },
      { name: 'gRPC & Protobuf', category: 'Backend', priority: 'Recommended', estimatedHours: 20 },
      { name: 'Kubernetes Orchestration', category: 'DevOps', priority: 'Optional', estimatedHours: 35 },
    ],
    recommendedCertifications: ['AWS Certified Solutions Architect Associate', 'Certified Kubernetes Application Developer (CKAD)'],
    roadmap: [
      {
        phase: 1,
        title: 'High Performance Caching & In-Memory Data Stores',
        duration: 'Month 1 (Weeks 1-4)',
        targetSkills: ['Redis', 'Memcached', 'Query Optimization'],
        courses: [
          { name: 'Redis University: RU101 Redis Data Structures', platform: 'Redis University', url: '#', free: true },
          { name: 'High-Performance PostgreSQL Masterclass', platform: 'Udemy', url: '#', free: false },
        ],
        projectBlueprint: {
          title: 'Build a Multi-Tier In-Memory Caching Proxy',
          description: 'Implement cache invalidation patterns (Write-through vs Cache-aside) with Redis and FastAPI.',
          deliverables: ['Benchmark query response time improvement (>75%)', 'Docker Compose cluster configuration'],
        },
      },
      {
        phase: 2,
        title: 'Distributed RPC & Event-Driven Architecture',
        duration: 'Month 2 (Weeks 5-8)',
        targetSkills: ['gRPC', 'RabbitMQ', 'Apache Kafka'],
        courses: [
          { name: 'gRPC Microservices in Python & Go', platform: 'Coursera', url: '#', free: false },
          { name: 'Event-Driven Architectures with Kafka', platform: 'Confluent Developer', url: '#', free: true },
        ],
        projectBlueprint: {
          title: 'Real-Time Financial Transaction Event Streaming Pipeline',
          description: 'Process 10,000 events/sec using Kafka stream processors and gRPC service mesh.',
          deliverables: ['End-to-end event consumer benchmarking', 'Grafana dashboard for throughput tracking'],
        },
      },
      {
        phase: 3,
        title: 'Cloud Native Container Deployment & CI/CD',
        duration: 'Month 3 (Weeks 9-12)',
        targetSkills: ['Kubernetes', 'Helm', 'GitHub Actions CI/CD'],
        courses: [
          { name: 'Kubernetes Deep Dive', platform: 'A Cloud Guru', url: '#', free: false },
        ],
        projectBlueprint: {
          title: 'Production Kubernetes Cluster with Auto-scaling',
          description: 'Deploy backend microservices to AWS EKS with Horizontal Pod Autoscaler.',
          deliverables: ['Zero-downtime rolling update deployment script', 'Ingress controller setup with TLS'],
        },
      },
    ],
  },
  {
    id: 'rec-2',
    title: 'Full Stack Web Architect',
    industry: 'SaaS Enterprise / Consumer Tech',
    matchPercentage: 89.5,
    confidenceScore: 0.90,
    salaryRange: { min: 80000, max: 115000, avg: 95000 },
    marketGrowth: '+18% YoY (Very High Demand)',
    matchBreakdown: {
      technicalFit: 90,
      aptitudeFit: 88,
      personalityFit: 89,
      academicFit: 91,
    },
    xaiExplanation:
      'Balanced proficiency in both frontend (React.js, TypeScript) and backend (FastAPI, Python), paired with high project portfolio quality, makes you a strong fit for Full Stack Web Architect roles. Enhancing Next.js SSR and GraphQL will elevate your profile to senior tiers.',
    missingSkills: [
      { name: 'Next.js App Router (SSR/SSG)', category: 'Frontend', priority: 'Critical', estimatedHours: 20 },
      { name: 'GraphQL & Apollo Server', category: 'API Design', priority: 'Recommended', estimatedHours: 15 },
      { name: 'Tailwind CSS Advanced Layouts', category: 'Styling', priority: 'Optional', estimatedHours: 10 },
    ],
    recommendedCertifications: ['Meta Advanced React Developer', 'AWS Certified Developer Associate'],
    roadmap: [
      {
        phase: 1,
        title: 'Modern SSR & Server Components with Next.js',
        duration: 'Month 1 (Weeks 1-4)',
        targetSkills: ['Next.js 14 App Router', 'Server Actions', 'Zustand State'],
        courses: [
          { name: 'Next.js 14 Complete Developer Course', platform: 'Udemy', url: '#', free: false },
        ],
        projectBlueprint: {
          title: 'Enterprise SaaS Dashboard with Server Components',
          description: 'Build a dynamic analytics application using Next.js 14 and Server Actions.',
          deliverables: ['SEO dynamic metadata generator', 'Lighthouse score > 95/100'],
        },
      },
    ],
  },
  {
    id: 'rec-3',
    title: 'Machine Learning / AI Engineer',
    industry: 'Artificial Intelligence & Deep Tech',
    matchPercentage: 84.8,
    confidenceScore: 0.86,
    salaryRange: { min: 90000, max: 140000, avg: 110000 },
    marketGrowth: '+32% YoY (Explosive Growth)',
    matchBreakdown: {
      technicalFit: 82,
      aptitudeFit: 94,
      personalityFit: 88,
      academicFit: 85,
    },
    xaiExplanation:
      'Your outstanding Logical Reasoning (92%) and high Quantitative Aptitude (86%) provide a solid foundation for Machine Learning. While technical Python skills are strong, acquiring PyTorch, Vector Embeddings, and ML Model Deployment skills will bridge the gap.',
    missingSkills: [
      { name: 'PyTorch & Neural Networks', category: 'Machine Learning', priority: 'Critical', estimatedHours: 40 },
      { name: 'Vector Databases (FAISS/Pinecone)', category: 'AI Tools', priority: 'Critical', estimatedHours: 15 },
      { name: 'MLOps & Model Serving (Triton/MLflow)', category: 'MLOps', priority: 'Recommended', estimatedHours: 25 },
    ],
    recommendedCertifications: ['TensorFlow Developer Certificate', 'AWS Certified Machine Learning Specialty'],
    roadmap: [
      {
        phase: 1,
        title: 'Deep Learning & Neural Network Foundations',
        duration: 'Month 1 (Weeks 1-4)',
        targetSkills: ['PyTorch', 'CNNs', 'Transformers Basics'],
        courses: [
          { name: 'Deep Learning Specialization by Andrew Ng', platform: 'Coursera', url: '#', free: true },
        ],
        projectBlueprint: {
          title: 'Fine-Tuning Transformer Model for Code Search',
          description: 'Train a semantic code search engine using PyTorch and HuggingFace Transformers.',
          deliverables: ['PyTorch training pipeline script', 'Model evaluation metrics on synthetic codebase'],
        },
      },
    ],
  },
];

export const cohortAnalyticsData = {
  departmentStats: [
    { department: 'Computer Science', totalStudents: 240, avgCgpa: 8.4, readinessIndex: 88, placedRate: 82 },
    { department: 'Information Tech', totalStudents: 180, avgCgpa: 8.1, readinessIndex: 84, placedRate: 78 },
    { department: 'Electronics & Comm', totalStudents: 210, avgCgpa: 7.9, readinessIndex: 76, placedRate: 68 },
    { department: 'Mechanical Engg', totalStudents: 190, avgCgpa: 7.6, readinessIndex: 68, placedRate: 58 },
  ],
  topSkillStrengths: [
    { skill: 'Python', percentage: 78 },
    { skill: 'Data Structures', percentage: 72 },
    { skill: 'SQL Databases', percentage: 65 },
    { skill: 'React.js', percentage: 58 },
    { skill: 'Git & Version Control', percentage: 84 },
  ],
  widespreadDeficits: [
    { skill: 'Docker & Kubernetes', deficitPercentage: 68 },
    { skill: 'Cloud Architecture (AWS/GCP)', deficitPercentage: 62 },
    { skill: 'System Design & Scalability', deficitPercentage: 54 },
    { skill: 'Automated Testing (CI/CD)', deficitPercentage: 48 },
  ],
};
