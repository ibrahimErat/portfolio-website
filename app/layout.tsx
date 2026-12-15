import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { profile } from "@/lib/content";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: `${profile.name}, portfolio`,
  description: `${profile.role}. ${profile.intro}`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${bricolage.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
