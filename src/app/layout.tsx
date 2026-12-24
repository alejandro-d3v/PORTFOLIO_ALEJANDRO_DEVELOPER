import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { withBasePath } from "@/lib/base-path";

import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alejandro Carvajal's Portfolio",
  description: "Modern and minimalist portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href={withBasePath("/assets/favicon/favicon-96x96.png")} sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href={withBasePath("/assets/favicon/favicon.svg")} />
        <link rel="shortcut icon" href={withBasePath("/assets/favicon/favicon.ico")} />
        <link rel="apple-touch-icon" sizes="180x180" href={withBasePath("/assets/favicon/apple-touch-icon.png")} />
        <meta name="apple-mobile-web-app-title" content="alejandrocarvajal.dev" />
        <link rel="manifest" href={withBasePath("/assets/favicon/site.webmanifest")} />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
