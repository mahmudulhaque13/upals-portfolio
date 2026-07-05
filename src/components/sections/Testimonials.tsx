"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Star,
  MessageCircle,
} from "lucide-react";

const googleProfileUrl =
  "https://www.google.com/maps/place/?q=place_id:ChIJ-QJJRCW5VTcRP7_TeXe3rDQ";

const reviews = [
  {
    name: "Md Rumman Ibn Mohsin",
    meta: "8 reviews · 15 photos",
    date: "18 weeks ago",
    avatar: "MR",
    avatarStyle: "from-amber-500 to-orange-700",
    text: "I worked with Mesbah Ghalib for a project recently and the experience was genuinely solid. He listened carefully, asked the right questions, and handled the work with professionalism.",
  },
  {
    name: "mahmudul haque",
    meta: "2 reviews · 0 photos",
    date: "2 Jan 2025",
    avatar: "MH",
    avatarStyle: "from-slate-300 to-slate-600",
    text: "Mesbah Ghalib helped us to set up / design our online shop. He really did an outstanding job and our experiences are incredibly positive.",
  },
  {
    name: "Easin Arafat",
    meta: "1 review · 0 photos",
    date: "23 Dec 2024",
    avatar: "EA",
    avatarStyle: "from-yellow-700 to-stone-900",
    text: "Thank you Mr Mesbah for fast work, good communication, and understanding, and mentioning their willingness to return for future work.",
  },
  {
    name: "Dr. Mohsina Ahsan Dept. of English",
    meta: "1 review · 0 photos",
    date: "19 Dec 2024",
    avatar: "DA",
    avatarStyle: "from-emerald-300 to-teal-700",
    text: "I feel immensely grateful to Mesbah Ghalib who recently helped me out in designing my academic website and his work is very professional.",
  },
  {
    name: "Lubaba Bashar",
    meta: "3 reviews · 0 photos",
    date: "17 Dec 2024",
    avatar: "LB",
    avatarStyle: "from-sky-400 to-blue-700",
    text: "Mesbah Ghalib is outstanding! He provides a user-friendly platform creating a professional and visually stunning website.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = reviews[activeIndex];

  const goToReview = (index: number) => {
    setActiveIndex((index + reviews.length) % reviews.length);
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 relative overflow-x-clip">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Google Reviews
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Genuine Client <span className="gradient-text">Feedback</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-6 lg:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="glass rounded-3xl border border-cyan-500/10 p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="text-4xl font-extrabold"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  5.0
                </div>
                <div>
                  <div className="flex gap-1 mb-1" aria-label="5 star rating">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={18}
                        className="text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-400">5 Google reviews</p>
                </div>
              </div>

              <h3
                className="text-2xl sm:text-3xl font-extrabold mb-3 leading-tight"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Verified feedback from Google Business Profile.
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                These reviews are shown manually from the real Google profile so
                the site stays free from paid API dependency while keeping the
                source verifiable.
              </p>
            </div>

            <a
              href={googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cyan-700 transition-colors"
            >
              View all on Google
              <ExternalLink size={15} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="glass rounded-3xl border border-cyan-500/10 p-4 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 mb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                  Review Carousel
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {activeIndex + 1} of {reviews.length}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => goToReview(activeIndex - 1)}
                  className="h-10 w-10 rounded-full border border-cyan-500/20 bg-cyan-500/5 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => goToReview(activeIndex + 1)}
                  className="h-10 w-10 rounded-full border border-cyan-500/20 bg-cyan-500/5 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <a
              href={googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-cyan-500/10 bg-cyan-500/[0.035] p-5 sm:p-6 hover:border-cyan-500/35 transition-all"
            >
              <motion.div
                key={activeReview.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-12 w-12 rounded-full bg-gradient-to-br ${activeReview.avatarStyle} flex items-center justify-center text-sm font-extrabold text-white shadow-lg`}
                    >
                      {activeReview.avatar}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-gray-100">
                        {activeReview.name}
                      </h3>
                      <p className="text-xs text-gray-500">{activeReview.meta}</p>
                    </div>
                  </div>
                  <MessageCircle size={18} className="text-cyan-400 flex-shrink-0" />
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={15}
                        className="text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-gray-500">
                    {activeReview.date}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-gray-300">
                  “{activeReview.text}”
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                  View full review on Google
                  <ExternalLink size={14} />
                </div>
              </motion.div>
            </a>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {reviews.map((review, index) => (
                <button
                  key={review.name}
                  type="button"
                  onClick={() => goToReview(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex
                      ? "w-8 bg-cyan-400"
                      : "w-2.5 bg-cyan-500/25 hover:bg-cyan-500/50"
                  }`}
                  aria-label={`Show review ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
