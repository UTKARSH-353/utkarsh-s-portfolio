import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import profileImg from "@/assets/profile.jpg";

const roles = ["CSE Student", "AI Developer", "Problem Solver", "Tech Enthusiast"];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 80);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center pt-24 pb-16 px-4">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-semibold mb-2 tracking-wide uppercase text-sm">
            Welcome to my portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Hi, I'm{" "}
            <span className="gradient-text">Utkarsh Kumar</span>
          </h1>
          <div className="h-8 mb-4">
            <span className="font-display text-lg md:text-xl text-primary font-medium">
              {text}
              <span className="animate-pulse">|</span>
            </span>
          </div>
          <p className="text-muted-foreground text-base md:text-lg max-w-lg mb-8 leading-relaxed">
  I don’t just write code — I build intelligent systems.
  <br /><br />
  From AI-powered disease prediction tools to full-stack applications, I create solutions that solve real-world problems. I’ve also worked on projects like CI/CD pipelines, focusing on automation, efficiency, and scalable deployment practices.
  <br /><br />
  I’m passionate about combining AI, data, and modern web technologies to build products that are smart, scalable, and impactful.
  <br /><br />
  I believe the future belongs to those who can turn ideas into reality — and that’s exactly what I’m working on.
</p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="gradient-bg text-primary-foreground font-semibold px-7 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border border-primary text-primary font-semibold px-7 py-3 rounded-full hover:bg-primary/5 transition-colors"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full gradient-bg blur-2xl opacity-30 animate-pulse-glow" />
            <img
              src={profileImg}
              alt="Utkarsh Kumar"
              width={512}
              height={512}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-primary/20 glow-border"
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary"
      >
        <ArrowDown size={28} />
      </motion.a>
    </section>
  );
};

export default Hero;
