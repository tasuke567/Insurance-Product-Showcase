import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mockProducts } from "@/lib/mock-data";

// ISR: regenerate this page at most once per hour
export const revalidate = 3600;

// SSG: pre-render a page for every product at build time
export async function generateStaticParams() {
  return mockProducts.map((product) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === Number(id));
  if (!product) return { title: "ไม่พบผลิตภัณฑ์" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | Thai Life Insurance`,
      description: product.description,
      images: [{ url: product.image, width: 600, height: 400, alt: product.name }],
    },
  };
}

const typeLabels: Record<string, string> = {
  life: "ประกันชีวิต",
  health: "ประกันสุขภาพ",
  accident: "ประกันอุบัติเหตุ",
  annuity: "ประกันบำนาญ",
};

const typeColors: Record<string, string> = {
  life: "bg-blue-100 text-blue-700",
  health: "bg-green-100 text-green-700",
  accident: "bg-amber-100 text-amber-700",
  annuity: "bg-purple-100 text-purple-700",
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === Number(id));

  if (!product) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-primary-600">หน้าแรก</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary-600">ผลิตภัณฑ์</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image */}
        <div>
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {product.recommended && (
            <div className="mt-4 inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-2 rounded-xl text-sm font-medium">
              ⭐ ผลิตภัณฑ์แนะนำสำหรับคุณ
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${typeColors[product.type] ?? "bg-gray-100 text-gray-700"}`}
          >
            {typeLabels[product.type] ?? product.type}
          </span>

          <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
            {product.name}
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Premium & Coverage */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-primary-50 border border-primary-100 rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-1">เบี้ยประกัน/ปี</p>
              <p className="text-2xl font-bold text-primary-700">
                ฿{product.premium.toLocaleString()}
              </p>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-1">ทุนประกันสูงสุด</p>
              <p className="text-2xl font-bold text-green-700">
                ฿{product.coverage.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              ความคุ้มครองหลัก
            </h2>
            <ul className="space-y-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href={`/contact?productId=${product.id}`}
              className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold text-center hover:bg-primary-700 transition-colors"
            >
              สอบถามเพิ่มเติม
            </Link>
            <Link
              href="/login"
              className="flex-1 border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-xl font-semibold text-center hover:bg-primary-50 transition-colors"
            >
              สมัครกรมธรรม์
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
