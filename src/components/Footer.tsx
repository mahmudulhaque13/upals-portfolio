"use client";

import Image from "next/image";
import { Mail, ArrowUpRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    icon: GithubIcon,
    href: "https://github.com/CreativeGhalib",
    label: "GitHub",
    bg: "#24292f",
    hoverBg: "#30363d",
  },
  {
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/mesbahghalib/",
    label: "LinkedIn",
    bg: "#0077b5",
    hoverBg: "#005e8e",
  },
  {
    icon: Mail,
    href: "mailto:mesbah.ghalib@gmail.com",
    label: "Email",
    bg: "#0891b2",
    hoverBg: "#0e7490",
  },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer-root relative mt-0">
      {/* gradient top line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

      {/* main body */}
      <div className="footer-body py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

            {/* Brand â€” 5 cols */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/logo-padded.png"
                  alt="Logo"
                  width={44}
                  height={44}
                  className="footer-logo object-contain"
                />
                <span
                  className="font-extrabold text-xl gradient-text"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  Mesbah Ghalib
                </span>
              </div>
              <p className="footer-desc text-sm leading-relaxed mb-6 max-w-xs">
                Full Stack Developer (MERN), WordPress, WooCommerce,
                Elementor Pro, and AI Automation Expert building fast,
                user-focused web experiences.
              </p>

              {/* Social Icons */}
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label, bg }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    className="footer-social-icon group flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:scale-110 hover:shadow-lg"
                    style={{ backgroundColor: bg }}
                  >
                    <Icon size={18} color="#ffffff" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links â€” 3 cols */}
            <div className="md:col-span-3">
              <h4
                className="footer-heading text-xs font-bold uppercase tracking-widest mb-5"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Quick Links
              </h4>
              <ul className="space-y-2.5 list-none">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                      className="footer-link group flex items-center gap-1.5 text-sm transition-colors duration-150"
                    >
                      <span className="w-1 h-1 rounded-full bg-cyan-500/50 group-hover:bg-cyan-400 transition-colors" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact â€” 4 cols */}
            <div className="md:col-span-4">
              <h4
                className="footer-heading text-xs font-bold uppercase tracking-widest mb-5"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Get In Touch
              </h4>
              <div className="space-y-3 mb-6">
                <a
                  href="mailto:mesbah.ghalib@gmail.com"
                  className="footer-contact-item flex items-center gap-3 text-sm transition-colors group"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500/20 transition-colors">
                    <Mail size={14} className="text-cyan-400" />
                  </span>
                  mesbah.ghalib@gmail.com
                </a>
                <a
                  href="/MesbahghalibCV.pdf"
                  download
                  className="footer-contact-item flex items-center gap-3 text-sm transition-colors group"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500/20 transition-colors">
                    <Download size={14} className="text-cyan-400" />
                  </span>
                  Download CV
                </a>
              </div>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/25"
              >
                Hire Me <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="footer-bottom-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="footer-copy text-xs">
            © {new Date().getFullYear()} Mesbah Ghalib. All rights reserved.
          </p>
          <p className="footer-copy text-xs">
            Bangladesh · Full Stack Developer (MERN)
          </p>
        </div>
      </div>
    </footer>
  );
}
