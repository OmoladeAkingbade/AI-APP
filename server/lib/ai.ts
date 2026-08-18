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
  //to connect our api, we are using Open Router, which is a free, we create an account and get an api key, then we can use that api key to connect to the api, we can use the api to generate a training plan based on the user's submission.

  const apiKey = process.env.OPEN_ROUTER_API_KEY;

  if (!apiKey) {
    throw new Error(
      "OPEN_ROUTER_API_KEY is not set in the environment variables",
    );
  }

  //initialize the OpenAI client and change the model we want to use
  //because we are using open router rather than openai. open router allows
  //us to use multiple models. Now  to use open router on openai we do this:
  // we change the base url to that of open router:

  const openai = new OpenAI({
    apiKey,
    baseURL: "https://openrouter.ai/api/v1",
    defaultHeaders: {
      "HTTP-Referer": process.env.BASE_URL || "http://localhost:3001",
      "X-Title": "FitnessAI PLAN GENERATOR",
    },
  });

  // to undrstand better, just know that open ai is a company that provides access to various/multiple AI models,
  // but open router is a platform that allows us to access multiple models from different providers, including openai.
  //open router allows us to access all models

  // build the prompt to send to the model.

  const prompt = buildPrompt(normalizedProfile);
}

function buildPrompt(profile: UserProfile): string {
  const goalMap: Record<string, string> = {
    bulk: "build muscle and gain size",
    cut: "lose fat and get lean",
    recom: "simultaneously build muscle and lose fat",
    strength: "build maximum strength and power",
    endurance: "improve cardiovascular fitness and stamina",
  };

  const experienceMap: Record<string, string> = {
    beginner:
      "beginner(0-1 years of training experience), new to structured training, limited experience",
    intermediate:
      " intermediate(1-3 years of training experience), some experience with structured training, familiar with basic exercises",
    advanced:
      "advanced(3+ years of training experience), extensive experience with structured training, proficient in various exercises and techniques",
  };

  const equipmentMap: Record<string, string> = {
    full_gym:
      "access to a full gym with a wide range of equipment, including free weights, machines, and cardio equipment",
    home: "access to a home gym with limited equipment",
    dumbbells: "only dumbbells available",
  };

  const splitMap: Record<string, string> = {
    full_body: "full body workouts",
    upper_lower: "upper/lower split",
    ppl: "push/pull/legs split",
    custom: "best split for their goals",
  };

  return `Create a personalized ${profile.days_per_week}-day per week training plan for someone with the following profile:`;
}
