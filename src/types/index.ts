export type Level = {
  id: number;
  slug: string;
  title: string;
  description: string;
  color: string;
  icon: string;
  totalModules: number;
  totalHours: number;
  certificate: string;
};

export type Module = {
  id: string;
  levelId: number;
  slug: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  moduleId: string;
  slug: string;
  title: string;
  contentMd: string;
  durationMinutes: number;
  hasInlineQuiz: boolean;
};

export type Lab = {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  tags: string[];
  estimatedMinutes: number;
  isAvailable: boolean;
};

export type Challenge = {
  id: string;
  slug: string;
  title: string;
  category: "forensics" | "protocol" | "recon" | "exploitation" | "defense";
  difficulty: 1 | 2 | 3 | 4 | 5;
  points: number;
  description: string;
  tags: string[];
  isSolved?: boolean;
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  year: number;
  sector: string;
  summary: string;
  body: string;
  tags: string[];
  severity: "critical" | "high" | "medium";
};

export type GlossaryTerm = {
  id: string;
  term: string;
  definition: string;
  tags: string[];
};

export type UserProgress = {
  completedLessons: string[];
  currentLevel: number;
  xp: number;
  streakDays: number;
};
