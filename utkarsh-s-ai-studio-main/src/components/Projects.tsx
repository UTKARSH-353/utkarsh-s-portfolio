import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import diseaseImg from "@/assets/project-disease.jpg";
import churnImg from "@/assets/project-churn.jpg";
import cicdImg from "@/assets/project-cicd.jpg";

const projects = [
  {
    title: "Disease Prediction Tool",
    desc: "AI-based system that predicts possible diseases based on symptoms using machine learning algorithms.",
    img: diseaseImg,
    tags: ["Python", "ML", "Backend APIs"],
    features: ["Smart prediction logic", "User-friendly interface"],
  },
  {
    title: "Churn Prediction Tool",
    desc: "Predicts customer churn using data analysis and machine learning for data-driven business insights.",
    img: churnImg,
    tags: ["Python", "Machine Learning"],
    features: ["Data-driven insights", "Business-focused solution"],
  },
  {
  title: "CI/CD Pipeline Automation",
  desc: "Designed and implemented a CI/CD pipeline to automate build, testing, and deployment processes using modern DevOps tools.",
  img: cicdImg, // replace with your own CI/CD image if available
  tags: ["CI/CD", "Docker", "GitHub Actions", "DevOps"],
  features: [
    "Automated build & deployment",
    "Continuous integration with GitHub Actions",
    "Reduced manual errors and deployment time"
  ]
}
];

const Projects = () => (
  <section id="projects" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">My Work</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          Featured <span className="gradient-text">Projects</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ y: -8 }}
            className="glass rounded-2xl overflow-hidden group"
          >
            <div className="overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                width={640}
                height={512}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display font-bold text-xl mb-2">{p.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <ul className="text-sm text-muted-foreground space-y-1 mb-5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full gradient-bg flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 gradient-bg text-primary-foreground text-sm font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity">
                  <ExternalLink size={14} /> Live Demo
                </button>
                <button className="flex items-center gap-2 border border-primary text-primary text-sm font-semibold px-4 py-2 rounded-full hover:bg-primary/5 transition-colors">
                  <Github size={14} /> GitHub
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
