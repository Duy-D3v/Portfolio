import type { Metadata, Viewport } from "next";
import {
  Be_Vietnam_Pro,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://portfolio.duydev.cloud";
const TITLE =
  "Đặng Hoàng Anh Duy — AI Systems & Agent Engineer | portfolio.duydev.cloud";
const DESCRIPTION =
  "3D Spatial Portfolio của Đặng Hoàng Anh Duy — Sinh viên CNTT UIT (GPA 8.35/10), xây dựng sản phẩm AI thực chiến, on-device ONNX bảo mật dữ liệu, AI Vision và hệ thống Multi-Agent cho đội ngũ AI Healthcare & Applied AI.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Đặng Hoàng Anh Duy",
  },
  description: DESCRIPTION,
  keywords: [
    "Đặng Hoàng Anh Duy",
    "DuyDev",
    "portfolio.duydev.cloud",
    "AI Systems Engineer",
    "AI Agent Engineer",
    "ONNX Runtime Web",
    "AI Vision",
    "AI Healthcare",
    "UIT VNU-HCM",
    "Next.js",
  ],
  authors: [{ name: "Đặng Hoàng Anh Duy", url: SITE_URL }],
  creator: "Đặng Hoàng Anh Duy",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "portfolio.duydev.cloud",
    title: TITLE,
    description: DESCRIPTION,
    locale: "vi_VN",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#eef2f8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${plusJakarta.variable} ${beVietnam.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen antialiased selection:bg-[#2563eb]/15 selection:text-[#0f172a]">
        {children}
      </body>
    </html>
  );
}
