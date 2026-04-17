import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Aswin Ashok | MERN Stack Developer",
  description: "Elite portfolio of Aswin Ashok, a MERN Stack Developer specializing in interactive UIs and high-performance web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} min-h-screen bg-background`}>
      <body className="min-h-screen text-white bg-background antialiased selection:bg-purple-500/30 selection:text-purple-200">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
