import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kanban Board",
  description: "A simple, elegant Kanban board",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Browser extensions can add attributes to <html> before React hydrates.
    <html lang="en" className={`${geist.variable} antialiased`} suppressHydrationWarning>
      <body className="bg-canvas font-sans text-navy">{children}</body>
    </html>
  );
}
