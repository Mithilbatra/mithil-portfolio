import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/lib/data";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const title = `${PROFILE.name} — Engineering Log`;
const description =
  "Mithil Batra — Software Engineer. Final-year CSE at NIT Delhi, SWE intern at HSBC in 2026. Case studies of the projects I've built: how each one works, the hard part and its limits.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.site),
  title,
  description,
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: `${PROFILE.name} — Engineering Log`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#07090d" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* set the theme before first paint: saved choice, else the OS setting */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
