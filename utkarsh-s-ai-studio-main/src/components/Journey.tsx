import { motion } from "framer-motion";

const steps = [
  { year: "2023", title: "Started Programming", desc: "Learned Python & Java fundamentals" },
  { year: "2024", title: "Mastered DSA", desc: "Solved 500+ problems, built strong foundations" },
  { year: "2025", title: "Built AI Projects", desc: "Disease & churn prediction tools with ML" },
  { year: "2025", title: "Full-Stack + AI", desc: "Integrating AI with modern web development" },
];

const Journey = () => (
  <section id="journey" className="section-padding bg-secondary/30">
    <div className="container mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">My Journey</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          The <span className="gradient-text">Timeline</span>
        </h2>
      </motion.div>

      <div className="relative">
        <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-primary/20" />
        {steps.map((s, i) => (
          <motion.div
            key={s.year}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className={`relative flex items-start mb-10 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <div className="hidden md:block md:w-1/2" />
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full gradient-bg border-2 border-background z-10 mt-1" />
            <div className="ml-10 md:ml-0 md:w-1/2 md:px-8">
              <div className="glass rounded-xl p-5">
                <span className="text-xs font-bold text-primary">{s.year}</span>
                <h3 className="font-display font-semibold text-base mt-1">{s.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{s.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Journey;
