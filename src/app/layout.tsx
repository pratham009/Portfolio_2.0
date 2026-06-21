import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono.ttf",
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: "100 800",
});

export const metadata: Metadata = {
  title: "Pratham Vichare — Backend Software Engineer",
  description:
    "Pratham Vichare is a backend software engineer with an M.Eng, building APIs and infrastructure that stay reliable. Based in Canada and open to opportunities nationwide.",
  keywords: [
    "Pratham Vichare",
    "Backend Engineer",
    "Software Engineer Canada",
    "ASP.NET Core",
    "Node.js",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-void text-text font-sans">
        {children}
      </body>
    </html>
  );
}
