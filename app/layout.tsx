
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "시호.gg | VALORANT Intelligence",
  description: "한국 서버 발로란트 전적 검색 및 플레이 분석 플랫폼",
  applicationName: "시호.gg",
  keywords: [
    "발로란트",
    "발로란트 전적검색",
    "VALORANT",
    "시호.gg",
    "전적 분석",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
