import { motion } from "framer-motion";
import { Brain, Globe, Server } from "lucide-react";

const services = [
  { icon: Brain, title: "AI-Based Solutions", desc: "Intelligent systems using machine learning for prediction, automation, and analytics." },
  { icon: Globe, title: "Web Development", desc: "Modern, responsive web apps built with React, Tailwind, and cutting-edge tools." },
  { icon: Server, title: "Backend API Development", desc: "Robust APIs and server-side logic with Node.js and database integration." },
];

const Services = () => (
  <section id="services" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2">What I Offer</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">
          My <span className="gradient-text">Services</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center mx-auto mb-4">
              <s.icon className="text-primary-foreground" size={24} />
            </div>
            <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
