"use client";

import { motion } from "framer-motion";
import { Code, ShoppingCart, Globe } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Full Stack Development & Automation",
    description:
      "Building responsive MERN applications, clean React interfaces, REST APIs, and practical AI-powered workflows that reduce repetitive manual tasks.",
    tags: ["React", "Next.js", "Node.js", "AI Automation"],
    color: "from-cyan-500/20 to-cyan-500/5",
    border: "border-cyan-500/20 hover:border-cyan-500/50",
  },
  {
    icon: ShoppingCart,
    title: "WordPress & WooCommerce",
    description:
      "Professional WordPress websites, WooCommerce store setup, Elementor Pro pages, payment integrations, speed optimization, and ongoing improvements.",
    tags: ["WordPress", "WooCommerce", "PHP", "Elementor Pro"],
    color: "from-blue-500/20 to-blue-500/5",
    border: "border-pink-500/20 hover:border-pink-500/50",
  },
  {
    icon: Globe,
    title: "UI/UX & Responsive Design",
    description:
      "Mobile-first interfaces with clear spacing, readable layouts, accessible structure, and SEO-friendly presentation across phone, tablet, and desktop.",
    tags: ["Tailwind CSS", "Figma", "SEO", "Performance"],
    color: "from-blue-500/20 to-blue-500/5",
    border: "border-blue-500/20 hover:border-blue-500/50",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            What I Do
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            My <span className="gradient-text">Services</span>
          </h2>
        </motion.div>

        <div className="grid min-w-0 grid-cols-1 md:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description, tags, color, border }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`glass min-w-0 rounded-2xl p-6 border ${border} bg-gradient-to-br ${color} transition-all duration-300`}
            >
              <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-4 border border-cyan-500/20">
                <Icon size={24} className="text-cyan-400" />
              </div>

              <h3
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-4 break-words">
                {description}
              </p>

              <div className="flex min-w-0 flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
