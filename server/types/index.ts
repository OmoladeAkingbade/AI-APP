export interface UserProfile {
  goal: number;
  experience: string;
  days_per_week: number;
  session_length: number;
  equipment: string;
  injuries?: string | null;
  preferred_split: string;
}

export interface TrainingPlan {
  id: string;
  user_id: string;
  overview: PlanOverview; //for what the plan will be looking like
  weeklySchedule: DaySchedule[]; //for what a user need to work on a daily basis.
  progression: string;
  version: number;
  created_at: Date;
}

export interface PlanOverview {
  goal: string;
  frequency: string;
  split: string;
  notes: string;
}

export interface DaySchedule {
  day: string;
  focus: string;
  exercises: Exercise[];
}

// exercise..name,sets,reps,rest,rpe,notes and alternatives

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  rpe: number;
  notes?: string | null;
  alternatives?: string[] | null;
}
