import { Router, type Request, type Response } from "express";
import { prisma } from "../lib/prisma";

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
    const planText = JSON.stringify(planJson, null, 2);


    // const newPlan = 

    // Further logic for generating the plan based on the profile
  } catch (error) {
    console.error("Error generating plan request:", error);
    res.status(500).json({ error: "Failed to generate plan" });
  }
});
