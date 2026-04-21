import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skill System Report",
  description: "Profile management, strict AI report ingestion, and report-card rendering in one package.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

