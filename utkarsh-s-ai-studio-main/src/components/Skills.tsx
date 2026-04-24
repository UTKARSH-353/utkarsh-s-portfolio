import { motion } from "framer-motion";

const categories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: 75 },
      { name: "Java", level: 85 },
      { name: "JavaScript", level: 60 },
      { name: "SQL", level: 75 },
      { name: "C", level: 60 },
    ],
  },
  {
    title: "Core Skills",
    skills: [{ name: "DSA", level: 80 },
      { name: "DBMS", level: 80 },
      { name: "OOPs", level: 80 },
      { name: "System Design", level: 70 },
      { name: "AI/ML Concepts", level: 75 },
      { name: "Data Analysis", level: 70 },
    ],

  },
  {
    title: "Development",
    skills: [
      { name: "React / JS", level: 80 },
      { name: "HTML / CSS", level: 90 },
      { name: "Node.js / APIs", level: 70 },
      { name: "Git & GitHub", level: 80 },
      // { name: "CSS", level: 65 },
      
    ],
  },
  {
    title: "Specialization",
    skills: [
      { name: "AI Projects", level: 70 },
      { name: "Prediction Systems", level: 75 },
      { name: "CI/CD Pipelines", level: 60 },
      { name: "Full-Stack Dev", level: 70 },
      { name: "Project Building", level: 80 },
    ],
  },
];

const Skills = () => (
  <section id="skills" className="section-padding bg-secondary/30">
    <div className="container mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">My Skills</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Tech <span className="gradient-text">Arsenal</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.1 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="font-display font-semibold text-lg mb-4">{cat.title}</h3>
            <div className="space-y-4">
              {cat.skills.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{s.name}</span>
                    <span className="text-muted-foreground">{s.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full rounded-full gradient-bg"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
