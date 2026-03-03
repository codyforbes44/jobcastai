import { motion, useReducedMotion } from "framer-motion";
import { Mic, Radio, PhoneOff, Loader2 } from "lucide-react";
import { useConversation } from "@elevenlabs/react";
import { useState, useCallback, useRef, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

type TranscriptEntry = { role: "user" | "agent"; text: string };

const VoiceDemo = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const { toast } = useToast();
  const callIdRef = useRef<string | null>(null);
  const startTimeRef = useRef<Date | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Auto-scroll transcript
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }, [transcript, reduced]);

  const conversation = useConversation({
    onConnect: () => console.log("Connected to voice agent"),
    onDisconnect: async () => {
      if (callIdRef.current && startTimeRef.current) {
        const duration = Math.round((Date.now() - startTimeRef.current.getTime()) / 1000);
        await supabase
          .from("voice_calls")
          .update({ status: "completed", ended_at: new Date().toISOString(), duration_seconds: duration })
          .eq("id", callIdRef.current);
      }
      callIdRef.current = null;
      startTimeRef.current = null;
    },
    onMessage: (message: any) => {
      let role: "user" | "agent" | null = null;
      let text: string | null = null;

      if (message.type === "user_transcript" && message.user_transcription_event?.user_transcript) {
        role = "user";
        text = message.user_transcription_event.user_transcript;
      } else if (message.type === "agent_response" && message.agent_response_event?.agent_response) {
        role = "agent";
        text = message.agent_response_event.agent_response;
      } else if (message.type === "agent_response_correction" && message.agent_response_correction_event?.corrected_agent_response) {
        role = "agent";
        text = message.agent_response_correction_event.corrected_agent_response;
        setTranscript((prev) => {
          const updated = [...prev];
          let lastAgentIdx = -1;
          for (let i = updated.length - 1; i >= 0; i--) {
            if (updated[i].role === "agent") { lastAgentIdx = i; break; }
          }
          if (lastAgentIdx >= 0) updated[lastAgentIdx] = { role: "agent", text };
          return updated;
        });
        if (callIdRef.current && text) {
          supabase.from("voice_transcripts").insert({ call_id: callIdRef.current, role: "agent", content: text });
        }
        return;
      }

      if (role && text) {
        setTranscript((prev) => [...prev, { role, text: text! }]);
        if (callIdRef.current) {
          supabase.from("voice_transcripts").insert({ call_id: callIdRef.current, role, content: text });
        }
      }
    },
    onError: (error) => {
      console.error("Conversation error:", error);
      if (callIdRef.current) {
        supabase.from("voice_calls").update({ status: "failed", ended_at: new Date().toISOString() }).eq("id", callIdRef.current);
      }
      toast({ variant: "destructive", title: "Connection Error", description: "Failed to connect to the voice agent. Please try again." });
    },
  });

  const startConversation = useCallback(async () => {
    setIsConnecting(true);
    setTranscript([]);
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      const { data, error } = await supabase.functions.invoke("elevenlabs-conversation-token");
      if (error || !data?.token) throw new Error(error?.message || "No token received");

      const { data: callData } = await supabase
        .from("voice_calls")
        .insert({ status: "in_progress" })
        .select("id")
        .single();
      if (callData) {
        callIdRef.current = callData.id;
        startTimeRef.current = new Date();
      }

      await conversation.startSession({ conversationToken: data.token, connectionType: "webrtc" });
    } catch (err) {
      console.error("Failed to start conversation:", err);
      toast({ variant: "destructive", title: "Microphone Required", description: "Please enable microphone access and try again." });
    } finally {
      setIsConnecting(false);
    }
  }, [conversation, toast]);

  const stopConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  const isConnected = conversation.status === "connected";

  return (
    <Section id="demo" background="orbs" ariaLabel="Live voice demo">
      <SectionHeader
        eyebrow="Live Demo"
        title="Talk to Our"
        highlightedText="AI Recruiter"
        description="Experience a real AI voice screening interview. Click the microphone to start a conversation."
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto glass-card p-6 md:p-12 text-center"
      >
        {/* Mic button */}
        <div className="relative inline-flex items-center justify-center mb-6 md:mb-8">
          {isConnected && !reduced && (
            <>
              <div className="absolute w-24 h-24 md:w-32 md:h-32 rounded-full bg-primary/10 animate-pulse-ring" />
              <div className="absolute w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary/15 animate-pulse-ring [animation-delay:0.4s]" />
            </>
          )}
          {!isConnected ? (
            <button
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground hover:shadow-lg hover:shadow-primary/30 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={startConversation}
              disabled={isConnecting}
              aria-label="Start voice demo"
            >
              {isConnecting ? <Loader2 className="w-6 h-6 md:w-8 md:h-8 animate-spin" /> : <Mic className="w-6 h-6 md:w-8 md:h-8" />}
            </button>
          ) : (
            <button
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-destructive to-destructive/80 flex items-center justify-center text-destructive-foreground hover:shadow-lg hover:shadow-destructive/30 transition-all cursor-pointer"
              onClick={stopConversation}
              aria-label="End voice demo"
            >
              <PhoneOff className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 text-sm mb-4 md:mb-6">
          {isConnected ? (
            <span className="text-primary flex items-center gap-2">
              <Radio className="w-4 h-4 animate-pulse" />
              {conversation.isSpeaking ? "Agent is speaking…" : "Listening…"}
            </span>
          ) : (
            <span className="text-muted-foreground flex items-center gap-2">
              <Radio className="w-4 h-4" />
              {isConnecting ? "Connecting…" : "Click to start • Requires microphone access"}
            </span>
          )}
        </div>

        {/* Transcript area */}
        <div className="bg-background/50 rounded-xl p-4 md:p-6 min-h-[120px] max-h-[350px] md:max-h-[300px] overflow-y-auto border border-border/30 text-left scroll-smooth">
          {transcript.length === 0 ? (
            <p className="text-muted-foreground/60 text-sm italic text-center">
              {isConnected ? "Start speaking — your conversation will appear here…" : "Conversation transcript will appear here…"}
            </p>
          ) : (
            <div className="space-y-3">
              {transcript.map((entry, i) => (
                <div
                  key={i}
                  className={`flex gap-3 p-2 rounded-lg ${
                    entry.role === "user" ? "bg-muted/30" : "bg-primary/5"
                  }`}
                >
                  <span className={`text-xs font-bold uppercase tracking-wider mt-0.5 shrink-0 ${entry.role === "user" ? "text-accent" : "text-primary"}`}>
                    {entry.role === "user" ? "You" : "AI"}
                  </span>
                  <p className="text-sm text-foreground/90">{entry.text}</p>
                </div>
              ))}
              <div ref={transcriptEndRef} />
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground/50 mt-4">
          Voice demo powered by Conversational AI
        </p>
      </motion.div>
    </Section>
  );
};

export default VoiceDemo;
