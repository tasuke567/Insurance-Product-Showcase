import type { ReactNode } from "react";
import Link from "next/link";

// Nested layout for all /products/* routes
export default function ProductsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-primary-600 transition-colors">
          หน้าแรก
        </Link>
        <span aria-hidden>/</span>
        <span className="text-gray-900 font-medium">ผลิตภัณฑ์ประกันภัย</span>
      </nav>
      {children}
    </div>
  );
}
