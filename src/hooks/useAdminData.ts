import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { subDays, startOfDay, format } from "date-fns";

const PAGE_SIZE = 20;

// ─── Stats ───────────────────────────────────────────────────────────
interface AdminStats {
  totalCalls: number;
  totalContacts: number;
  newContacts: number;
  totalUsers: number;
  callsTrend: number; // % change vs prior 30 days
  contactsTrend: number;
}

interface DailyData {
  date: string;
  calls: number;
  contacts: number;
}

async function fetchAdminStats(): Promise<{ stats: AdminStats; chartData: DailyData[] }> {
  const now = new Date();
  const thirtyDaysAgo = subDays(now, 30).toISOString();
  const sixtyDaysAgo = subDays(now, 60).toISOString();

  const [
    calls,
    contacts,
    newContacts,
    users,
    callRows,
    contactRows,
    prevCallRows,
    prevContactRows,
  ] = await Promise.all([
    supabase.from("voice_calls").select("id", { count: "exact", head: true }),
    supabase.from("contact_submissions").select("id", { count: "exact", head: true }),
    supabase.from("contact_submissions").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("voice_calls").select("started_at").gte("started_at", thirtyDaysAgo),
    supabase.from("contact_submissions").select("created_at").gte("created_at", thirtyDaysAgo),
    supabase.from("voice_calls").select("id", { count: "exact", head: true }).gte("started_at", sixtyDaysAgo).lt("started_at", thirtyDaysAgo),
    supabase.from("contact_submissions").select("id", { count: "exact", head: true }).gte("created_at", sixtyDaysAgo).lt("created_at", thirtyDaysAgo),
  ]);

  const currentCalls = callRows.data?.length ?? 0;
  const prevCalls = prevCallRows.count ?? 0;
  const currentContacts = contactRows.data?.length ?? 0;
  const prevContacts = prevContactRows.count ?? 0;

  const trend = (cur: number, prev: number) =>
    prev === 0 ? (cur > 0 ? 100 : 0) : Math.round(((cur - prev) / prev) * 100);

  // Build chart data
  const days: Record<string, DailyData> = {};
  for (let i = 29; i >= 0; i--) {
    const d = subDays(now, i);
    const key = format(d, "yyyy-MM-dd");
    days[key] = { date: format(d, "MMM d"), calls: 0, contacts: 0 };
  }
  (callRows.data ?? []).forEach((r: any) => {
    const key = format(startOfDay(new Date(r.started_at)), "yyyy-MM-dd");
    if (days[key]) days[key].calls++;
  });
  (contactRows.data ?? []).forEach((r: any) => {
    const key = format(startOfDay(new Date(r.created_at)), "yyyy-MM-dd");
    if (days[key]) days[key].contacts++;
  });

  return {
    stats: {
      totalCalls: calls.count ?? 0,
      totalContacts: contacts.count ?? 0,
      newContacts: newContacts.count ?? 0,
      totalUsers: users.count ?? 0,
      callsTrend: trend(currentCalls, prevCalls),
      contactsTrend: trend(currentContacts, prevContacts),
    },
    chartData: Object.values(days),
  };
}

export function useAdminStats() {
  return useQuery({
    queryKey: ["admin", "stats"],
    queryFn: fetchAdminStats,
    staleTime: 60_000,
    retry: 2,
  });
}

// ─── Voice Calls ─────────────────────────────────────────────────────
interface VoiceCallsParams {
  page: number;
  search?: string;
  statusFilter?: string;
}

