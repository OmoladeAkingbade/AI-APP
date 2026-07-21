import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router";

const Profile = () => {
  const { user, isLoading } = useAuth();

  const plan = false; //temporary var.

  if (!user && !isLoading) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  if (!plan) {
    return <Navigate to="/onboarding" replace />;
  }

  return <div>Profile Page</div>;
};

export default Profile;
