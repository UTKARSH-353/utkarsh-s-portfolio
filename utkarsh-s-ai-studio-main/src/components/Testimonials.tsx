import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Trophy } from "lucide-react";

const achievements = [
  {
    title: "300+ DSA Problems Solved",
    subtitle: "LeetCode",
    text: "Solved 300+ problems covering arrays, trees, dynamic programming, and graphs.",
  },
  {
    title: "Hackathon Runner-Up",
    subtitle: "CodeAstra | IEEE GU",
    text: "Secured Runner-Up position by building an innovative AI-based solution in a competitive hackathon environment.",
  },
  {
    title: "Google Android Developer",
    subtitle: "Cohort 12 | Grade: A",
    text: "Completed Android development program with strong understanding of app development and deployment.",
  },
  {
    title: "Google AI-ML Program",
    subtitle: "Cohort 13",
    text: "Learned core AI/ML concepts including model building, training, and evaluation techniques.",
  },
  {
    title: "Ethical Hacking",
    subtitle: "Cohort 14",
    text: "Gained knowledge of cybersecurity fundamentals, vulnerabilities, and ethical hacking practices.",
  },
  {
    title: "AI in Cyber Security",
    subtitle: "Cohort 15",
    text: "Explored integration of AI techniques in cybersecurity for threat detection and prevention.",
  },
  {
    title: "Design Thinking",
    subtitle: "NPTEL",
    text: "Learned problem-solving approach focusing on user-centric design and innovation.",
  },
  {
    title: "Cyber Security",
    subtitle: "IBM SkillBuild",
    text: "Completed foundational training in cybersecurity concepts, threats, and protection mechanisms.",
  },
  {
    title: "Data Science & Analytics",
    subtitle: "GUVI",
    text: "Worked on data analysis, visualization, and basic machine learning techniques.",
  },
  {
    title: "AI Techniques for Engineering",
    subtitle: "NIT Jalandhar",
    text: "Studied AI-driven approaches in computer and electronics engineering applications.",
  }
];

const Achievements = () => {
  const [idx, setIdx] = useState(0);
  const [pause, setPause] = useState(false);

  const prev = () => setIdx((i) => (i - 1 + achievements.length) % achievements.length);
  const next = () => setIdx((i) => (i + 1) % achievements.length);

  // 🔥 Auto Slide
  useEffect(() => {
    if (pause) return;

    const interval = setInterval(() => {
      next();
    }, 3000);

    return () => clearInterval(interval);
  }, [pause]);

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto max-w-3xl">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">
            Achievements
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            My <span className="gradient-text">Highlights</span>
          </h2>
        </motion.div>

        <div
          className="relative glass rounded-2xl p-8 md:p-12 text-center min-h-[220px] flex flex-col items-center justify-center 
          shadow-xl transition duration-500 hover:shadow-primary/30"
          
          onMouseEnter={() => setPause(true)}
          onMouseLeave={() => setPause(false)}
        >
          
          {/* 🔥 Soft Glow Effect (no bg change) */}
          <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-2xl opacity-30"></div>

          <Trophy className="text-primary/30 absolute top-6 left-6 z-10" size={40} />

          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="z-10"
            >
              <h3 className="font-display text-xl font-semibold mb-2">
                {achievements[idx].title}
              </h3>

              <p className="text-muted-foreground text-sm mb-3">
                {achievements[idx].subtitle}
              </p>

              <p className="text-foreground text-base md:text-lg leading-relaxed mb-4">
                {achievements[idx].text}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex gap-4 mt-6 z-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/5 transition"
            >
              <ChevronLeft size={18} className="text-primary" />
            </button>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary/5 transition"
            >
              <ChevronRight size={18} className="text-primary" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;