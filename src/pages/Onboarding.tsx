import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { RedirectToSignIn, SignedIn } from "@neondatabase/neon-js/auth/react";
import { Card } from "../components/ui/Card";
import { Select } from "../components/ui/Select";
import { Textarea } from "../components/ui/TextArea";
import { Button } from "../components/ui/Button";
import { ArrowRight, Loader2 } from "lucide-react";
import type { userProfile } from "../types";
import { useNavigate } from "react-router-dom";

const goalOptions = [
  { value: "bulk", label: "Build Muscle (Bulk)" },
  { value: "cut", label: "Lose Fat (Cut)" },
  { value: "recomp", label: "Body Recomposition" },
  { value: "strength", label: "Build Strength" },
  { value: "endurance", label: "Improve Endurance" },
];

const experienceOptions = [
  { value: "beginner", label: "Beginner (0-1 years)" },
  { value: "intermediate", label: "Intermediate (1-3 years)" },
  { value: "advanced", label: "Advanced (3+ years)" },
];

const daysOptions = [
  { value: "2", label: "2 days per week" },
  { value: "3", label: "3 days per week" },
  { value: "4", label: "4 days per week" },
  { value: "5", label: "5 days per week" },
  { value: "6", label: "6 days per week" },
];

const sessionOptions = [
  { value: "30", label: "30 minutes" },
  { value: "45", label: "45 minutes" },
  { value: "60", label: "60 minutes" },
  { value: "90", label: "90 minutes" },
];

const equipmentOptions = [
  { value: "full_gym", label: "Full Gym Access" },
  { value: "home", label: "Home Gym" },
  { value: "dumbbells", label: "Dumbbells Only" },
];

const splitOptions = [
  { value: "full_body", label: "Full Body" },
  { value: "upper_lower", label: "Upper/Lower Split" },
  { value: "ppl", label: "Push/Pull/Legs" },
  { value: "custom", label: "Let AI Decide" },
];

const Onboarding = () => {
  const { user, saveProfile, generatePlan } = useAuth();

  const [formData, setFormData] = React.useState({
    goal: "bulk",
    experience: "intermediate",
    daysPerWeek: "4",
    sessionLenght: "60",
    equipment: "full_gym",
    injuries: "",
    prefferedSplit: "upper_lower",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function updateForm(field: string, value: string) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function handleQuestionnaire(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const profile: Omit<userProfile, "userId" | "updatedAt"> = {
      goal: formData.goal as userProfile["goal"],
      experience: formData.experience as userProfile["experience"],
      daysPerWeek: parseInt(formData.daysPerWeek),
      sessionLength: parseInt(formData.sessionLenght),
      equipment: formData.equipment as userProfile["equipment"],
      injuries: formData.injuries || null,
      preferredSplit: formData.prefferedSplit as userProfile["preferredSplit"],
    };

    try {
      await saveProfile(profile);
      setIsGenerating(true);
      await generatePlan();
      navigate("/profile");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save profile or generate your plan",
      );
    } finally {
      setIsGenerating(false);
    }
    // await saveProfile(profile);
  }

  if (!user) {
    // RedirectToSignIn is a component from neon db, they allow us to have a bunch of componets that
    // we can use throughout our app, this one is to redirect d user to the sign in page if they are not authenticated.
    return <RedirectToSignIn />;
  }
  return (
    <SignedIn>
      {" "}
      // this is also a neon-js component, it'll only render the children if d
      user is signed in.
      <div className="min-h-screen pt-24 pb-12 px-6">
        <div className="max-w-xl mx-auto">
          {/* progress indicator */}

          {/* step1: questionnaire */}

          {!isGenerating ? (
            <Card variant="bordered">
              <h1 className="text-2xl font-bold mb-2">
                Tell us about yourself
              </h1>
              <p className="text-[var(--color-muted)] mb-6">
                Help us create the perfect plan for you
              </p>
              {error && (
                <p className="mb-4 text-sm text-red-600" role="alert">
                  {error}
                </p>
              )}
              <form className="space-y-5" onSubmit={handleQuestionnaire}>
                <Select
                  id="goal"
                  label="what's your primary goal?"
                  options={goalOptions}
                  value={formData.goal}
                  onChange={(e) => updateForm("goal", e.target.value)}
                />
                <Select
                  id="experience"
                  label="Training Experience"
                  options={experienceOptions}
                  value={formData.experience}
                  onChange={(e) => updateForm("experience", e.target.value)}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Select
                    id="daysPerWeek"
                    label="Days per week"
                    options={daysOptions}
                    value={formData.daysPerWeek}
                    onChange={(e) => updateForm("daysPerWeek", e.target.value)}
                  />
                  <Select
                    id="sessionLenght"
                    label="Session Length"
                    options={sessionOptions}
                    value={formData.sessionLenght}
                    onChange={(e) =>
                      updateForm("sessionLenght", e.target.value)
                    }
                  />
                </div>
                <Select
                  id="equipment"
                  label="What equipment do you have access to?"
                  options={equipmentOptions}
                  value={formData.equipment}
                  onChange={(e) => updateForm("equipment", e.target.value)}
                />
                <Select
                  id="prefferedSplit"
                  label="What's your preferred training split?"
                  options={splitOptions}
                  value={formData.prefferedSplit}
                  onChange={(e) => updateForm("prefferedSplit", e.target.value)}
                />
                <Textarea
                  id="injuries"
                  label="Any past injuries or medical conditions? (optional)"
                  placeholder="E.g., lower back issues, shoulder impingement"
                  value={formData.injuries}
                  rows={3}
                  onChange={(e) => updateForm("injuries", e.target.value)}
                />

                <div className="flex gap-3 pt-2">
                  <Button type="submit" className="flex-1 gap-2">
                    Generate my plan <ArrowRight className="w-4 h-4" />{" "}
                  </Button>
                </div>
              </form>
            </Card>
          ) : (
            <Card variant="bordered" className="text-center py-16">
              <Loader2 className="w-12 h-12 text-[var(--color-accent)] mx-auto mb-6 animate-spin" />
              <h1 className="text-2xl font-bold mb-2">Creating your plan</h1>
              <p className="text-[var(--color-muted)]">
                Our AI is generating your personalized workout plan
              </p>
            </Card>
          )}

          {/* step2: generating  */}
        </div>
      </div>
    </SignedIn>
  );
};

export default Onboarding;
