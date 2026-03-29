import type { Metadata } from "next";
import { Sarabun } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import Navbar from "@/components/navbar";

const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sarabun",
});

export const metadata: Metadata = {
  title: {
    default: "Thai Life Insurance — ผลิตภัณฑ์ประกันภัย",
    template: "%s | Thai Life Insurance",
  },
  description:
    "ค้นหาผลิตภัณฑ์ประกันภัยที่เหมาะกับคุณ ทั้งประกันชีวิต สุขภาพ อุบัติเหตุ และบำนาญ",
  keywords: ["ประกันชีวิต", "ประกันสุขภาพ", "Thai Life", "insurance"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={sarabun.variable}>
      <body className={`${sarabun.className} min-h-screen flex flex-col`}>
        <AuthProvider>
          <Navbar />
          <main className="flex-grow bg-gray-50">{children}</main>
          <footer className="bg-primary-900 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <p className="font-bold text-lg">Thai Life Insurance</p>
                  <p className="text-blue-200 text-sm mt-1">
                    คุ้มครองทุกช่วงชีวิต มั่นใจได้กับเรา
                  </p>
                </div>
                <p className="text-sm text-blue-300">
                  © 2024 Thai Life Insurance Co., Ltd. สงวนลิขสิทธิ์
                </p>
              </div>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
