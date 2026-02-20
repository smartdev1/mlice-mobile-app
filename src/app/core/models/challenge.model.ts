export type ChallengeStatus = 'available' | 'in_progress' | 'completed' | 'failed';
export type ChallengeCategory = 'nutrition' | 'fitness' | 'wellness' | 'fasting';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: ChallengeCategory;
  duration: number; // days
  difficulty: 'easy' | 'medium' | 'hard';
  goals: string[];
  rewards?: string;
  isPremium: boolean;
  participants?: number;
}

export interface UserChallenge {
  id: string;
  challengeId: string;
  challenge: Challenge;
  status: ChallengeStatus;
  startDate: Date;
  endDate: Date;
  progress: number; // percentage 0-100
  currentDay: number;
  completedTasks: string[];
}

export interface ChallengeProgress {
  day: number;
  completed: boolean;
  notes?: string;
}
