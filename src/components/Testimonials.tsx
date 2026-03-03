import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

const testimonials = [
  { quote: "JobCastAI cut our screening time by 80%. We went from spending 3 hours a day on phone screens to reviewing ranked results over coffee.", name: "Sarah Mitchell", title: "VP of Talent Acquisition", company: "Apex Staffing Group" },
  { quote: "The voice AI is indistinguishable from a real recruiter. Candidates consistently rate the experience 4.8 out of 5 stars.", name: "David Chen", title: "Head of HR", company: "NovaTech Solutions" },
  { quote: "We scaled from screening 50 candidates a week to over 500 — without adding a single recruiter to the team.", name: "Maria Rodriguez", title: "COO", company: "TalentBridge Partners" },
  { quote: "The fraud detection alone saved us from three bad hires in the first month. The ROI was immediate and measurable.", name: "James Park", title: "Director of Recruiting", company: "Velocity Workforce" },
  { quote: "Multilingual screening opened up an entirely new talent pool for us. We're now hiring across 12 countries seamlessly.", name: "Anya Sharma", title: "Global HR Lead", company: "Orbis International" },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, paused]);

  const t = testimonials[current];

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <Section background="orbs" ariaLabel="Customer testimonials" className="overflow-hidden">
      <SectionHeader
        eyebrow="Testimonials"
        title="Trusted by"
        highlightedText="Hiring Leaders"
      />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        className="max-w-3xl mx-auto"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="glass-card p-6 md:p-12 relative min-h-[240px] md:min-h-[280px] flex flex-col justify-between">
          <div className="absolute top-4 left-6 md:top-8 md:left-10" aria-hidden="true">
            <Quote className="w-8 h-8 md:w-10 md:h-10 text-primary/15" />
          </div>

          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
            className="pt-6 md:pt-6"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -40) next();
              else if (info.offset.x > 40) prev();
            }}
          >
            <blockquote className="text-base md:text-xl text-foreground/90 leading-relaxed font-body italic mb-6 md:mb-8">
              "{t.quote}"
            </blockquote>

            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 border border-primary/20 flex items-center justify-center shrink-0">
                <span className="text-xs md:text-sm font-bold text-primary">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div>
                <p className="font-display font-semibold text-foreground text-sm md:text-base">{t.name}</p>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {t.title}, <span className="text-primary/80">{t.company}</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6 md:mt-8 pt-4 md:pt-6 border-t border-border/30">
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-2 md:h-1.5 rounded-full transition-all duration-300 min-w-[12px] min-h-[12px] md:min-w-0 md:min-h-0 ${
                    i === current ? "w-8 bg-primary" : "w-2 md:w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 min-w-[44px] min-h-[44px] rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 min-w-[44px] min-h-[44px] rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                aria-label="Next testimonial"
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
        className="mt-12 md:mt-16 text-center"
      >
        <p className="text-xs text-muted-foreground/70 uppercase tracking-widest mb-6 md:mb-8">
          Trusted by teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 md:gap-x-14 gap-y-4 md:gap-y-6 max-w-3xl mx-auto">
          {testimonials.map((t) => (
            <span key={t.company} className="text-base md:text-lg font-display font-semibold text-muted-foreground/60 hover:text-muted-foreground/90 transition-colors">
              {t.company}
            </span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
};

export default Testimonials;
