import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mayx — We Build Digital Realities",
  description:
    "Mayx is a premier technology collective crafting AI ecosystems, immersive 3D web experiences, enterprise cybersecurity, and cloud architecture.",
  keywords: [
    "Mayx",
    "digital agency",
    "AI solutions",
    "web development",
    "3D web experiences",
    "cybersecurity",
    "cloud architecture",
    "immersive web",
  ],
  openGraph: {
    title: "Mayx — We Build Digital Realities",
    description:
      "Premier technology collective for AI, immersive 3D web, cybersecurity, and cloud.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#050505] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
