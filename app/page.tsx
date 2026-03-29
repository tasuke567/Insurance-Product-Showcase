import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/product-card";
import { mockProducts } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Thai Life Insurance — คุ้มครองทุกช่วงชีวิต",
  description: "ผลิตภัณฑ์ประกันภัยครบวงจร คุ้มครองทุกช่วงชีวิต เริ่มต้นเพียง 2,000 บาท/ปี",
};

// Statically generated at build time (SSG)
export const dynamic = "force-static";

const stats = [
  { value: "2M+", label: "ผู้เอาประกัน" },
  { value: "60+", label: "ปีที่ให้บริการ" },
  { value: "300+", label: "โรงพยาบาลเครือข่าย" },
  { value: "24/7", label: "บริการลูกค้า" },
];

const reasons = [
  {
    icon: "🏆",
    title: "เชื่อถือได้",
    desc: "ได้รับความไว้วางใจมากกว่า 60 ปี มีผู้เอาประกันกว่า 2 ล้านราย",
  },
  {
    icon: "⚡",
    title: "เคลมรวดเร็ว",
    desc: "ระบบเคลมออนไลน์ 24 ชั่วโมง ได้รับเงินภายใน 3 วันทำการ",
  },
  {
    icon: "💎",
    title: "ราคาคุ้มค่า",
    desc: "เบี้ยประกันเริ่มต้น 2,000 บาท/ปี คุ้มครองครอบคลุมทุกความเสี่ยง",
  },
];

// Show only recommended products on the landing page
const featuredProducts = mockProducts.filter((p) => p.recommended);

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-white/10 text-blue-100 text-sm px-3 py-1 rounded-full mb-6">
                มากกว่า 60 ปีที่คนไทยไว้วางใจ
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                คุ้มครองทุกช่วงชีวิต
                <br />
                <span className="text-blue-200">ด้วยประกันภัยที่ใช่</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                ผลิตภัณฑ์ประกันภัยครบวงจร ทั้งประกันชีวิต สุขภาพ อุบัติเหตุ
                และบำนาญ เลือกแผนที่เหมาะกับไลฟ์สไตล์ของคุณ
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="bg-white text-primary-800 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                >
                  ดูผลิตภัณฑ์ทั้งหมด
                </Link>
                <Link
                  href="/contact"
                  className="border-2 border-white/60 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  ติดต่อสอบถาม
                </Link>
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <Image
                src="https://placehold.co/560x380/1e40af/ffffff?text=Thai+Life+Insurance"
                alt="Thai Life Insurance"
                width={560}
                height={380}
                priority
                className="rounded-2xl shadow-2xl ring-1 ring-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-10 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="py-2">
                <p className="text-3xl font-bold text-primary-700">{stat.value}</p>
                <p className="text-gray-500 mt-1 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              ผลิตภัณฑ์แนะนำ
            </h2>
            <p className="text-gray-500">
              เลือกสรรมาเป็นพิเศษสำหรับคุณ
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/products"
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors"
            >
              ดูผลิตภัณฑ์ทั้งหมด →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            ทำไมต้องเลือก Thai Life?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="text-center p-6 rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-sm transition-all"
              >
                <div className="text-5xl mb-4">{r.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{r.title}</h3>
                <p className="text-gray-600 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
