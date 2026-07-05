"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download, Code2, Globe, Bot, ArrowUpRight, CheckCircle2 } from "lucide-react";

const expertise = [
  "MERN & React Development",
  "WordPress & WooCommerce",
  "Elementor Pro Websites",
  "AI Automation Workflows",
  "Responsive UI",
  "Performance Optimization",
];

const strengths = [
  {
    icon: Code2,
    title: "Build",
    text: "Clean interfaces, reusable components, and practical web application flows.",
  },
  {
    icon: Globe,
    title: "Improve",
    text: "Business websites, WooCommerce journeys, speed, structure, and usability.",
  },
  {
    icon: Bot,
    title: "Automate",
    text: "Simple AI-assisted workflows that reduce manual work and improve execution.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Profile Summary
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-[390px] lg:mx-0"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.25rem] bg-cyan-500/10 blur-2xl" />
              <div className="relative rounded-[2rem] border border-cyan-500/18 bg-slate-950/60 p-2.5 shadow-2xl shadow-cyan-950/40">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-slate-950">
                  <Image
                    src="/mesbahghalib.png"
                    alt="Mesbah Ghalib"
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(min-width: 1024px) 390px, 90vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 sm:p-6">
                    <h3
                      className="text-2xl font-extrabold text-white"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      Mesbah Ghalib
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-cyan-300">
                      Full Stack Developer (MERN)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-cyan-500/12 bg-cyan-500/[0.035] p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-green-400" />
                <p className="text-sm leading-relaxed text-gray-400">
                  Available for focused web projects, WordPress improvements, and
                  automation-driven collaboration.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="space-y-7"
          >
            <div>
              <h3
                className="max-w-3xl text-2xl sm:text-3xl lg:text-[2.05rem] font-extrabold leading-tight mb-6"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Building digital products that{" "}
                <span className="gradient-text">people love to use</span>
              </h3>
              <div className="max-w-2xl space-y-4 text-base sm:text-lg text-gray-400 leading-8">
                <p>
                  I create responsive websites and web applications that are easy
                  to navigate, fast to load, and simple for users to understand.
                </p>
                <p>
                  My work combines development, marketing operations experience,
                  and client-facing communication, so every build is shaped around
                  clarity, usability, and real workflow needs.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-500/18 bg-cyan-500/[0.045] px-4 py-2 text-sm font-semibold text-gray-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              {strengths.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-cyan-500/10 bg-cyan-500/[0.025] p-5"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10">
                    <Icon size={20} className="text-cyan-400" />
                  </div>
                  <h4
                    className="mb-2 text-lg font-bold"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {title}
                  </h4>
                  <p className="text-sm leading-relaxed text-gray-500">{text}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="/MesbahghalibCV.pdf"
                download
                className="inline-flex items-center gap-2 px-7 py-3 bg-cyan-500 hover:bg-cyan-400 text-gray-950 rounded-full font-bold transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/40"
              >
                <Download size={18} />
                Download CV
              </a>
              <a
                href="https://www.linkedin.com/in/mesbahghalib/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-cyan-500/25 bg-cyan-500/5 font-semibold text-gray-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-200"
              >
                View LinkedIn
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
