import type { Metadata } from "next";
import ProductCard from "@/components/product-card";
import { mockProducts } from "@/lib/mock-data";
import type { ProductType } from "@/types";

export const metadata: Metadata = {
  title: "ผลิตภัณฑ์ประกันภัย",
  description:
    "เลือกแผนประกันภัยที่เหมาะกับคุณ ทั้งประกันชีวิต สุขภาพ อุบัติเหตุ และบำนาญ",
};

// Server Component — data fetched on server, no "use client" needed
// In production this would call an external API; for demo we use mock data directly
async function getProducts() {
  return mockProducts;
}

const categoryFilters: { key: ProductType | "all"; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "life", label: "ประกันชีวิต" },
  { key: "health", label: "ประกันสุขภาพ" },
  { key: "accident", label: "ประกันอุบัติเหตุ" },
  { key: "annuity", label: "ประกันบำนาญ" },
];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const products = await getProducts();

  const filtered =
    !type || type === "all"
      ? products
      : products.filter((p) => p.type === type);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          ผลิตภัณฑ์ประกันภัย
        </h1>
        <p className="text-gray-500">
          เลือกแผนประกันภัยที่เหมาะกับคุณและครอบครัว ({products.length} รายการ)
        </p>
      </div>

      {/* Category Filter — URL-based, works without JS */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categoryFilters.map((cat) => {
          const isActive = (!type && cat.key === "all") || type === cat.key;
          return (
            <a
              key={cat.key}
              href={cat.key === "all" ? "/products" : `/products?type=${cat.key}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary-600 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600"
              }`}
            >
              {cat.label}
              {cat.key !== "all" && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({products.filter((p) => p.type === cat.key).length})
                </span>
              )}
            </a>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          ไม่พบผลิตภัณฑ์ในหมวดหมู่นี้
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
