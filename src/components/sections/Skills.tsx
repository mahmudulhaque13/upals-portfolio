"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type Skill = { name: string; icon?: string; iconSrc?: string; color: string; iconColor?: string };
type Category = { label: string; skills: Skill[] };

const skillCategories: Category[] = [
  {
    label: "Frontend",
    skills: [
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "React Router", icon: "reactrouter", color: "#CA4245" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
      { name: "Tailwind CSS", icon: "tailwindcss", color: "#06B6D4" },
      { name: "DaisyUI", icon: "daisyui", color: "#5A0EF8" },
      { name: "HTML5", icon: "html5", color: "#E34F26" },
      { name: "CSS3", icon: "css", color: "#1572B6" },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Node.js", icon: "nodedotjs", color: "#339933" },
      { name: "Express.js", icon: "express", color: "#111827", iconColor: "#F8FAFC" },
      { name: "MongoDB", icon: "mongodb", color: "#47A248" },
      { name: "Firebase", icon: "firebase", color: "#FFCA28" },
      { name: "REST APIs", icon: "postman", color: "#FF6C37" },
    ],
  },
  {
    label: "WordPress",
    skills: [
      { name: "WordPress", icon: "wordpress", color: "#21759B" },
      { name: "WooCommerce", icon: "woocommerce", color: "#96588A" },
      { name: "Elementor Pro", icon: "elementor", color: "#92003B" },
      { name: "PHP", icon: "php", color: "#777BB4" },
    ],
  },
  {
    label: "Tools",
    skills: [
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "GitHub", icon: "github", color: "#111827", iconColor: "#F8FAFC" },
      {
        name: "VS Code",
        iconSrc: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
        color: "#007ACC",
      },
      { name: "Axios", icon: "axios", color: "#5A29E4" },
      { name: "JWT", icon: "jsonwebtokens", color: "#111827", iconColor: "#F8FAFC" },
      { name: "Vercel", icon: "vercel", color: "#111827", iconColor: "#F8FAFC" },
      { name: "Netlify", icon: "netlify", color: "#00C7B7" },
      { name: "AI Automation", color: "#10A37F" },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("Frontend");

  const currentSkills =
    skillCategories.find((c) => c.label === activeCategory)?.skills ?? [];

  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Tech Stack
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {skillCategories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.label
                  ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/30"
                  : "glass text-gray-400 hover:text-white hover:border-cyan-500/50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap justify-center gap-5"
        >
          {currentSkills.map((skill, i) => (
            (() => {
              const iconColor = skill.iconColor ?? skill.color;
              const iconSource =
                skill.iconSrc ??
                (skill.icon
                  ? `https://cdn.simpleicons.org/${skill.icon}/${iconColor.replace("#", "")}`
                  : null);

              return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ scale: 1.1, y: -4 }}
              className="skill-card glass w-[104px] sm:w-[132px] rounded-2xl p-5 flex flex-col items-center gap-3 cursor-default transition-all duration-300 hover:border-cyan-500/40 hover:bg-cyan-500/5 group"
              style={{ '--skill-color': skill.color } as React.CSSProperties}
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: `${skill.color}15` }}>
                {iconSource ? (
                  <Image
                    src={iconSource}
                    alt={skill.name}
                    width={40}
                    height={40}
                    style={{ filter: `drop-shadow(0 0 8px ${iconColor}70)` }}
                    onError={(e) => {
                      const image = e.currentTarget;
                      image.style.display = "none";
                      const fallback = image.nextElementSibling;
                      if (fallback instanceof HTMLElement) {
                        fallback.style.display = "inline-flex";
                      }
                    }}
                  />
                ) : null}
                <span
                  className={`${iconSource ? "hidden" : "inline-flex"} h-10 w-10 items-center justify-center rounded-lg text-sm font-extrabold`}
                  style={{ color: iconColor, background: `${skill.color}18` }}
                >
                  {skill.name
                    .split(/\s|\.|-/)
                    .filter(Boolean)
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 3)}
                </span>
              </div>
              <span className="text-sm text-gray-300 text-center font-semibold leading-tight group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </motion.div>
              );
            })()
          ))}
        </motion.div>
      </div>
    </section>
  );
}
