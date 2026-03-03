import avatarPlaceholder from "@/assets/image.png";
import {
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  Download,
  ChevronDown,
  Sun,
  Moon,
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.35 },
};

const techStack = {
  Frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "Redux ToolKit",
    "Zustand",
    "Tailwind CSS",
  ],
  Backend: ["Node.js", "Express", "Python (FastAPI)", "PHP"],
  Systems: ["REST APIs", "Microservices", "Dagster Workflows"],
  Cloud: ["AWS", "Firebase", "Docker"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB"],
  "No Code": ["Wordpress", "Webflow"],
  "AI-Assisted Dev": ["Codex", "Claude", "Cursor", "Augment"],
};

const Index = () => {
  const [showEarlier, setShowEarlier] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    setDark(systemDark);
  }, []);

  // Initialize theme
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");

    if (storedTheme) {
      setDark(storedTheme === "dark");
    } else {
      const systemDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      setDark(systemDark);
    }
  }, []);

  // Persist theme
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className={dark ? "dark" : ""}>
      <main className="min-h-screen bg-[#EFE3D6] text-stone-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
        <div className="max-w-2xl mx-auto px-6 py-14 space-y-12">
          {/* Theme Toggle */}
          <div className="flex justify-end">
            <button
              onClick={() => setDark(!dark)}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-stone-300 dark:border-slate-700 hover:bg-stone-200 dark:hover:bg-slate-800 transition"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* HERO */}
          <motion.section className="text-center space-y-6" {...fadeIn}>
            <img
              src={avatarPlaceholder}
              alt="Raju Gundu"
              className="w-24 h-24 rounded-full mx-auto object-cover border border-stone-300 dark:border-slate-700"
            />

            <div className="space-y-2">
              <h1 className="text-4xl font-semibold tracking-tight">
                Raju Gundu
              </h1>
              <p className="text-lg text-stone-500 dark:text-slate-400">
                Software Engineer
              </p>
            </div>

            <p className="text-sm leading-relaxed text-stone-600 dark:text-slate-400 max-w-xl mx-auto">
              Full Stack Engineer with 6+ years building SaaS platforms,
              compliance systems, and healthcare applications. Specialized in
              frontend architecture using Next.js and TypeScript, with backend
              experience in Node.js and Python. Proven track record of owning
              0→1 product development, enabling multi-region deployments, and
              contributing to systems supporting $2.6M+ in funding.
            </p>

            <div className="flex justify-center gap-5 pt-2 text-stone-500 dark:text-slate-400">
              <a
                href="mailto:raju.damu25@gmail.com"
                className="hover:text-stone-900 dark:hover:text-white"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/rajugundu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/damodarraju"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-900 dark:hover:text-white"
              >
                <Github size={20} />
              </a>
            </div>
          </motion.section>

          <div className="border-t border-stone-300 dark:border-slate-800" />

          {/* EXPERIENCE */}
          <motion.section className="space-y-8" {...fadeIn}>
            <h2 className="text-xl font-semibold">Experience</h2>

            <div className="space-y-3 border-l-2 border-stone-800 dark:border-slate-600 pl-5">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="font-semibold text-base">
                    Senior Software Engineer — Full Stack
                  </h3>
                  <span className="text-xs font-medium bg-stone-800 dark:bg-slate-700 text-white px-2 py-0.5 rounded-full">
                    Current
                  </span>
                </div>
                <p className="text-sm text-stone-500 dark:text-slate-400">
                  BPRHub Inc · Feb 2024 – Present
                </p>
              </div>
              <ul className="space-y-2 text-sm text-stone-600 dark:text-slate-400 list-disc pl-5">
                <li>
                  Led frontend architecture from scratch (0→1) using React →
                  Next.js, Zustand, Tailwind.
                </li>
                <li>
                  Built core RBAC-driven modules: Document Hub, Standards Hub,
                  Audit System, People Hub.
                </li>
                <li>
                  Designed API contracts and contributed to Python + Dagster
                  workflows.
                </li>
                <li>
                  Managed AWS infrastructure and supported multi-region
                  deployments (US, Canada, India).
                </li>
                <li>
                  Leveraged AI-assisted workflows (Codex, Claude, Cursor) to
                  accelerate implementation.
                </li>
                <li>Contributed to product that secured $2.6M in funding.</li>
              </ul>
            </div>

            <div className="space-y-3 border-l border-stone-300 dark:border-slate-700 pl-5">
              <h3 className="font-semibold text-base">
                Frontend Developer — Sinnaptic Telemedical Solutions
              </h3>
              <p className="text-sm text-stone-500 dark:text-slate-400">
                Sept 2021 – April 2023
              </p>
              <ul className="space-y-2 text-sm text-stone-600 dark:text-slate-400 list-disc pl-5">
                <li>
                  Built frontend systems for tele-monitoring platform serving
                  heart failure patients.
                </li>
                <li>
                  Developed real-time clinical alert workflows based on health
                  data.
                </li>
                <li>
                  Improved prioritization of critical cases for faster
                  intervention.
                </li>
              </ul>
            </div>

            <div>
              <button
                onClick={() => setShowEarlier(!showEarlier)}
                className="flex items-center gap-1.5 text-sm text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white transition"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showEarlier ? "rotate-180" : ""}`}
                />
                Earlier Experience
              </button>

              {showEarlier && (
                <div className="mt-3 space-y-2 border-l border-stone-300 dark:border-slate-700 pl-5 text-sm text-stone-500 dark:text-slate-400">
                  <p>Unirever — FE Team Captain (eCommerce, Stripe, crypto)</p>
                  <p>Color Elephant — Software Developer</p>
                  <p>
                    Earlier: Stripe Digital, Niche Fashion Technology, E Web
                    Marketing
                  </p>
                </div>
              )}
            </div>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium bg-stone-800 dark:bg-slate-800 text-white px-5 py-2.5 rounded-md hover:opacity-90 transition"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.section>

          <div className="border-t border-stone-300 dark:border-slate-800" />

          {/* TECH STACK */}
          <motion.section className="space-y-6" {...fadeIn}>
            <h2 className="text-xl font-semibold">Tech Stack</h2>

            {Object.entries(techStack).map(([category, items]) => (
              <div key={category} className="space-y-2">
                <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-slate-500">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium bg-stone-200 dark:bg-slate-800 border border-stone-300 dark:border-slate-700 px-3 py-1.5 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.section>

          <div className="border-t border-stone-300 dark:border-slate-800" />

          {/* PROJECTS */}
          <motion.section className="space-y-6" {...fadeIn}>
            <h2 className="text-xl font-semibold">Projects</h2>

            <div className="border border-stone-300 dark:border-slate-800 rounded-2xl p-6 bg-stone-100 dark:bg-slate-900 hover:shadow-lg transition">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-semibold">RG Grid</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-stone-200 dark:bg-slate-700">
                    Open Source
                  </span>
                </div>

                <p className="text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                  API-first, plugin-driven React + TypeScript data grid built
                  for internal tools. Features deterministic plugin
                  architecture, sorting, filtering, pagination, column
                  reordering, and fully themeable UI.
                </p>

                <div className="flex gap-4 text-sm">
                  <a
                    href="https://rg-grid.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white transition"
                  >
                    Live Site <ExternalLink size={14} />
                  </a>
                  <a
                    href="https://github.com/damodarraju"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white transition"
                  >
                    GitHub <Github size={14} />
                  </a>
                  <a
                    href="https://dev.to/rajugundu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white transition"
                  >
                    Dev.to <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.section>

          <footer className="text-center text-sm text-stone-400 dark:text-slate-600 pt-8">
            © {new Date().getFullYear()} Raju Gundu
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Index;
