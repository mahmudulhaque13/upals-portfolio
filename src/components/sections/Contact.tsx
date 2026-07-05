"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  MapPin,
  Phone,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "mesbah.ghalib@gmail.com",
    href: "mailto:mesbah.ghalib@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Dhaka, Bangladesh",
    href: null,
  },
  {
    icon: Phone,
    label: "Availability",
    value: "Project, collaboration, and long-term work discussions",
    href: null,
  },
];

const focusAreas = [
  "MERN Applications",
  "React Interfaces",
  "WordPress & WooCommerce",
  "Elementor Pro Pages",
  "Performance Optimization",
  "AI Automation",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(
          formData as unknown as Record<string, string>
        ).toString(),
      });

      if (res.ok) {
        setStatus("success");
        formRef.current?.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setErrorMsg("Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-x-clip">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Contact
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Let&apos;s Build Something <span className="gradient-text">Useful</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Tell me what you want to build, improve, or automate. I&apos;ll review
            the context and respond with a practical next step.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-8 items-stretch">
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="glass rounded-3xl border border-cyan-500/10 p-6 sm:p-7 flex flex-col gap-7"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400 mb-3">
                Contact Details
              </p>
              <h3
                className="text-2xl font-bold leading-tight mb-3"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Clear communication, focused execution.
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Best fit for responsive product interfaces, business websites,
                WordPress systems, WooCommerce improvements, and automation-focused
                web workflows.
              </p>
            </div>

            <div className="space-y-4">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-3 flex-shrink-0">
                    <Icon size={18} className="text-cyan-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-[0.14em] mb-1">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm sm:text-base text-gray-300 hover:text-cyan-400 transition-colors break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-cyan-500/10 bg-cyan-500/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400 mb-3">
                Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-cyan-500/20 bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://www.linkedin.com/in/mesbahghalib/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-500/15 transition-all"
              >
                <LinkedinIcon size={16} />
                LinkedIn
                <ArrowUpRight size={14} />
              </a>
              <a
                href="https://github.com/CreativeGhalib"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-500/15 transition-all"
              >
                <GithubIcon size={16} />
                GitHub
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="glass rounded-3xl border border-cyan-500/10 p-6 sm:p-7"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="bot-field" />

              <div className="mb-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400 mb-3">
                  Send a Message
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-bold leading-tight"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  Share the goal. I&apos;ll help define the next step.
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full glass rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none focus:border-cyan-500/60 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full glass rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none focus:border-cyan-500/60 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Website, product, automation, or collaboration"
                  className="w-full glass rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none focus:border-cyan-500/60 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 font-semibold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={7}
                  placeholder="Tell me what you want to build, improve, or automate..."
                  className="w-full glass rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none focus:border-cyan-500/60 transition-all resize-none"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 text-green-400 text-sm bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3">
                  <CheckCircle size={16} />
                  Message sent. I&apos;ll get back to you soon.
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                  <AlertCircle size={16} />
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/30"
              >
                {status === "sending" ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass mt-6 lg:mt-8 rounded-3xl border border-cyan-500/10 p-3 sm:p-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-2 sm:px-3 pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                Map Location
              </p>
              <p className="text-sm text-gray-400 mt-1">
                Based in Bangladesh and available for remote collaboration.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Mesbah%20Ghalib"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              Open in Maps
              <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-cyan-500/10 h-72 sm:h-80 bg-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.393106812409!2d90.40393991087001!3d23.733357278593097!2m3!1f0!2f0!3f0!2m3!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b925444902f9%3A0x34acb77779d3bf3f!2sMesbah%20Ghalib!5e0!3m2!1sen!2sbd!4v1780406336909!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mesbah Ghalib location"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
