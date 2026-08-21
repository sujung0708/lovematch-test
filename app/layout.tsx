import type { Metadata } from "next";
import "./globals.css";

const siteOrigin = process.env.SITE_ORIGIN;
const socialImage = siteOrigin ? `${siteOrigin.replace(/\/$/, "")}/og.png` : undefined;

export const metadata: Metadata = {
  title: "TYPE MATCH 16 | MBTI 맞춤 이상형 테스트",
  description: "내 MBTI와 7가지 연애 상황을 분석해 16개 유형 중 맞춤 이상형을 추천합니다.",
  openGraph: {
    title: "TYPE MATCH 16",
    description: "내 MBTI와 7가지 연애 상황으로 찾는 맞춤 이상형",
    type: "website",
    images: socialImage ? [{ url: socialImage, width: 1200, height: 630, alt: "TYPE MATCH 16" }] : [],
  },
  twitter: {
    card: "summary_large_image",
    title: "TYPE MATCH 16",
    description: "내 MBTI와 7가지 연애 상황으로 찾는 맞춤 이상형",
    images: socialImage ? [socialImage] : [],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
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
