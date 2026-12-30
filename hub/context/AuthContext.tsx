"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { Session } from "@supabase/supabase-js";

export type User = {
  id: string;
  username: string;
  avatar_url: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    async function subscribe() {
      const { supabase } = await import("@/lib/supabase");
      if (cancelled) return;
      if (!supabase) {
        // C3 Fix: No silent localStorage fallback in any environment.
        // If Supabase is not configured, simply treat the user as unauthenticated.
        console.warn(
          "[AuthContext] Supabase is not configured. Running in unauthenticated mode."
        );
        setUser(null);
        setLoading(false);
        return;
      }

      const handleSession = async (session: Session | null) => {
        if (typeof window !== "undefined") {
          // Sync the session to an HttpOnly cookie via the server (see /api/auth/session).
          // Never write the JWT with document.cookie — that exposes it to page scripts.
          // Awaited so the cookie exists before we mark the user as logged in and
          // the app navigates to middleware-protected routes (/feed, /registry/submit).
          try {
            await fetch("/api/auth/session", {
              method: session?.access_token ? "POST" : "DELETE",
              headers: session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : undefined,
              credentials: "same-origin",
            });
          } catch {
            /* non-fatal: only server-side gating depends on this cookie */
          }
        }

        if (!session?.user) {
          setUser(null);
          setLoading(false);
          return;
        }

        // Fetch Native Profile to see if they've completed onboarding
        const { data: profile } = await supabase
          .from("profiles")
          .select("username")
          .eq("auth_id", session.user.id)
          .maybeSingle();

        if (!profile) {
          // Native profile missing! Enforce Onboarding to claim handle.
          const githubUsername =
            session.user.user_metadata.user_name ||
            session.user.user_metadata.preferred_username ||
            "";
          setUser({
            id: session.user.id,
            username: githubUsername,
            avatar_url: session.user.user_metadata.avatar_url || "",
          });

          if (
            window.location.pathname !== "/onboarding" &&
            window.location.pathname !== "/login"
          ) {
            router.push("/onboarding");
          }
        } else {
          // Profile exists! Complete login.
          setUser({
            id: session.user.id,
            username: profile.username,
            avatar_url:
              session.user.user_metadata.avatar_url ||
              `https://github.com/${profile.username}.png`,
          });
        }
        setLoading(false);
      };

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        handleSession(session);
      });

      unsubscribe = () => subscription.unsubscribe();
    }

    void subscribe().catch(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [router]);

  const login = async () => {
    const { supabase } = await import("@/lib/supabase");
    if (!supabase) {
      toast.error("Authentication unavailable", {
        description:
          "Supabase is not configured. Please set up your environment variables.",
      });
      return;
    }

    // Trigger real OAuth Redirect with GitHub
    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });
  };

  const logout = async () => {
    const { supabase } = await import("@/lib/supabase");
    if (supabase) {
      await supabase.auth.signOut();
      toast.info("Logged out of GitHub securely");
    } else {
      setUser(null);
      toast.info("Logged out successfully");
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
