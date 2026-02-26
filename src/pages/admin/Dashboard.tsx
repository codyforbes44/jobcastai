import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, Users, Loader2 } from "lucide-react";

interface Stats {
  totalCalls: number;
  totalContacts: number;
  newContacts: number;
  totalUsers: number;
}

const Dashboard = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const [calls, contacts, newContacts, users] = await Promise.all([
        supabase.from("voice_calls").select("id", { count: "exact", head: true }),
        supabase.from("contact_submissions").select("id", { count: "exact", head: true }),
        supabase.from("contact_submissions").select("id", { count: "exact", head: true }).eq("status", "new"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
      ]);
      setStats({
        totalCalls: calls.count ?? 0,
        totalContacts: contacts.count ?? 0,
        newContacts: newContacts.count ?? 0,
        totalUsers: users.count ?? 0,
      });
      setLoading(false);
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  const cards = [
    { label: "Total Voice Calls", value: stats?.totalCalls ?? 0, icon: Phone },
    { label: "Contact Submissions", value: stats?.totalContacts ?? 0, icon: Mail, sub: `${stats?.newContacts ?? 0} new` },
    { label: "Registered Users", value: stats?.totalUsers ?? 0, icon: Users },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-display font-bold">Overview</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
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
    </div>
  );
};

export default Dashboard;
