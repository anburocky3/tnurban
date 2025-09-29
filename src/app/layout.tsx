import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "TNUrban API - (Unofficial)",
  description: "Get municipalities and wards from TNUrban API - (Unofficial)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable}  antialiased min-h-screen bg-gradient-to-tr from-blue-300 to-blue-800 text-white`}
      >
        {children}
      </body>
    </html>
  );
}
