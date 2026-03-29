import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

const typeColors: Record<string, string> = {
  life: "bg-blue-100 text-blue-700",
  health: "bg-green-100 text-green-700",
  accident: "bg-amber-100 text-amber-700",
  annuity: "bg-purple-100 text-purple-700",
};

const typeLabels: Record<string, string> = {
  life: "ประกันชีวิต",
  health: "ประกันสุขภาพ",
  accident: "ประกันอุบัติเหตุ",
  annuity: "ประกันบำนาญ",
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="block group">
      <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 h-full">
        {/* Product image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {product.recommended && (
            <span className="absolute top-3 right-3 bg-amber-400 text-amber-900 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
              ⭐ แนะนำ
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-3">
          <span
            className={`inline-block self-start text-xs font-medium px-2.5 py-1 rounded-full ${typeColors[product.type] ?? "bg-gray-100 text-gray-700"}`}
          >
            {typeLabels[product.type] ?? product.type}
          </span>

          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors leading-snug">
            {product.name}
          </h3>

          <p className="text-sm text-gray-600 line-clamp-2 flex-grow">
            {product.description}
          </p>

          {/* Premium & Coverage */}
          <div className="flex justify-between items-end pt-2 border-t border-gray-50">
            <div>
              <p className="text-xs text-gray-500">เบี้ยประกัน/ปี</p>
              <p className="text-xl font-bold text-primary-700">
                ฿{product.premium.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">ทุนประกัน</p>
              <p className="text-sm font-semibold text-gray-700">
                ฿{product.coverage.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
