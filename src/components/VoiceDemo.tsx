import { motion } from "framer-motion";
import { Mic, Radio, PhoneOff, Loader2 } from "lucide-react";
import { useConversation } from "@elevenlabs/react";
import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

type TranscriptEntry = { role: "user" | "agent"; text: string };

const VoiceDemo = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const { toast } = useToast();

  const conversation = useConversation({
    onConnect: () => {
      console.log("Connected to ElevenLabs agent");
    },
    onDisconnect: () => {
      console.log("Disconnected from agent");
    },
    onMessage: (message) => {
      // message has { message, role, source }
      if (message.role === "user") {
        setTranscript((prev) => [...prev, { role: "user", text: message.message }]);
      } else if (message.role === "agent") {
        setTranscript((prev) => [...prev, { role: "agent", text: message.message }]);
      }
    },
    onError: (error) => {
      console.error("Conversation error:", error);
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Failed to connect to the voice agent. Please try again.",
      });
    },
  });

  const startConversation = useCallback(async () => {
    setIsConnecting(true);
    setTranscript([]);
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });

      const { data, error } = await supabase.functions.invoke(
        "elevenlabs-conversation-token"
      );

      if (error || !data?.token) {
        throw new Error(error?.message || "No token received");
      }

      await conversation.startSession({
        conversationToken: data.token,
        connectionType: "webrtc",
      });
    } catch (err) {
      console.error("Failed to start conversation:", err);
      toast({
        variant: "destructive",
        title: "Microphone Required",
        description:
          "Please enable microphone access and try again.",
      });
    } finally {
      setIsConnecting(false);
    }
  }, [conversation, toast]);

  const stopConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  const isConnected = conversation.status === "connected";

  return (
    <section id="demo" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary font-medium mb-3 uppercase tracking-widest text-sm">
            Live Demo
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Talk to Our <span className="gradient-text">AI Recruiter</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Experience a real AI voice screening interview. Click the microphone
            to start a conversation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto glass-card p-8 md:p-12 text-center"
        >
          {/* Pulsing mic button */}
          <div className="relative inline-flex items-center justify-center mb-8">
            {isConnected && (
              <>
                <div className="absolute w-32 h-32 rounded-full bg-primary/10 animate-pulse-ring" />
                <div className="absolute w-24 h-24 rounded-full bg-primary/15 animate-pulse-ring [animation-delay:0.4s]" />
              </>
            )}
            {!isConnected ? (
              <button
                className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground hover:shadow-lg hover:shadow-primary/30 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={startConversation}
                disabled={isConnecting}
              >
                {isConnecting ? (
                  <Loader2 className="w-8 h-8 animate-spin" />
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </button>
            ) : (
              <button
                className="relative w-20 h-20 rounded-full bg-gradient-to-br from-destructive to-destructive/80 flex items-center justify-center text-destructive-foreground hover:shadow-lg hover:shadow-destructive/30 transition-all cursor-pointer"
                onClick={stopConversation}
              >
                <PhoneOff className="w-8 h-8" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-center gap-2 text-sm mb-6">
            {isConnected ? (
              <span className="text-primary flex items-center gap-2">
                <Radio className="w-4 h-4 animate-pulse" />
                {conversation.isSpeaking ? "Agent is speaking…" : "Listening…"}
              </span>
            ) : (
              <span className="text-muted-foreground flex items-center gap-2">
                <Radio className="w-4 h-4" />
                {isConnecting
                  ? "Connecting…"
                  : "Click to start • Requires microphone access"}
              </span>
            )}
          </div>

          {/* Transcript area */}
          <div className="bg-background/50 rounded-xl p-6 min-h-[120px] max-h-[300px] overflow-y-auto border border-border/30 text-left">
            {transcript.length === 0 ? (
              <p className="text-muted-foreground/60 text-sm italic text-center">
                {isConnected
                  ? "Start speaking — your conversation will appear here…"
                  : "Conversation transcript will appear here…"}
              </p>
            ) : (
              <div className="space-y-3">
                {transcript.map((entry, i) => (
                  <div key={i} className="flex gap-2">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider mt-0.5 shrink-0 ${
                        entry.role === "user"
                          ? "text-accent"
                          : "text-primary"
                      }`}
                    >
                      {entry.role === "user" ? "You" : "AI"}
                    </span>
                    <p className="text-sm text-foreground/90">{entry.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <p className="text-xs text-muted-foreground/50 mt-4">
            Voice demo powered by ElevenLabs Conversational AI
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VoiceDemo;
