"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

const posts = [
  {
    slug: "n8n-langchain-automation",
    title: "Building AI Automation Pipelines with n8n and LangChain",
    excerpt:
      "Learn how to create powerful AI-powered workflow automation using n8n and LangChain. From simple triggers to complex multi-step AI agents.",
    date: "Jan 15, 2025",
    readTime: "8 min read",
    tag: "AI & Automation",
    tagColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  {
    slug: "react-nodejs-fullstack",
    title: "React + Node.js Full Stack App: Complete Guide 2025",
    excerpt:
      "A comprehensive walkthrough of building a production-ready full-stack application with React, Node.js, Express, and MongoDB from scratch.",
    date: "Dec 28, 2024",
    readTime: "12 min read",
    tag: "Full Stack",
    tagColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    slug: "woocommerce-optimization",
    title: "WooCommerce Speed Optimization: From 3s to 0.8s Load Time",
    excerpt:
      "Practical techniques I used to reduce WooCommerce store load time by 75%. Caching strategies, image optimization, database queries, and hosting tips.",
    date: "Nov 20, 2024",
    readTime: "6 min read",
    tag: "WordPress",
    tagColor: "text-green-400 bg-green-500/10 border-green-500/20",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 sm:py-28">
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
            Latest Articles
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            From the <span className="gradient-text">Blog</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300 group flex flex-col"
            >
              <div className="mb-4">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${post.tagColor}`}
                >
                  {post.tag}
                </span>
              </div>

              <h3
                className="text-lg font-bold mb-3 group-hover:text-cyan-400 transition-colors leading-snug"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                {post.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-semibold group/link"
                >
                  Read
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
