"use client";

import { useEffect } from "react";
import Link from "next/link";

// Error Boundary — must be a Client Component
export default function ProductError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[ProductError]", error);
  }, [error]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="text-6xl mb-6">⚠️</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        ไม่สามารถโหลดข้อมูลผลิตภัณฑ์ได้
      </h2>
      <p className="text-gray-500 mb-8 max-w-md mx-auto">{error.message}</p>
      <div className="flex justify-center gap-4">
        <button
          onClick={reset}
          className="bg-primary-600 text-white px-6 py-2.5 rounded-xl hover:bg-primary-700 transition-colors font-medium"
        >
          ลองใหม่อีกครั้ง
        </button>
        <Link
          href="/products"
          className="border border-gray-300 text-gray-700 px-6 py-2.5 rounded-xl hover:bg-gray-50 transition-colors font-medium"
        >
          กลับไปรายการทั้งหมด
        </Link>
      </div>
    </div>
  );
}
