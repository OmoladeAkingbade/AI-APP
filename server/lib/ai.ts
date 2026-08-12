// we are not using any openai models, like gpt5, 4 or anything like that,
//those r pd, we'll be using free models.
// probable downside to using free mode, rate limits and also training the model with provided data

import OpenAI from "openai";
import dotenv from "dotenv";
import { TrainingPlan, UserProfile } from "../types";

dotenv.config();

export async function generateTrainingPlan(
  profile: UserProfile | Record<string, any>,
): Promise<TrainingPlan> {
  //Normalise profile data to ensure it matches the expected structure of UserProfile
  const normalizedProfile: UserProfile = {
    goal: profile.goal || "bulk",
    experience: profile.experience || "intermediate",
    days_per_week: profile.days_per_week || 4,
    session_length: profile.session_length || 60,
    equipment: profile.equipment || "full gym",
    injuries: profile.injuries || null,
    preferred_split: profile.preferred_split || "upper/lower",
  };
}
