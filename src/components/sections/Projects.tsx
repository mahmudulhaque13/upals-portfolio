"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";

type Project = {
  title: string;
  description: string;
  url: string;
  displayUrl: string;
  preview?: string;
  tags: string[];
  live: string;
  github: string;
};

const projects: Project[] = [
  {
    title: "Payoo - Mobile Banking UI",
    description:
      "A mobile banking inspired web app that helps users view balances, track spending, manage transactions, and complete common financial actions from a mobile-first interface.",
    url: "https://creativeghalib.github.io/Payoo-project/",
    displayUrl: "creativeghalib.github.io/Payoo-project",
    preview: "/payoo-preview.webp",
    tags: ["JavaScript ES6+", "Tailwind CSS", "HTML5", "CSS3", "Chart.js"],
    live: "https://creativeghalib.github.io/Payoo-project/",
    github: "https://github.com/CreativeGhalib/Payoo-project",
  },
  {
    title: "PawAdopt - Pet Adoption Platform",
    description:
      "A pet adoption web application that helps users explore available pets, review details, and move through a clean adoption-focused experience with reusable React UI and clear navigation.",
    url: "https://pawadopt-client.vercel.app/",
    displayUrl: "pawadopt-client.vercel.app",
    preview: "/pawadopt-preview.webp",
    tags: ["React", "JavaScript", "Tailwind CSS", "Firebase", "Vite"],
    live: "https://pawadopt-client.vercel.app/",
    github: "https://github.com/CreativeGhalib/pawadopt-client",
  },
  {
    title: "QurbaniHat - Qurbani Marketplace UI",
    description:
      "A marketplace-style web project that helps users browse Qurbani animals, check details, and explore a buying-focused interface comfortably across phone, tablet, and desktop screens.",
    url: "https://qurbanihat-assignment-a8.vercel.app/",
    displayUrl: "qurbanihat-assignment-a8.vercel.app",
    preview: "/qurbanihat-preview.webp",
    tags: ["React", "JavaScript", "Tailwind CSS", "Firebase", "Vite"],
    live: "https://qurbanihat-assignment-a8.vercel.app/",
    github: "https://github.com/CreativeGhalib/QurbaniHat",
  },
];

function screenshotUrl(siteUrl: string) {
  return `https://api.microlink.io/?url=${encodeURIComponent(siteUrl)}&screenshot=true&meta=false&embed=screenshot.url`;
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Selected Work
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/CreativeGhalib"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-full text-gray-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-200"
          >
            <GithubIcon size={18} />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="glass rounded-2xl overflow-hidden border border-cyan-500/10 hover:border-cyan-500/40 transition-all duration-300 group flex flex-col"
    >
      <div className="relative overflow-hidden flex-shrink-0" style={{ height: "220px" }}>
        <div className="absolute top-0 left-0 right-0 h-8 bg-[#1e1e1e] flex items-center px-3 gap-1.5 z-20 border-b border-white/5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          <div className="flex-1 mx-3 bg-[#2d2d2d] rounded h-5 flex items-center px-3 gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400/60 flex-shrink-0" />
            <span className="text-[10px] text-gray-500 truncate font-mono">
              {project.displayUrl}
            </span>
          </div>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 text-gray-600 hover:text-cyan-400 transition-colors flex-shrink-0"
            aria-label="Open live site"
          >
            <ExternalLink size={12} />
          </a>
        </div>

        <div className="w-full h-full pt-8 bg-slate-100">
          {!imgError ? (
            <Image
              src={project.preview || screenshotUrl(project.url)}
              alt={`${project.title} screenshot`}
              fill
              sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
              className="w-full h-full object-contain object-top transition-transform duration-700 group-hover:scale-[1.02]"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
              <span className="text-gray-600 text-sm">Preview unavailable</span>
            </div>
          )}
        </div>

        <div className="absolute inset-0 mt-8 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 bg-black/60 backdrop-blur-sm transition-all duration-300">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-cyan-600 hover:border-cyan-500 transition-all text-sm font-semibold"
          >
            <GithubIcon size={16} />
            Source
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-500 text-gray-950 hover:bg-cyan-400 transition-all text-sm font-semibold"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3
          className="text-lg font-bold mb-2"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-3 border-t border-white/5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <GithubIcon size={14} />
            Source Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-cyan-400 transition-colors ml-auto"
          >
            <ExternalLink size={14} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}
