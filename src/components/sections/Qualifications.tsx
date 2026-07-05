"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";

type Entry = {
  period: string;
  title: string;
  org: string;
  location: string;
  description: string;
};

const experience: Entry[] = [
  {
    period: "Dec 2025 - Jan 2026",
    title: "Executive, Marketing Operations",
    org: "Jamuna Future Park",
    location: "Dhaka, Bangladesh",
    description:
      "Managed marketing operations, vendor coordination, tenant communication, event support, campaign execution, documentation, and customer service follow-ups. Worked with cross-functional teams to maintain smooth daily operations, improve workflows, and support business communication in a high-traffic commercial environment.",
  },
  {
    period: "Jun 2019 - Oct 2019",
    title: "Marketing Intern",
    org: "Incepta Pharmaceuticals Ltd.",
    location: "Bangladesh",
    description:
      "Supported marketing strategy, team meetings, distributor coordination, medical representative communication, market review, and campaign execution support.",
  },
  {
    period: "Jan 2009 - Dec 2011",
    title: "Customer Service Assistant",
    org: "O2 Arena & Chelsea Football Stadium",
    location: "London, UK",
    description:
      "Delivered customer support in large public event environments, supported new staff, handled records and customer queries, and helped resolve complaints professionally.",
  },
];

const education: Entry[] = [
  {
    period: "2019",
    title: "Bachelor of Business Administration",
    org: "United International University",
    location: "Major: Marketing, Minor: HR",
    description:
      "Completed BBA with CGPA 3.02. Developed a strong foundation in communication, business analysis, coordination, and structured planning.",
  },
  {
    period: "2010",
    title: "Advanced Diploma in Business Management",
    org: "London East Bank College, London",
    location: "CGPA: 3.75",
    description:
      "Completed an internationally focused business management program with emphasis on professional communication, management, and practical administration.",
  },
];

export default function Qualifications() {
  const [activeTab, setActiveTab] = useState<"experience" | "education">(
    "experience"
  );

  const entries = activeTab === "experience" ? experience : education;

  return (
    <section id="qualifications" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Experience & Education
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="gradient-text">Qualifications</span>
          </h2>
        </motion.div>

        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab("experience")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeTab === "experience"
                ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/30"
                : "glass text-gray-400 hover:text-white"
            }`}
          >
            <Briefcase size={16} />
            Experience
          </button>
          <button
            onClick={() => setActiveTab("education")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeTab === "education"
                ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/30"
                : "glass text-gray-400 hover:text-white"
            }`}
          >
            <GraduationCap size={16} />
            Education
          </button>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-cyan-500/30 to-transparent" />

          <div className="space-y-8">
            {entries.map((entry, i) => (
              <motion.div
                key={entry.title + i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-start gap-4 sm:gap-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div className="absolute left-6 sm:left-1/2 w-4 h-4 -ml-2 bg-cyan-500 rounded-full border-2 border-cyan-300 z-10 mt-1" />

                <div
                  className={`ml-14 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? "sm:mr-8 sm:text-right" : "sm:ml-8"
                  }`}
                >
                  <div className="glass rounded-2xl p-5 border border-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300">
                    <div
                      className={`flex items-center gap-2 text-xs text-cyan-400 font-semibold mb-2 ${
                        i % 2 === 0 ? "sm:justify-end" : ""
                      }`}
                    >
                      <Calendar size={12} />
                      {entry.period}
                    </div>
                    <h3
                      className="text-base font-bold mb-1"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {entry.title}
                    </h3>
                    <div
                      className={`flex items-center gap-1 text-sm text-gray-400 mb-2 ${
                        i % 2 === 0 ? "sm:justify-end" : ""
                      }`}
                    >
                      <span className="font-medium text-cyan-300">{entry.org}</span>
                      <span>·</span>
                      <MapPin size={12} />
                      <span>{entry.location}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}