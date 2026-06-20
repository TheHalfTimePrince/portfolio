import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";

import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/footer";

const sfui = localFont({
  src: "./fonts/SFUIText-Regular.ttf",
  variable: "--font-sfui",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ziggy Baker — Forward-Deployed Engineer",
  description:
    "Ziggy Baker — Forward-Deployed Engineer working at the seam of applied AI and shipped product.",
  keywords: [
    "Forward-Deployed Engineer",
    "Applied AI",
    "Next.js",
    "React",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Ziggy Baker" }],
  creator: "Ziggy Baker",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.ziggybaker.com",
    siteName: "Ziggy Baker",
    title: "Ziggy Baker — Forward-Deployed Engineer",
    description:
      "Forward-Deployed Engineer building production multimodal AI systems, agentic workflows, and the evaluation harnesses that keep them reliable.",
    images: [
      {
        url: "https://www.ziggybaker.com/hero.png",
        width: 1200,
        height: 630,
        alt: "Ziggy Baker — Forward-Deployed Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ziggy Baker — Forward-Deployed Engineer",
    description:
      "Forward-Deployed Engineer building production multimodal AI systems, agentic workflows, and the evaluation harnesses that keep them reliable.",
    images: ["https://www.ziggybaker.com/hero.png"],
    creator: "@ziggybaker",
  },
  icons: {
    icon: "./favicon2.png",
    shortcut: "./favicon2.png",
    apple: "./favicon2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <body
        className={`${sfui.variable} relative antialiased min-w-screen min-h-screen flex-col w-full flex items-center`}
      >
        <ThemeProvider
          attribute="class"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
