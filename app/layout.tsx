import type { Metadata } from "next";
import { VentureSignature } from "@/components/VentureSignature";
import "./globals.css";
import { MotionBoot } from "@/components/motion/MotionBoot";

export const metadata: Metadata = {
  metadataBase: new URL("https://evalforge.noaerth.com"),
  icons: {
    icon: [
      { url: "/favicon.ico?v=2" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2" }],
  },
  manifest: "/site.webmanifest?v=2",
  title: "EvalForge — Human-in-the-loop model evaluation",
  description: "Compare evaluator, skeptic, and judge drafts, then approve the result yourself. Developer preview.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="premium-motion">
      <body>
        <MotionBoot />{children}
        <VentureSignature tone="dark" variant="finance" />
      </body>
    </html>
  );
}
