"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Download, ChevronDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const roles = [
  "Full Stack Developer (MERN)",
  "React Developer",
  "Elementor Pro Expert",
  "WooCommerce Expert",
  "AI Automation Expert",
  "WordPress Expert",
];

const stats = [
  { id: "stat-exp", end: 3, label: "Featured Projects" },
  { id: "stat-projects", end: 10, label: "Core Tools" },
  { id: "stat-clients", end: 4, label: "Stack Areas" },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [animationData, setAnimationData] = useState<object | null>(null);
  const reduceMotion = useReducedMotion();
  const statsRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = !!reduceMotion;
  const visibleRoleText = shouldReduceMotion ? roles[0] : displayText;

  useEffect(() => {
    if (shouldReduceMotion) return;

    const current = roles[roleIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === current) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 50);
    } else {
      const speed = isDeleting ? 50 : 80;
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? current.substring(0, displayText.length - 1)
            : current.substring(0, displayText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, shouldReduceMotion]);

  useEffect(() => {
    const animationFrames = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          stats.forEach(({ id, end }) => {
            const el = document.querySelector(`#${id}`);
            if (!el) return;

            const duration = 2000;
            const start = performance.now();
            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = `${Math.round(eased * end)}+`;
              if (progress < 1) {
                const frame = requestAnimationFrame(tick);
                animationFrames.add(frame);
              }
            };

            const frame = requestAnimationFrame(tick);
            animationFrames.add(frame);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) observer.observe(statsRef.current);

    return () => {
      observer.disconnect();
      animationFrames.forEach(cancelAnimationFrame);
    };
  }, []);

  useEffect(() => {
    let ignore = false;

    fetch("/developer-skills.json")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!ignore) setAnimationData(data);
      })
      .catch(() => {
        if (!ignore) setAnimationData(null);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const scrollTo = (id: string) =>
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-blue-900/10 pointer-events-none" />
      <div className="absolute top-24 right-16 hidden md:block w-80 h-80 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 left-8 hidden md:block w-56 h-56 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-cyan-500/30 text-sm text-cyan-400 font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for projects and collaboration
            </motion.div>

            <p className="text-cyan-400 text-lg font-medium mb-3 tracking-wide">
              Hello, I&apos;m
            </p>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-5 leading-[1.05]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              <span className="gradient-text">Mesbah</span>
              <br />
              <span>Ghalib</span>
            </h1>

            <div className="text-lg sm:text-2xl text-gray-400 mb-6 min-h-9 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>I&apos;m a</span>
              <span className="text-cyan-400 font-semibold">
                {visibleRoleText}
                <span className="animate-pulse text-cyan-300">|</span>
              </span>
            </div>

            <p className="text-gray-400 text-base sm:text-lg max-w-xl mb-9 leading-relaxed">
              I build fast, responsive, and business-focused web experiences
              using the MERN stack, React, Tailwind CSS, WordPress, WooCommerce,
              Elementor Pro, and practical AI automation. My work focuses on clean
              user journeys, reliable performance, and websites that feel easy for
              real people to use.
            </p>

            <div className="flex flex-wrap gap-4 mb-9">
              <button
                onClick={() => scrollTo("contact")}
                className="px-7 py-3 bg-cyan-500 hover:bg-cyan-400 text-gray-950 rounded-full font-bold transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/40 flex items-center gap-2"
              >
                <Mail size={18} /> Hire Me
              </button>
              <button
                onClick={() => scrollTo("projects")}
                className="px-7 py-3 border border-cyan-500/50 hover:border-cyan-400 hover:bg-cyan-500/10 text-gray-300 hover:text-white rounded-full font-semibold transition-all duration-200 flex items-center gap-2"
              >
                View Projects
              </button>
              <a
                href="/MesbahghalibCV.pdf"
                download
                className="px-7 py-3 glass hover:border-cyan-500/50 hover:bg-cyan-500/5 text-gray-300 hover:text-white rounded-full font-semibold transition-all duration-200 flex items-center gap-2"
              >
                <Download size={18} /> Download CV
              </a>
            </div>

            <div className="flex items-center gap-3 mb-12">
              <a
                href="https://github.com/CreativeGhalib"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-full hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all"
                aria-label="GitHub"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/mesbahghalib/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-full hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href="mailto:mesbah.ghalib@gmail.com"
                className="p-3 glass rounded-full hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>

            <div ref={statsRef} className="flex items-center gap-10">
              {stats.map(({ id, label }) => (
                <div key={id}>
                  <div
                    id={id}
                    className="text-3xl font-extrabold gradient-text"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    0+
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            <div className="absolute hidden md:block w-80 h-80 rounded-full bg-cyan-500/10 blur-2xl" />
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              {animationData ? (
                <Lottie
                  animationData={animationData}
                  autoplay
                  loop={!shouldReduceMotion}
                  rendererSettings={{
                    progressiveLoad: true,
                    hideOnTransparent: true,
                  }}
                  className="w-full h-full"
                  aria-label="Developer skills animation"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-cyan-500/5" />
              )}
            </div>
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute top-6 -left-4 glass rounded-xl px-4 py-2 text-sm font-semibold border border-cyan-500/30 text-cyan-400"
            >
              React and Next.js
            </motion.div>
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
              }
              className="absolute bottom-12 -right-4 glass rounded-xl px-4 py-2 text-sm font-semibold border border-blue-500/30 text-blue-400"
            >
              WordPress and Elementor Pro
            </motion.div>
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }
              }
              className="absolute bottom-4 left-4 glass rounded-xl px-4 py-2 text-sm font-semibold border border-cyan-500/20 text-gray-400"
            >
              MERN product builds
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={
            shouldReduceMotion ? undefined : { duration: 2, repeat: Infinity }
          }
          className="flex justify-center mt-4 pb-8"
        >
          <button
            onClick={() => scrollTo("about")}
            className="text-gray-600 hover:text-cyan-400 transition-colors"
            aria-label="Scroll down"
          >
            <ChevronDown size={28} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
