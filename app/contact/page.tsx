import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import { mockProducts } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "ติดต่อสอบถาม",
  description: "ส่งคำถามหรือข้อสงสัยเกี่ยวกับผลิตภัณฑ์ประกันภัย เจ้าหน้าที่ตอบกลับภายใน 24 ชั่วโมง",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ productId?: string }>;
}) {
  const { productId } = await searchParams;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">ติดต่อสอบถาม</h1>
        <p className="text-gray-500">
          กรอกข้อมูลด้านล่าง เจ้าหน้าที่จะติดต่อกลับภายใน 24 ชั่วโมง
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        {/* ContactForm is a Client Component that calls the Server Action */}
        <ContactForm
          products={mockProducts}
          defaultProductId={productId ? Number(productId) : undefined}
        />
      </div>

      {/* Contact Info */}
      <div className="mt-8 grid sm:grid-cols-3 gap-4 text-center">
        {[
          { icon: "📞", label: "โทรศัพท์", value: "02-247-0247" },
          { icon: "📧", label: "อีเมล", value: "info@thailife.com" },
          { icon: "🕐", label: "เวลาทำการ", value: "จ-ศ 8:30-17:30" },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-xl p-4 border border-gray-100">
            <div className="text-2xl mb-2">{item.icon}</div>
            <p className="text-xs text-gray-500 mb-1">{item.label}</p>
            <p className="text-sm font-medium text-gray-900">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
