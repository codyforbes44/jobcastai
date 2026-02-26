import { motion } from "framer-motion";
import { Mic, Radio } from "lucide-react";

const VoiceDemo = () => {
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
          <p className="text-primary font-medium mb-3 uppercase tracking-widest text-sm">Live Demo</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Talk to Our <span className="gradient-text">AI Recruiter</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Experience a real AI voice screening interview. Click the microphone to start a conversation.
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
            <div className="absolute w-32 h-32 rounded-full bg-primary/10 animate-pulse-ring" />
            <div className="absolute w-24 h-24 rounded-full bg-primary/15 animate-pulse-ring [animation-delay:0.4s]" />
            <button
              className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground hover:shadow-lg hover:shadow-primary/30 transition-all cursor-pointer"
              onClick={() => {}}
            >
              <Mic className="w-8 h-8" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm mb-6">
            <Radio className="w-4 h-4" />
            <span>Click to start • Requires microphone access</span>
          </div>

          {/* Placeholder transcript area */}
          <div className="bg-background/50 rounded-xl p-6 min-h-[120px] border border-border/30 flex items-center justify-center">
            <p className="text-muted-foreground/60 text-sm italic">
              Conversation transcript will appear here…
            </p>
          </div>

          <p className="text-xs text-muted-foreground/50 mt-4">
            Voice demo powered by ElevenLabs Conversational AI — coming soon
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VoiceDemo;
