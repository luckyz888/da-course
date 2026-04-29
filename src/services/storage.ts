export interface ProjectProgress {
  code: string;
  completed: boolean;
  lastUpdated: number;
  tasks: Record<string, boolean>;
}

export interface QuizProgress {
  questionId: string;
  answeredCorrectly: boolean;
  attempts: number;
  lastAttempt: number;
}

export interface LearningProgress {
  projects: Record<string, ProjectProgress>;
  quizResults: QuizProgress[];
  completedModels: string[];
  completedControversies: string[];
  totalTimeSpent: number;
  lastActivity: number;
}

const STORAGE_KEY = 'data_analysis_learning_progress';

const defaultProgress: LearningProgress = {
  projects: {},
  quizResults: [],
  completedModels: [],
  completedControversies: [],
  totalTimeSpent: 0,
  lastActivity: Date.now()
};

export const getProgress = (): LearningProgress => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to read progress:', error);
  }
  return { ...defaultProgress };
};

const saveProgress = (progress: LearningProgress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
};

export const saveProjectProgress = (projectId: string, progress: Partial<ProjectProgress>) => {
  const allProgress = getProgress();
  const existing = allProgress.projects[projectId] || {
    code: '',
    completed: false,
    lastUpdated: Date.now(),
    tasks: {}
  };
  
  allProgress.projects[projectId] = {
    ...existing,
    ...progress,
    lastUpdated: Date.now()
  };
  
  saveProgress(allProgress);
};

export const getProjectProgress = (projectId: string): ProjectProgress => {
  const progress = getProgress();
  return progress.projects[projectId] || {
    code: '',
    completed: false,
    lastUpdated: 0,
    tasks: {}
  };
};

export const saveTaskProgress = (projectId: string, taskId: string, completed: boolean) => {
  const allProgress = getProgress();
  if (!allProgress.projects[projectId]) {
    allProgress.projects[projectId] = {
      code: '',
      completed: false,
      lastUpdated: Date.now(),
      tasks: {}
    };
  }
  
  allProgress.projects[projectId].tasks[taskId] = completed;
  allProgress.projects[projectId].lastUpdated = Date.now();
  
  saveProgress(allProgress);
};

export const recordQuizAnswer = (questionId: string, answeredCorrectly: boolean) => {
  const allProgress = getProgress();
  const existing = allProgress.quizResults.find(q => q.questionId === questionId);
  
  if (existing) {
    existing.attempts += 1;
    existing.lastAttempt = Date.now();
    if (answeredCorrectly) {
      existing.answeredCorrectly = true;
    }
  } else {
    allProgress.quizResults.push({
      questionId,
      answeredCorrectly,
      attempts: 1,
      lastAttempt: Date.now()
    });
  }
  
  saveProgress(allProgress);
};

export const getQuizProgress = (questionId: string): QuizProgress | undefined => {
  const progress = getProgress();
  return progress.quizResults.find(q => q.questionId === questionId);
};

export const markModelCompleted = (modelId: string) => {
  const allProgress = getProgress();
  if (!allProgress.completedModels.includes(modelId)) {
    allProgress.completedModels.push(modelId);
    saveProgress(allProgress);
  }
};

export const markControversyCompleted = (controversyId: string) => {
  const allProgress = getProgress();
  if (!allProgress.completedControversies.includes(controversyId)) {
    allProgress.completedControversies.push(controversyId);
    saveProgress(allProgress);
  }
};

export const incrementTimeSpent = (seconds: number) => {
  const allProgress = getProgress();
  allProgress.totalTimeSpent += seconds;
  allProgress.lastActivity = Date.now();
  saveProgress(allProgress);
};

export const getCompletedProjectsCount = (): number => {
  const progress = getProgress();
  return Object.values(progress.projects).filter(p => p.completed).length;
};

export const getTotalProjectsCount = (): number => {
  const progress = getProgress();
  return Object.keys(progress.projects).length;
};

export const getQuizScore = (): { correct: number; total: number } => {
  const progress = getProgress();
  const correct = progress.quizResults.filter(q => q.answeredCorrectly).length;
  return { correct, total: progress.quizResults.length };
};

export const resetProgress = () => {
  saveProgress({ ...defaultProgress });
};

export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}小时${minutes}分钟`;
  } else if (minutes > 0) {
    return `${minutes}分钟${secs}秒`;
  } else {
    return `${secs}秒`;
  }
};