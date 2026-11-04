import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { TrainingPlan, User, userProfile } from "../types";
import { authClient } from "../lib/auth";
import { api } from "../lib/api";

interface AuthContextType {
  user: User | null;
  plan: TrainingPlan | null;
  isLoading: boolean;
  saveProfile: (
    profile: Omit<userProfile, "userId" | "updatedAt">,
  ) => Promise<void>;
  generatePlan: () => Promise<void>;
  refreshData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [neonUser, setNeonUser] = useState<any>(null);
  const [plan, setPlan] = useState<TrainingPlan | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const planRequestRef = useRef<Promise<void> | null>(null);

  const loadPlan = useCallback((userId: string) => {
    if (planRequestRef.current) return planRequestRef.current;

    const request = (async () => {
      try {
        const planData = await api.getCurrentPlan(userId).catch(() => null);
        if (planData) {
          setPlan({
            id: planData.id,
            userId: planData.userId,
            overview: planData.planJson.overview,
            weeklySchedule: planData.planJson.weeklySchedule,
            progression: planData.planJson.progression,
            version: planData.planJson.version,
            createdAt: planData.createdAt,
          });
        }
      } catch (error) {
        console.error("Error refreshing data:", error);
      } finally {
        planRequestRef.current = null;
      }
    })();

    planRequestRef.current = request;
    return request;
  }, []);

  useEffect(() => {
    async function loadUser() {
      try {
        const result = await authClient.getSession();
        if (result && result.data?.user) {
          setNeonUser(result.data.user);
          await loadPlan(result.data.user.id);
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
  }, [loadPlan]);

  const refreshData = useCallback(async () => {
    if (!neonUser?.id) return;
    await loadPlan(neonUser.id);
  }, [neonUser, loadPlan]);

  async function saveProfile(
    profile: Omit<userProfile, "userId" | "updatedAt">,
  ) {
    if (!neonUser) {
      throw new Error(
        "User is not authenticated: user must be authenticated to save profile",
      );
    }
    await api.saveProfile(neonUser.id, profile);
    await refreshData();
  }

  async function generatePlan() {
    if (!neonUser) {
      throw new Error(
        "User is not authenticated: user must be authenticated to generate plan",
      );
    }
    await api.generatePlan(neonUser.id);
    await refreshData();
  }
  return (
    <AuthContext.Provider
      value={{ user: neonUser, plan, isLoading, saveProfile, generatePlan, refreshData }}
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
