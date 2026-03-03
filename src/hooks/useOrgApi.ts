import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

type OrgPath = "stats" | "jobs" | "clients" | "applications";

async function fetchOrgData<T = Record<string, unknown>>(path: OrgPath): Promise<T> {
  const session = await supabase.auth.getSession();
  const token = session.data.session?.access_token;
  if (!token) throw new Error("Not authenticated");

  const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
  const url = `https://${projectId}.supabase.co/functions/v1/organization-stats-proxy?path=${path}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    },
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(err.error || `Failed to fetch ${path}`);
  }

  return response.json();
}

export function useOrgStats() {
  return useQuery({
    queryKey: ["admin", "orgStats"],
    queryFn: () => fetchOrgData("stats"),
    staleTime: 60_000,
    retry: 2,
  });
}

export function useOrgJobs() {
  return useQuery({
    queryKey: ["admin", "orgJobs"],
    queryFn: () => fetchOrgData<Record<string, unknown>[]>("jobs"),
    staleTime: 30_000,
    retry: 2,
  });
}

export function useOrgClients() {
  return useQuery({
    queryKey: ["admin", "orgClients"],
    queryFn: () => fetchOrgData<Record<string, unknown>[]>("clients"),
    staleTime: 30_000,
    retry: 2,
  });
}

export function useOrgApplications() {
  return useQuery({
    queryKey: ["admin", "orgApplications"],
    queryFn: () => fetchOrgData<Record<string, unknown>[]>("applications"),
    staleTime: 30_000,
    retry: 2,
  });
}
