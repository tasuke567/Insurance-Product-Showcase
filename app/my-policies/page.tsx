"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { fetchPolicies } from "@/lib/api";
import type { Policy } from "@/types";

const statusConfig: Record<
  Policy["status"],
  { label: string; className: string }
> = {
  active: { label: "คุ้มครองอยู่", className: "bg-green-100 text-green-700" },
  expired: { label: "หมดอายุ", className: "bg-gray-100 text-gray-600" },
  pending: { label: "รอดำเนินการ", className: "bg-yellow-100 text-yellow-700" },
};

const typeIcons: Record<string, string> = {
  life: "🛡️",
  health: "🏥",
  accident: "⚡",
  annuity: "🏦",
};

export default function MyPoliciesPage() {
  const { user, token, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Client-side auth guard (middleware handles the server-side redirect)
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login?redirect=/my-policies");
    }
  }, [isLoading, isAuthenticated, router]);

  // Fetch policies once authenticated
  useEffect(() => {
    if (!token) return;
    setIsFetching(true);
    setError(null);
    fetchPolicies(token)
      .then(setPolicies)
      .catch((err: Error) => setError(err.message))
      .finally(() => setIsFetching(false));
  }, [token]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-200 border-t-primary-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">กรมธรรม์ของฉัน</h1>
          <p className="text-gray-500 mt-1">
            สวัสดี, <span className="font-medium text-gray-700">{user?.name}</span>
          </p>
        </div>
        <Link
          href="/products"
          className="bg-primary-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-700 transition-colors"
        >
          + สมัครกรมธรรม์ใหม่
        </Link>
      </div>

      {/* States */}
      {isFetching && (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 animate-pulse">
              <div className="flex gap-4">
                <div className="h-12 w-12 bg-gray-200 rounded-xl flex-shrink-0" />
                <div className="flex-grow space-y-2">
                  <div className="h-5 bg-gray-200 rounded w-1/2" />
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {error && !isFetching && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
          ❌ {error}
        </div>
      )}

      {!isFetching && !error && policies.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">📋</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            ยังไม่มีกรมธรรม์
          </h2>
          <p className="text-gray-500 mb-6">
            เริ่มต้นความคุ้มครองด้วยการสมัครกรมธรรม์แรกของคุณ
          </p>
          <Link
            href="/products"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors"
          >
            ดูผลิตภัณฑ์ประกันภัย
          </Link>
        </div>
      )}

      {!isFetching && !error && policies.length > 0 && (
        <div className="space-y-4">
          {policies.map((policy) => {
            const status = statusConfig[policy.status];
            return (
              <article
                key={policy.id}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="text-3xl p-3 bg-primary-50 rounded-xl flex-shrink-0">
                    {typeIcons[policy.type] ?? "📄"}
                  </div>

                  {/* Details */}
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-lg font-semibold text-gray-900 truncate">
                        {policy.productName}
                      </h2>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.className}`}>
                        {status.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      กรมธรรม์เลขที่ #{String(policy.id).padStart(6, "0")}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-gray-400">เบี้ยประกัน/ปี</p>
                        <p className="text-sm font-semibold text-primary-700">
                          ฿{policy.premium.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">ทุนประกัน</p>
                        <p className="text-sm font-semibold text-gray-700">
                          ฿{policy.coverage.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">วันที่เริ่มต้น</p>
                        <p className="text-sm text-gray-700">{policy.startDate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">วันสิ้นสุด</p>
                        <p className="text-sm text-gray-700">{policy.endDate}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
