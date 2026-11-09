import { Calendar, Dumbbell, RefreshCcw, Target, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router";
import { Card } from "../components/ui/Card";
import { PlanDisplay } from "../components/plan/PlanDisplay";

const Profile = () => {
  const { user, isLoading, plan, generatePlan } = useAuth();

  // const plan = true; //temporary var.

  if (!user && !isLoading) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  if (!plan) {
    return <Navigate to="/onboarding" replace />;
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1"> Your Training Plan</h1>
            <p className="text-[var(--color-muted)]"> Version {plan?.version} * created {plan ? formatDate(plan.createdAt) : ""}</p>
          </div>
          <Button variant="secondary" className="gap-2" onClick={async () => await generatePlan()}>
            <RefreshCcw className="w-4 h-4" />
            Regenerate Plan
          </Button>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card variant="bordered" className="flex items-center gap-3">
            <div>
              <Target className="w-5 h-5 text-[var(--color-accent)]" />
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Goal</p>
              <p className="font-medium text-sm">{plan?.overview.goal}</p>
            </div>
          </Card>

          <Card variant="bordered" className="flex items-center gap-3">
            <div>
              <Calendar className="w-5 h-5 text-[var(--color-accent)]" />
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Frequency</p>
              <p className="font-medium text-sm">{plan?.overview.frequency}</p>
            </div>
          </Card>

          <Card variant="bordered" className="flex items-center gap-3">
            <div>
              <Dumbbell className="w-5 h-5 text-[var(--color-accent)]" />
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Split</p>
              <p className="font-medium text-sm">{plan?.overview.split}</p>
            </div>
          </Card>

          <Card variant="bordered" className="flex items-center gap-3">
            <div>
              <TrendingUp className="w-5 h-5 text-[var(--color-accent)]" />
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Version</p>
              <p className="font-medium text-sm">{plan?.version}</p>
            </div>
          </Card>
        </div>

        {/* plan notes */}

        <Card variant="bordered" className="mb-8">

          <h2 className="text-lg font-semibold mb-2">Program Notes</h2>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">{plan?.overview.notes}</p>

        </Card>

        {/* weekly schedule */}
        <h2 className="text-xl font-semibold mb-4">Weekly Schedule</h2>
        <PlanDisplay weeklySchedule={plan?.weeklySchedule || []} />

        <Card variant="bordered" className="mb-8">

          <h2 className="text-lg font-semibold mb-2">Progression Strategy</h2>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">{plan?.progression}</p>

        </Card>
      </div>
    </div>)
};

export default Profile;
