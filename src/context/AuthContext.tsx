import { createContext, useContext, useEffect, useState } from "react";
import type { User, userProfile } from "../types";
import { authClient } from "../lib/auth";
import { api } from "../lib/api";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  saveProfile: (
    profile: Omit<userProfile, "userId" | "updatedAt">,
  ) => Promise<void>;
  generatePlan: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [neonUser, setNeonUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const result = await authClient.getSession();
        if (result && result.data?.user) {
          setNeonUser(result.data.user);
        } else {
          setNeonUser(null);
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        setNeonUser(null);
      } finally {
        setIsLoading(false);
      }
    }
    loadUser();
  }, []);

  async function saveProfile(
    profile: Omit<userProfile, "userId" | "updatedAt">,
  ) {
    if (!neonUser) {
      throw new Error(
        "User is not authenticated: user must be authenticated to save profile",
      );
    }
    await api.saveProfile(neonUser.id, profile);
  }

  async function generatePlan() {
    if (!neonUser) {
      throw new Error(
        "User is not authenticated: user must be authenticated to generate plan",
      );
    }
    await api.generatePlan(neonUser.id);
  }
  return (
    <AuthContext.Provider
      value={{ user: neonUser, isLoading, saveProfile, generatePlan }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
