import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mic, ChevronDown } from "lucide-react";
import logo from "@/assets/JobCastAI_Logo.png";
import CTAButton from "@/components/ui/CTAButton";
import HeroBackground from "@/components/HeroBackground";

const VoiceWave = () => {
  const reduced = useReducedMotion();
  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      {[0, 0.15, 0.3, 0.45, 0.6, 0.45, 0.3, 0.15, 0].map((delay, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-gradient-to-t from-primary to-accent"
          animate={reduced ? { height: 20 } : { height: [12, 36, 12] }}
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
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16" aria-label="Hero">
      <HeroBackground />

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="flex flex-col items-center gap-1 max-w-4xl mx-auto">
          <motion.img
            src={logo}
            alt="JobCastAI — AI Voice Recruiting Agents"
            className="h-56 sm:h-80 md:h-[28rem] animate-float -mb-8 md:-mb-14"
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
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Mic className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            </div>
            <VoiceWave />
          </motion.div>

          <motion.h1
            className="text-[clamp(1.75rem,5vw,4.5rem)] font-display font-bold leading-tight tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            AI Voice Agents That{" "}
            <span className="gradient-text">Screen Candidates</span>{" "}
            While You Sleep
          </motion.h1>

          <motion.p
            className="text-base md:text-xl text-muted-foreground max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Automate your recruiting pipeline with human-like voice AI that screens,
            scores, and ranks candidates 24/7 — powered by cutting-edge conversational AI.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <CTAButton href="#demo" variant="primary" className="group">
              Try Live Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </CTAButton>
            <CTAButton href="#contact" variant="outline">
              Book a Call
            </CTAButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — mobile only */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 md:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
