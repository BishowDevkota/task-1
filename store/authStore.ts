"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthState, User } from "@/types";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,

      login: (token: string, user: User) => {
        // Also keep token in localStorage for API interceptor
        if (typeof window !== "undefined") {
          localStorage.setItem("auth_token", token);
        }
        set({ token, user, isAuthenticated: true });
      },

      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("auth_token");
        }
        set({ token: null, user: null, isAuthenticated: false });
      },
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        // Re-sync token to localStorage after rehydration
        if (state?.token && typeof window !== "undefined") {
          localStorage.setItem("auth_token", state.token);
        }
      },
    }
  )
);
