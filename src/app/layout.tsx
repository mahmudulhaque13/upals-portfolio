import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Mesbah Ghalib | Full Stack Developer (MERN), WordPress & AI Automation Expert",
  description:
    "Mesbah Ghalib builds fast, responsive web applications and business websites with React, MERN stack, WordPress, WooCommerce, Elementor Pro, and AI automation.",
  keywords:
    "Mesbah Ghalib, Full Stack Developer MERN, React Developer, WordPress Expert, WooCommerce Expert, Elementor Pro Expert, AI Automation Expert, Bangladesh",
  authors: [{ name: "Mesbah Ghalib" }],
  openGraph: {
    title: "Mesbah Ghalib | Full Stack Developer (MERN)",
    description:
      "React, MERN, WordPress, WooCommerce, Elementor Pro, and AI automation specialist.",
    url: "https://mesbahghalib.me",
    siteName: "Mesbah Ghalib Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mesbah Ghalib | Full Stack Developer (MERN)",
    description:
      "React, MERN, WordPress, WooCommerce, Elementor Pro, and AI automation specialist.",
  },
};

const extensionAttributeCleanup = `
(() => {
  const clean = () => {
    document.querySelectorAll('[bis_skin_checked]').forEach((element) => {
      element.removeAttribute('bis_skin_checked');
    });
  };

  clean();

  const observer = new MutationObserver(clean);
  observer.observe(document.documentElement, {
    attributes: true,
    childList: true,
    subtree: true,
    attributeFilter: ['bis_skin_checked'],
  });

  window.addEventListener('load', () => {
    setTimeout(() => observer.disconnect(), 3000);
  }, { once: true });
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Script
          id="extension-attribute-cleanup"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: extensionAttributeCleanup }}
        />
        {children}
      </body>
    </html>
  );
}
