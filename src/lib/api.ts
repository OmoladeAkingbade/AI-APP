import type { userProfile } from "../types";
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

async function post(path: string, body: object) {
  const res = await fetch(`${BASE_URL}/api/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = [
      body.error,
      body.details,
    ]
      .filter((value): value is string => typeof value === "string")
      .join(": ");
    throw new Error(
      message || `Request failed (${res.status})`,
    );
  }
  return res.json();
}

async function get(path: string) {
  const res = await fetch(`${BASE_URL}/api/${path}`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(
      (await res.json().catch(() => ({}))).error || "Request failed",
    );
  }
  return res.json();
}

export const api = {
  saveProfile: (
    userId: string,
    profile: Omit<userProfile, "userId" | "updatedAt">,
  ) => {
    return post("profile", { userId, ...profile });
  },

  generatePlan: (userId: string) => {
    return post("plan/generate", { userId });
  },

  getCurrentPlan: (userId: string) => {
    return get(`plan/current?userId=${userId}`);
  },
};
