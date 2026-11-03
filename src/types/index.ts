export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface userProfile {
  userId: string;
  goal: "cut" | "bulk" | "recomp" | "strength" | "endurance";
  experience: "beginner" | "intermediate" | "advanced";
  daysPerWeek: number;
  sessionLength: number;
  equipment: "full_gym" | "home" | "dumbbells";
  injuries?: string | null;
  preferredSplit: "full_body" | "upper_lower" | "ppl" | "custom";
  updatedAt: string;
}

export interface TrainingPlan {
  id: string;
  userId: string;
  overview: PlanOverview; //for what the plan will be looking like
  weeklySchedule: DaySchedule[]; //for what a user need to work on a daily basis.
  progression: string;
  version: number;
  createdAt: string;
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

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  rpe: number;
  notes?: string | null;
  alternatives?: string[] | null;
}
