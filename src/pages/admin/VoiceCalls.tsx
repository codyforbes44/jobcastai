import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, Phone } from "lucide-react";
import { format } from "date-fns";

interface VoiceCall {
  id: string;
  caller_name: string | null;
  status: string;
  duration_seconds: number | null;
  started_at: string;
  ended_at: string | null;
}

interface Transcript {
  id: string;
  role: string;
  content: string;
  timestamp: string;
}

const statusColor: Record<string, string> = {
  completed: "default",
  in_progress: "secondary",
  failed: "destructive",
};

const VoiceCalls = () => {
  const [calls, setCalls] = useState<VoiceCall[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCall, setSelectedCall] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<Transcript[]>([]);
  const [loadingTranscripts, setLoadingTranscripts] = useState(false);

  useEffect(() => {
    supabase
      .from("voice_calls")
      .select("id, caller_name, status, duration_seconds, started_at, ended_at")
      .order("started_at", { ascending: false })
      .then(({ data }) => {
        setCalls((data as VoiceCall[]) ?? []);
        setLoading(false);
      });
  }, []);

  const openTranscript = async (callId: string) => {
    setSelectedCall(callId);
    setLoadingTranscripts(true);
    const { data } = await supabase
      .from("voice_transcripts")
      .select("id, role, content, timestamp")
      .eq("call_id", callId)
      .order("timestamp", { ascending: true });
    setTranscripts((data as Transcript[]) ?? []);
    setLoadingTranscripts(false);
  };

  if (loading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-display font-bold">Voice Calls</h2>

      {calls.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Phone className="w-12 h-12 mx-auto mb-3 opacity-40" />
          <p>No voice calls recorded yet.</p>
        </div>
      ) : (
        <div className="rounded-lg border">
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
              {calls.map((call) => (
                <TableRow
                  key={call.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => openTranscript(call.id)}
                >
                  <TableCell>{format(new Date(call.started_at), "MMM d, yyyy HH:mm")}</TableCell>
                  <TableCell>{call.caller_name || "Anonymous"}</TableCell>
                  <TableCell>{call.duration_seconds ? `${call.duration_seconds}s` : "—"}</TableCell>
                  <TableCell>
                    <Badge variant={statusColor[call.status] as any ?? "secondary"}>
                      {call.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={!!selectedCall} onOpenChange={() => setSelectedCall(null)}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Call Transcript</DialogTitle>
          </DialogHeader>
          {loadingTranscripts ? (
            <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
          ) : transcripts.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No transcript entries for this call.</p>
          ) : (
            <div className="space-y-3">
              {transcripts.map((t) => (
                <div key={t.id} className="flex gap-2">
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
