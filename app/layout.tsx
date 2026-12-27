import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "시호.gg — VALORANT Intelligence",
  description: "전적부터 플레이 분석까지, 나의 발로란트를 읽다."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="ko"><body>{children}</body></html>;
}
