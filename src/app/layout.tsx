import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NPSF Adjudication War Gaming System",
  description:
    "Interactive multi-domain war game adjudication demo — Operation Pacific Shield",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-navy-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
