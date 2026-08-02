export type UserRole = 'student' | 'counselor' | 'placement_officer' | 'admin';

export type SkillProficiency = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface TechnicalSkill {
  id: string;
  name: string;
  category: string;
  proficiency: SkillProficiency;
  yearsExperience: number;
}

export interface AcademicRecord {
  department: string;
  currentSemester: number;
  cgpa: number;
  courseGrades: { [courseName: string]: number };
}

export interface StudentProject {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  complexity: 'Basic' | 'Intermediate' | 'Advanced';
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: number;
  credentialUrl?: string;
}

export interface PersonalityScores {
  ocean: {
    openness: number;
    conscientiousness: number;
    extraversion: number;
    agreeableness: number;
    neuroticism: number;
  };
  riasec: {
    investigative: number;
    realistic: number;
    artistic: number;
    social: number;
    enterprising: number;
    conventional: number;
  };
}

export interface AssessmentState {
  technicalCompleted: boolean;
  aptitudeCompleted: boolean;
  personalityCompleted: boolean;
  technicalScore: number; // 0 - 100
  aptitudeScores: {
    quantitative: number;
    logical: number;
    verbal: number;
  };
  personalityScores: PersonalityScores;
}

export interface MissingSkill {
  name: string;
  category: string;
  priority: 'Critical' | 'Recommended' | 'Optional';
  estimatedHours: number;
}

export interface RoadmapMilestone {
  phase: number;
  title: string;
  duration: string;
  targetSkills: string[];
  courses: { name: string; platform: string; url: string; free: boolean }[];
  projectBlueprint: {
    title: string;
    description: string;
    deliverables: string[];
  };
}

export interface CareerRecommendation {
  id: string;
  title: string;
  industry: string;
  matchPercentage: number;
  confidenceScore: number; // 0.0 - 1.0
  salaryRange: { min: number; max: number; avg: number };
  marketGrowth: string;
  matchBreakdown: {
    technicalFit: number;
    aptitudeFit: number;
    personalityFit: number;
    academicFit: number;
  };
  xaiExplanation: string;
  missingSkills: MissingSkill[];
  roadmap: RoadmapMilestone[];
  recommendedCertifications: string[];
  counselorNotes?: string;
  counselorOverrideRank?: number;
}

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl: string;
  academic: AcademicRecord;
  technicalSkills: TechnicalSkill[];
  softSkills: string[];
  projects: StudentProject[];
  certifications: Certification[];
  assessment: AssessmentState;
  preferredIndustries: string[];
  targetRoles: string[];
}
