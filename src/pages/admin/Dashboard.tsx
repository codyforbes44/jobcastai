import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, Users, Loader2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { format, subDays, startOfDay } from "date-fns";

interface Stats {
  totalCalls: number;
  totalContacts: number;
  newContacts: number;
  totalUsers: number;
}

interface DailyData {
  date: string;
  calls: number;
  contacts: number;
}

const Dashboard = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [chartData, setChartData] = useState<DailyData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      const thirtyDaysAgo = subDays(new Date(), 30).toISOString();

      const [calls, contacts, newContacts, users, callRows, contactRows] = await Promise.all([
        supabase.from("voice_calls").select("id", { count: "exact", head: true }),
        supabase.from("contact_submissions").select("id", { count: "exact", head: true }),
        supabase.from("contact_submissions").select("id", { count: "exact", head: true }).eq("status", "new"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("voice_calls").select("started_at").gte("started_at", thirtyDaysAgo),
        supabase.from("contact_submissions").select("created_at").gte("created_at", thirtyDaysAgo),
      ]);

      setStats({
        totalCalls: calls.count ?? 0,
        totalContacts: contacts.count ?? 0,
        newContacts: newContacts.count ?? 0,
        totalUsers: users.count ?? 0,
      });

      // Build daily aggregation for last 30 days
      const days: Record<string, DailyData> = {};
      for (let i = 29; i >= 0; i--) {
        const key = format(subDays(new Date(), i), "yyyy-MM-dd");
        days[key] = { date: format(subDays(new Date(), i), "MMM d"), calls: 0, contacts: 0 };
      }

      (callRows.data ?? []).forEach((r: any) => {
        const key = format(startOfDay(new Date(r.started_at)), "yyyy-MM-dd");
        if (days[key]) days[key].calls++;
      });

      (contactRows.data ?? []).forEach((r: any) => {
        const key = format(startOfDay(new Date(r.created_at)), "yyyy-MM-dd");
        if (days[key]) days[key].contacts++;
      });

      setChartData(Object.values(days));
      setLoading(false);
    };
    fetchAll();
  }, []);

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  const statCards = [
    { label: "Total Voice Calls", value: stats?.totalCalls ?? 0, icon: Phone },
    { label: "Contact Submissions", value: stats?.totalContacts ?? 0, icon: Mail, sub: `${stats?.newContacts ?? 0} new` },
    { label: "Registered Users", value: stats?.totalUsers ?? 0, icon: Users },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-display font-bold">Overview</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((c) => (
          <Card key={c.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{c.label}</CardTitle>
              <c.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{c.value}</div>
              {c.sub && <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Voice Calls Area Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">Voice Calls — Last 30 Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="callGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="text-muted-foreground" interval="preserveStartEnd" />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                      fontSize: 13,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="calls"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fill="url(#callGradient)"
                    name="Calls"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Contact Submissions Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">Contact Submissions — Last 30 Days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="text-muted-foreground" interval="preserveStartEnd" />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                      fontSize: 13,
                    }}
                  />
                  <Bar
                    dataKey="contacts"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                    name="Submissions"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
