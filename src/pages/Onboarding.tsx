import React from "react";
import { useAuth } from "../context/AuthContext";
import { RedirectToSignIn, SignedIn } from "@neondatabase/neon-js/auth/react";

const Onboarding = () => {
  const { user } = useAuth();

  if (!user) {
    // RedirectToSignIn is a component from neon db, they allow us to have a bunch of componets that
    // we can use throughout our app, this one is to redirect d user to the sign in page if they are not authenticated.
    return <RedirectToSignIn />;
  }
  return (
    <SignedIn> // this is also a neon-js component, it'll only render the children if d user is signed in.
      <div className="min-h-screen pt-24 pb-12 px-6">
        <div className="max-w-xl mx-auto">
          {/* progress indicator */}

          {/* step1: questionnaire */}
          {/* step2: generating  */}
        </div>
      </div>
    </SignedIn>
  );
};

export default Onboarding;
