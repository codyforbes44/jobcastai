import { useAdminStats, useOrgStats } from "@/hooks/useAdminData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Phone, Mail, Users, RefreshCw, TrendingUp, TrendingDown, AlertCircle, Building2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { format } from "date-fns";

const Dashboard = () => {
  const { data, isLoading, isError, refetch, dataUpdatedAt } = useAdminStats();
  const { data: orgData, isLoading: orgLoading, isError: orgError, refetch: orgRefetch } = useOrgStats();

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <AlertCircle className="w-10 h-10 text-destructive" />
        <p className="text-muted-foreground">Failed to load dashboard data.</p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          <RefreshCw className="w-4 h-4 mr-1" /> Retry
        </Button>
      </div>
    );
  }

  const stats = data?.stats;
  const chartData = data?.chartData ?? [];

  const statCards = [
    { label: "Total Voice Calls", value: stats?.totalCalls ?? 0, icon: Phone, trend: stats?.callsTrend },
    { label: "Contact Submissions", value: stats?.totalContacts ?? 0, icon: Mail, sub: `${stats?.newContacts ?? 0} new`, trend: stats?.contactsTrend },
    { label: "Registered Users", value: stats?.totalUsers ?? 0, icon: Users },
  ];

  const TrendBadge = ({ value }: { value?: number }) => {
    if (value === undefined) return null;
    const isUp = value >= 0;
    const Icon = isUp ? TrendingUp : TrendingDown;
    return (
      <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${isUp ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}>
        <Icon className="w-3 h-3" />
        {Math.abs(value)}%
      </span>
    );
  };

  // Build org stat cards from the API response
  const orgStatCards = orgData
    ? Object.entries(orgData)
        .filter(([, v]) => typeof v === "number" || typeof v === "string")
        .map(([key, value]) => ({
          label: key
            .replace(/_/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase()),
          value,
        }))
    : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-display font-bold">Overview</h2>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {dataUpdatedAt > 0 && <span>Updated {format(new Date(dataUpdatedAt), "HH:mm")}</span>}
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => { refetch(); orgRefetch(); }} disabled={isLoading}>
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((c) =>
          isLoading ? (
            <Card key={c.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 px-4 pt-4">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-5 w-5 rounded" />
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <Skeleton className="h-8 w-16 mb-1" />
                <Skeleton className="h-3 w-20" />
              </CardContent>
            </Card>
          ) : (
            <Card key={c.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 px-4 pt-4">
                <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">{c.label}</CardTitle>
                <c.icon className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold">{c.value}</span>
                  <TrendBadge value={c.trend} />
                </div>
                {c.sub && <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>}
                {c.trend !== undefined && (
                  <p className="text-[10px] text-muted-foreground">vs. prior 30 days</p>
                )}
              </CardContent>
            </Card>
          )
        )}
      </div>

      {/* Organization Stats */}
      {(orgLoading || orgStatCards.length > 0 || orgError) && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm sm:text-base font-semibold text-muted-foreground">Organization Stats</h3>
          </div>
          {orgError ? (
            <Card>
              <CardContent className="flex items-center gap-2 py-4 px-4 text-sm text-muted-foreground">
                <AlertCircle className="w-4 h-4 text-destructive" />
                Failed to load organization stats.
                <Button variant="ghost" size="sm" className="ml-auto h-7" onClick={() => orgRefetch()}>
                  <RefreshCw className="w-3 h-3 mr-1" /> Retry
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {orgLoading
                ? Array.from({ length: 3 }).map((_, i) => (
                    <Card key={i}>
                      <CardHeader className="flex flex-row items-center justify-between pb-2 px-4 pt-4">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-5 w-5 rounded" />
                      </CardHeader>
                      <CardContent className="px-4 pb-4">
                        <Skeleton className="h-8 w-16" />
                      </CardContent>
                    </Card>
                  ))
                : orgStatCards.map((c) => (
                    <Card key={c.label}>
                      <CardHeader className="flex flex-row items-center justify-between pb-2 px-4 pt-4">
                        <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">{c.label}</CardTitle>
                        <Building2 className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                      </CardHeader>
                      <CardContent className="px-4 pb-4">
                        <span className="text-2xl sm:text-3xl font-bold">{String(c.value)}</span>
                      </CardContent>
                    </Card>
                  ))}
            </div>
          )}
        </div>
      )}

      {/* Charts */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader className="px-4 pt-4 pb-2">
            <CardTitle className="text-sm sm:text-base font-medium">Voice Calls — 30 Days</CardTitle>
          </CardHeader>
          <CardContent className="px-2 sm:px-4 pb-4">
            <div className="h-48 sm:h-64">
              {isLoading ? (
                <Skeleton className="w-full h-full rounded" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                    <defs>
                      <linearGradient id="callGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} className="text-muted-foreground" interval="preserveStartEnd" />
                    <YAxis allowDecimals={false} tick={{ fontSize: 10 }} className="text-muted-foreground" />
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "0.5rem", fontSize: 12 }} />
                    <Area type="monotone" dataKey="calls" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#callGradient)" name="Calls" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="px-4 pt-4 pb-2">
            <CardTitle className="text-sm sm:text-base font-medium">Submissions — 30 Days</CardTitle>
          </CardHeader>
          <CardContent className="px-2 sm:px-4 pb-4">
            <div className="h-48 sm:h-64">
              {isLoading ? (
                <Skeleton className="w-full h-full rounded" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} className="text-muted-foreground" interval="preserveStartEnd" />
                    <YAxis allowDecimals={false} tick={{ fontSize: 10 }} className="text-muted-foreground" />
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "0.5rem", fontSize: 12 }} />
                    <Bar dataKey="contacts" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Submissions" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
