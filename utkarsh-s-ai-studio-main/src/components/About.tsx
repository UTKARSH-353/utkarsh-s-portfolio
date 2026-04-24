import { motion } from "framer-motion";
import { Brain, Code, Rocket } from "lucide-react";

const highlights = [
  { icon: Brain, title: "Problem Solver", desc: "Strong analytical and problem-solving mindset" },
  { icon: Code, title: "AI Enthusiast", desc: "Deep interest in AI-based applications" },
  { icon: Rocket, title: "Builder", desc: "Hands-on project building with real-world impact" },
];

const About = () => (
  <section id="about" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">About Me</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
          Passionate About <span className="gradient-text">Innovation</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          B.Tech (CSE) 3rd-year student passionate about building real-world solutions through code. Solved 300+ LeetCode problems, strengthening my problem-solving and DSA skills.
          <br />
          Built impactful projects including a Churn Prediction Tool, Health Prediction System, CI/CD Pipeline, and a Music Player. Focused on full-stack development, system design, and creating scalable, practical applications.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="glass rounded-2xl p-6 text-center card-hover"
          >
            <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mx-auto mb-4">
              <h.icon className="text-primary-foreground" size={24} />
            </div>
            <h3 className="font-display font-semibold text-lg mb-2">{h.title}</h3>
            <p className="text-muted-foreground text-sm">{h.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
