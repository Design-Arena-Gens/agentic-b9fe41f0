import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { MotionRoot } from "../components/motion-root";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["600", "700"]
});

export const metadata: Metadata = {
  title: "Murad Khan — IT Solutions Expert & Full-Stack Developer",
  description:
    "Futuristic portfolio for Murad Khan, an IT solutions architect, full-stack developer, and automation engineer delivering intelligent systems from Karachi, Pakistan.",
  metadataBase: new URL("https://agentic-b9fe41f0.vercel.app"),
  openGraph: {
    title: "Murad Khan — Building Smarter Systems for the Digital Age",
    description:
      "Explore Murad Khan's work in web systems, automation, networking, and AI-driven solutions.",
    url: "https://agentic-b9fe41f0.vercel.app",
    siteName: "Murad Khan Portfolio",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Murad Khan — Building Smarter Systems for the Digital Age"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Murad Khan — Building Smarter Systems for the Digital Age",
    description:
      "IT solutions expert and developer specializing in modern web systems, automation, and on-demand AI integration.",
    site: "@murad.tech",
    creator: "@murad.tech",
    images: ["/og-cover.png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
