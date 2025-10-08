import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "우리 결혼합니다 | 초대장",
  description: "모바일 청첩장 템플릿 (Next.js + Tailwind)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
