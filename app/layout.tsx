import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CampusHub — BS CSE, IIT Patna",
  description: "Resources, doubts, chat, and tasks — all in one place for your batch.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
