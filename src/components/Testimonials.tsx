import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "JobCastAI cut our screening time by 80%. We went from spending 3 hours a day on phone screens to reviewing ranked results over coffee.",
    name: "Sarah Mitchell",
    title: "VP of Talent Acquisition",
    company: "Apex Staffing Group",
  },
  {
    quote:
      "The voice AI is indistinguishable from a real recruiter. Candidates consistently rate the experience 4.8 out of 5 stars.",
    name: "David Chen",
    title: "Head of HR",
    company: "NovaTech Solutions",
  },
  {
    quote:
      "We scaled from screening 50 candidates a week to over 500 — without adding a single recruiter to the team.",
    name: "Maria Rodriguez",
    title: "COO",
    company: "TalentBridge Partners",
  },
  {
    quote:
      "The fraud detection alone saved us from three bad hires in the first month. The ROI was immediate and measurable.",
    name: "James Park",
    title: "Director of Recruiting",
    company: "Velocity Workforce",
  },
  {
    quote:
      "Multilingual screening opened up an entirely new talent pool for us. We're now hiring across 12 countries seamlessly.",
    name: "Anya Sharma",
    title: "Global HR Lead",
    company: "Orbis International",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
    }),
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-3 uppercase tracking-widest text-sm">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Trusted by <span className="gradient-text">Hiring Leaders</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card p-8 md:p-12 relative min-h-[280px] flex flex-col justify-between">
            {/* Quote icon */}
            <div className="absolute top-6 left-8 md:top-8 md:left-10">
              <Quote className="w-10 h-10 text-primary/15" />
            </div>

            {/* Testimonial content with AnimatePresence-like swap */}
            <motion.div
              key={current}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
              className="pt-8 md:pt-6"
            >
              <blockquote className="text-lg md:text-xl text-foreground/90 leading-relaxed font-body italic mb-8">
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                {/* Avatar placeholder */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 border border-primary/20 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t.title}, <span className="text-primary/80">{t.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/30">
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > current ? 1 : -1);
                      setCurrent(i);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-8 bg-primary"
                        : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Company logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
          className="mt-16 text-center"
        >
          <p className="text-xs text-muted-foreground/50 uppercase tracking-widest mb-8">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 max-w-3xl mx-auto">
            {testimonials.map((t) => (
              <span
                key={t.company}
                className="text-sm md:text-base font-display font-semibold text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors"
              >
                {t.company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
