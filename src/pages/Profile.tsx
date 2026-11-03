import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router";

const Profile = () => {
  const { user, isLoading, plan } = useAuth();

  // const plan = true; //temporary var.

  if (!user && !isLoading) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  if (!plan) {
    return <Navigate to="/onboarding" replace />;
  }

  return (<div className="min-h-screen pt-24 pb-12 px-6">
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"></div>
      <div>
        <h1> Your Training Plan</h1>
        <p> Vesrion {plan.version} * created at</p>
      </div>
    </div>
  </div>)
};

export default Profile;
