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
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="flex flex-col items-center gap-8 max-w-4xl mx-auto">
          <motion.img
            src={logo}
            alt="JobCastAI"
            className="h-14 md:h-20 animate-float"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "backOut" }}
          />

          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <VoiceWave />
            <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Mic className="w-5 h-5 text-primary" />
            </div>
            <VoiceWave />
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            AI Voice Agents That{" "}
            <span className="gradient-text">Screen Candidates</span>{" "}
            While You Sleep
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Automate your recruiting pipeline with human-like voice AI that screens,
            scores, and ranks candidates 24/7 — powered by cutting-edge conversational AI.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4 mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
