import { useState } from "react";
import { useVoiceCalls, useVoiceTranscripts } from "@/hooks/useAdminData";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, ChevronLeft, ChevronRight, Phone, RefreshCw, Search } from "lucide-react";
import { format } from "date-fns";

const statusColor: Record<string, string> = {
  completed: "default",
  in_progress: "secondary",
  failed: "destructive",
};

const VoiceCalls = () => {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedCall, setSelectedCall] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useVoiceCalls({
    page,
    search: debouncedSearch,
    statusFilter,
  });
  const { data: transcripts = [], isLoading: loadingTranscripts } = useVoiceTranscripts(selectedCall);

  const calls = data?.data ?? [];
  const totalCount = data?.totalCount ?? 0;
  const pageSize = data?.pageSize ?? 20;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <AlertCircle className="w-10 h-10 text-destructive" />
        <p className="text-muted-foreground">Failed to load voice calls.</p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          <RefreshCw className="w-4 h-4 mr-1" /> Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-display font-bold">Voice Calls</h2>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => refetch()} disabled={isLoading}>
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by caller name…" className="pl-8" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} />
        </div>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(0); }}>
          <SelectTrigger className="w-full sm:w-36">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded" />
          ))}
        </div>
      ) : calls.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Phone className="w-12 h-12 mx-auto mb-3 opacity-40" />
          <p>{debouncedSearch || statusFilter !== "all" ? "No calls match your filters." : "No voice calls recorded yet."}</p>
        </div>
      ) : (
        <>
          {/* Mobile card view */}
          <div className="sm:hidden space-y-3">
            {calls.map((call: any) => (
              <div key={call.id} className="glass-card p-4 space-y-2 cursor-pointer" onClick={() => setSelectedCall(call.id)}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{call.caller_name || "Anonymous"}</span>
                  <Badge variant={(statusColor[call.status] as any) ?? "secondary"}>{call.status}</Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{format(new Date(call.started_at), "MMM d, yyyy HH:mm")}</span>
                  <span>{call.duration_seconds ? `${call.duration_seconds}s` : "—"}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block rounded-lg border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Caller</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {calls.map((call: any) => (
                  <TableRow key={call.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedCall(call.id)}>
                    <TableCell className="whitespace-nowrap">{format(new Date(call.started_at), "MMM d, yyyy HH:mm")}</TableCell>
                    <TableCell>{call.caller_name || "Anonymous"}</TableCell>
                    <TableCell>{call.duration_seconds ? `${call.duration_seconds}s` : "—"}</TableCell>
                    <TableCell>
                      <Badge variant={(statusColor[call.status] as any) ?? "secondary"}>{call.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{totalCount} total call{totalCount !== 1 ? "s" : ""}</span>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-7 w-7" disabled={page === 0} onClick={() => setPage(page - 1)}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="px-2">{page + 1} / {totalPages}</span>
              <Button variant="ghost" size="icon" className="h-7 w-7" disabled={page + 1 >= totalPages} onClick={() => setPage(page + 1)}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </>
      )}

      <Dialog open={!!selectedCall} onOpenChange={() => setSelectedCall(null)}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Call Transcript</DialogTitle>
          </DialogHeader>
          {loadingTranscripts ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-6 w-full" />
              ))}
            </div>
          ) : transcripts.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No transcript entries for this call.</p>
          ) : (
            <div className="space-y-3">
              {transcripts.map((t: any) => (
                <div key={t.id} className={`flex gap-2 p-2 rounded-lg ${t.role === "user" ? "bg-muted/30" : "bg-primary/5"}`}>
                  <span className={`text-xs font-bold uppercase tracking-wider mt-0.5 shrink-0 ${t.role === "user" ? "text-accent" : "text-primary"}`}>
                    {t.role === "user" ? "You" : "AI"}
                  </span>
                  <p className="text-sm text-foreground/90">{t.content}</p>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default VoiceCalls;
