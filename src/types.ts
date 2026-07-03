export interface StudentProfile {
  fullName: string;
  username: string;
  degree: string;
  currentYear: string;
  careerGoal: string;
  avatarSeed: string;
}

export interface StudyModule {
  id: string;
  title: string;
  category: 'core' | 'technical' | 'tools' | 'aptitude' | 'soft-skills';
  progress: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  completed: boolean;
  description: string;
  subtopics: string[];
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InterviewCard {
  id: string;
  question: string;
  answer: string;
  category: 'HR' | 'Technical' | 'Coding' | 'Behavioral' | 'System Design' | 'Resume';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTime: string;
  bookmarked?: boolean;
}
