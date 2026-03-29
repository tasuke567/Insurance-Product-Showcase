import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ",
  description: "เข้าสู่ระบบเพื่อดูกรมธรรม์ของคุณ",
};

// LoginForm uses useSearchParams() — must be wrapped in Suspense
export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <span className="text-primary-800 font-bold text-2xl">Thai Life</span>
            <span className="text-gray-400 text-sm ml-1">Insurance</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">เข้าสู่ระบบ</h1>
          <p className="text-gray-500 mt-2 text-sm">
            เพื่อดูกรมธรรม์และจัดการบัญชีของคุณ
          </p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <Suspense
            fallback={
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary-200 border-t-primary-600" />
              </div>
            }
          >
            <LoginForm />
          </Suspense>
        </div>

        {/* Demo credentials hint */}
        <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm text-blue-700">
          <p className="font-medium mb-1">Demo account:</p>
          <p>Email: demo@thailife.com</p>
          <p>Password: password123</p>
        </div>
      </div>
    </div>
  );
}
