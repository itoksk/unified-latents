import type { Metadata } from "next";
import { Noto_Sans_JP, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import PageTransition from "@/components/PageTransition";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Unified Latents — AI画像・動画生成の次世代基盤技術",
  description:
    "Google DeepMindが発表した論文「Unified Latents: How to train your latents」の内容を教育者向けにわかりやすく解説。AI画像・動画生成の効率と品質を同時に向上させる新技術。",
  openGraph: {
    title: "Unified Latents — AI画像・動画生成の次世代基盤技術",
    description:
      "Google DeepMindが発表した、AIによる画像・動画生成の効率と品質を同時に向上させる新しい技術。",
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body
        className={`${notoSansJP.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <PageTransition />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
