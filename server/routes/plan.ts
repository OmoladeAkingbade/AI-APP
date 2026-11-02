import { Router, type Request, type Response } from "express";
import { prisma } from "../lib/prisma";
import { generateTrainingPlan } from "../lib/ai";

export const planRouter = Router();

planRouter.post("/generate", async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const profile = await prisma.user_profile.findUnique({
      //findUnique fucntion allows us to find one  row in a table based on a unique constraint, in this case we are using the userId as the unique constraint to find the profile of the user.
      where: { user_id: userId },
    });

    if (!profile) {
      return res
        .status(404)
        .json({ error: "User profile not found. Complete onboarding first" });
    }

    //we need to check what the user's latest/current goal/plan is; users are
    //allowed to regenerate thier plans(they can generate multiple plans)

    //NEED THE PLAN TABLE
    const latestPlan = await prisma.training_plans.findFirst({
      where: { user_id: userId },
      orderBy: { created_at: "desc" }, // Get the latest plan based on creation date
      select: { version: true },
    });

    const nextVersion = latestPlan ? latestPlan.version + 1 : 1;

    //we need to create a variable that is going to keep track of the result of our llm query(the resut from the llm will be returned as a json), we will use this variable to store the result of our llm query and then we will use it to create a new plan in the database
    let planJson;

    try {
      planJson = await generateTrainingPlan(profile);
    } catch (error) {
      console.error("AI generation failed:", error);
      return res.status(500).json({
        error: "failed to generate training plan. Please try again",
        details: error instanceof Error ? error.message : "Unknown error",
      });
    }

    const planText = JSON.stringify(planJson, null, 2);

    const newPlan = await prisma.training_plans.create({
      data: {
        user_id: userId,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        plan_json: planJson as any,
        plan_text: planText,
        version: nextVersion,
      },
    });
    res.json({
      id: newPlan.id,
      version: newPlan.version,
      createdAt: newPlan.created_at,
    });

    // Further logic for generating the plan based on the profile
  } catch (error) {
    console.error("Error generating plan request:", error);
    res.status(500).json({ error: "Failed to generate plan" });
  }
});

//get current plan
planRouter.get("/current", async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId as string;
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }
    // since the user might have multiple plans, we use getFindFirst to get one and to make sure it's
    // latest one, we use orderBy: created_at at descendinf order.
    const plan = await prisma.training_plans.findFirst({
      where: { user_id: userId },
      orderBy: { created_at: "desc" },
    });

    if (!plan) {
      return res.status(404).json({ error: "No plan found" });
    }

    res.json({
      id: plan.id,
      userId: plan.user_id,
      planJson: plan.plan_json,
      planText: plan.plan_text,
      version: plan.version,
      createdAt: plan.created_at,
    });
  } catch (error) {
    console.error("Error fetching plan", error);
    res.status(500).json({ error: "Failed to fetch plan" });
  }
});
