import { motion } from "framer-motion";

const GridOverlay = () => (
  <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
    <div
      className="w-full h-full"
      style={{
        backgroundImage:
          "linear-gradient(hsl(var(--foreground) / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground) / 0.3) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    />
  </div>
);

const RadialSpotlight = () => (
  <div
    className="absolute inset-0"
    aria-hidden="true"
    style={{
      background:
        "radial-gradient(ellipse 80% 60% at 50% 40%, hsl(var(--primary) / 0.08) 0%, transparent 70%)",
    }}
  />
);

const FloatingOrb = ({
  className,
  delay = 0,
  duration = 20,
}: {
  className: string;
  delay?: number;
  duration?: number;
}) => (
  <motion.div
    className={`absolute rounded-full ${className}`}
    animate={{
      x: [0, 30, -20, 10, 0],
      y: [0, -25, 15, -10, 0],
      scale: [1, 1.1, 0.95, 1.05, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
    aria-hidden="true"
  />
);

const Particle = ({
  left,
  top,
  delay,
  size = 2,
}: {
  left: string;
  top: string;
  delay: number;
  size?: number;
}) => (
  <motion.div
    className="absolute rounded-full bg-primary/30"
    style={{ left, top, width: size, height: size }}
    animate={{
      opacity: [0, 0.8, 0],
      y: [0, -40, -80],
      scale: [0.5, 1, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay,
      ease: "easeOut",
    }}
    aria-hidden="true"
  />
);

const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% 100%, hsl(var(--primary) / 0.04) 0%, transparent 60%)",
        }}
      />

      {/* Grid */}
      <GridOverlay />

      {/* Radial spotlight behind heading */}
      <RadialSpotlight />

      {/* Animated gradient orbs */}
      <FloatingOrb
        className="top-[10%] left-[15%] w-64 h-64 md:w-[500px] md:h-[500px] bg-primary/[0.04] blur-[80px] md:blur-[120px]"
        delay={0}
        duration={25}
      />
      <FloatingOrb
        className="bottom-[15%] right-[10%] w-56 h-56 md:w-[400px] md:h-[400px] bg-accent/[0.05] blur-[60px] md:blur-[100px]"
        delay={3}
        duration={22}
      />
      <FloatingOrb
        className="top-[50%] left-[60%] w-40 h-40 md:w-72 md:h-72 bg-secondary/[0.03] blur-[60px] md:blur-[80px]"
        delay={6}
        duration={18}
      />

      {/* Mesh gradient streak */}
      <motion.div
        className="absolute top-[20%] -left-[10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        animate={{ opacity: [0.3, 0.6, 0.3], x: ["-5%", "5%", "-5%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[30%] -left-[10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-primary/10 to-transparent rotate-[2deg]"
        animate={{ opacity: [0.2, 0.4, 0.2], x: ["5%", "-5%", "5%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      <Particle left="20%" top="60%" delay={0} size={3} />
      <Particle left="35%" top="75%" delay={1.2} size={2} />
      <Particle left="55%" top="65%" delay={2.5} size={2} />
      <Particle left="70%" top="70%" delay={0.8} size={3} />
      <Particle left="80%" top="55%" delay={3.2} size={2} />
      <Particle left="45%" top="80%" delay={1.8} size={2} />
      <Particle left="15%" top="45%" delay={2.2} size={2} />
      <Particle left="85%" top="40%" delay={0.5} size={2} />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, hsl(var(--background)) 100%)",
        }}
      />
    </div>
  );
};

export default HeroBackground;