async function fetchVoiceCalls({ page, search, statusFilter }: VoiceCallsParams) {
  let countQuery = supabase.from("voice_calls").select("id", { count: "exact", head: true });
  let query = supabase
    .from("voice_calls")
    .select("id, caller_name, status, duration_seconds, started_at, ended_at")
    .order("started_at", { ascending: false });

  if (search) {
    query = query.ilike("caller_name", `%${search}%`);
    countQuery = countQuery.ilike("caller_name", `%${search}%`);
  }
  if (statusFilter && statusFilter !== "all") {
    query = query.eq("status", statusFilter);
    countQuery = countQuery.eq("status", statusFilter);
  }

  const from = page * PAGE_SIZE;
  query = query.range(from, from + PAGE_SIZE - 1);

  const [{ data }, { count }] = await Promise.all([query, countQuery]);
  return { data: data ?? [], totalCount: count ?? 0, pageSize: PAGE_SIZE };
}

export function useVoiceCalls(params: VoiceCallsParams) {
  return useQuery({
    queryKey: ["admin", "voiceCalls", params],
    queryFn: () => fetchVoiceCalls(params),
    staleTime: 30_000,
    retry: 2,
  });
}

// ─── Voice Transcripts ──────────────────────────────────────────────
export function useVoiceTranscripts(callId: string | null) {
  return useQuery({
    queryKey: ["admin", "transcripts", callId],
    queryFn: async () => {
      if (!callId) return [];
      const { data } = await supabase
        .from("voice_transcripts")
        .select("id, role, content, timestamp")
        .eq("call_id", callId)
        .order("timestamp", { ascending: true });
      return data ?? [];
    },
    enabled: !!callId,
    staleTime: 60_000,
  });
}

// ─── Contacts ────────────────────────────────────────────────────────
interface ContactsParams {
  page: number;
  search?: string;
  statusFilter?: string;
}

async function fetchContacts({ page, search, statusFilter }: ContactsParams) {
  let countQuery = supabase.from("contact_submissions").select("id", { count: "exact", head: true });
  let query = supabase
    .from("contact_submissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (search) {
    query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
    countQuery = countQuery.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
  }
  if (statusFilter && statusFilter !== "all") {
    query = query.eq("status", statusFilter);
    countQuery = countQuery.eq("status", statusFilter);
  }

  const from = page * PAGE_SIZE;
  query = query.range(from, from + PAGE_SIZE - 1);

  const [{ data }, { count }] = await Promise.all([query, countQuery]);
  return { data: data ?? [], totalCount: count ?? 0, pageSize: PAGE_SIZE };
}

export function useContacts(params: ContactsParams) {
  return useQuery({
    queryKey: ["admin", "contacts", params],
    queryFn: () => fetchContacts(params),
    staleTime: 30_000,
    retry: 2,
  });
}

// ─── Admin Users ─────────────────────────────────────────────────────
interface UsersParams {
  search?: string;
}

async function fetchAdminUsers({ search }: UsersParams) {
  let query = supabase
    .from("profiles")
    .select("id, full_name, company, created_at")
    .order("created_at", { ascending: false });

  if (search) {
    query = query.or(`full_name.ilike.%${search}%,company.ilike.%${search}%`);
  }

  const { data: profiles } = await query;
  const { data: roles } = await supabase.from("user_roles").select("user_id, role");

  const adminIds = new Set(
    (roles ?? []).filter((r: any) => r.role === "admin").map((r: any) => r.user_id)
  );

  return (profiles ?? []).map((p: any) => ({
    ...p,
    isAdmin: adminIds.has(p.id),
  }));
}

export function useAdminUsers(params: UsersParams) {
  return useQuery({
    queryKey: ["admin", "users", params],
    queryFn: () => fetchAdminUsers(params),
    staleTime: 30_000,
    retry: 2,
  });
}

// ─── Organization Stats (external API via proxy) ─────────────────────
async function fetchOrgStats() {
  const { data, error } = await supabase.functions.invoke("organization-stats-proxy");
  if (error) throw error;
  return data as Record<string, unknown>;
}

export function useOrgStats() {
  return useQuery({
    queryKey: ["admin", "orgStats"],
    queryFn: fetchOrgStats,
    staleTime: 60_000,
    retry: 2,
  });
}
