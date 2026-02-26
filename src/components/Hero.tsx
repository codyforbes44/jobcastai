import { motion } from "framer-motion";
import { ArrowRight, Mic } from "lucide-react";
import logo from "@/assets/JobCastAI_Logo.png";

const VoiceWave = () => (
  <div className="flex items-center gap-1">
    {[0, 0.15, 0.3, 0.45, 0.6, 0.45, 0.3, 0.15, 0].map((delay, i) => (
      <motion.div
        key={i}
        className="w-1 rounded-full bg-gradient-to-t from-primary to-accent"
        animate={{ height: [12, 36, 12] }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          delay,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-8 max-w-4xl mx-auto"
        >
          <img src={logo} alt="JobCastAI" className="h-14 md:h-20 animate-float" />

          <div className="flex items-center gap-4">
            <VoiceWave />
            <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Mic className="w-5 h-5 text-primary" />
            </div>
            <VoiceWave />
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight tracking-tight">
            AI Voice Agents That{" "}
            <span className="gradient-text">Screen Candidates</span>{" "}
            While You Sleep
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            Automate your recruiting pipeline with human-like voice AI that screens,
            scores, and ranks candidates 24/7 — powered by cutting-edge conversational AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <a
              href="#demo"
              className="group px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold text-lg flex items-center gap-2 hover:shadow-lg hover:shadow-primary/25 transition-all"
            >
              Try Live Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-xl border border-border text-foreground font-semibold text-lg hover:bg-muted/50 transition-colors"
            >
              Book a Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
