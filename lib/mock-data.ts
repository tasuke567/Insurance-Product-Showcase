import type { User, Product, Policy, Inquiry } from "@/types";

export const mockUsers: User[] = [
  { id: 1, email: "demo@thailife.com", name: "สมชาย ใจดี" },
  { id: 2, email: "jane@example.com", name: "สมหญิง รักษ์ดี" },
];

export const mockPasswords: Record<string, string> = {
  "demo@thailife.com": "password123",
  "jane@example.com": "password123",
};

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "ประกันชีวิต สุขใจ 20",
    type: "life",
    premium: 5_000,
    coverage: 1_000_000,
    description:
      "ประกันชีวิตแบบสะสมทรัพย์ คุ้มครองชีวิต 20 ปี พร้อมรับเงินคืนทุกปี เหมาะสำหรับผู้ที่ต้องการความคุ้มครองระยะยาวพร้อมออมเงิน",
    features: [
      "คุ้มครองชีวิต 1,000,000 บาท",
      "รับเงินคืน 2% ของทุนประกันทุกปี",
      "ครบกำหนด 20 ปี รับเงินก้อน 100% ของทุนประกัน",
      "ลดหย่อนภาษีได้สูงสุด 100,000 บาท/ปี",
    ],
    image: "https://placehold.co/600x400/1e40af/ffffff?text=Life+Insurance",
    recommended: true,
  },
  {
    id: 2,
    name: "ประกันสุขภาพ เบิกจ่ายตรง",
    type: "health",
    premium: 8_000,
    coverage: 500_000,
    description:
      "ประกันสุขภาพแบบเบิกจ่ายตรงกับโรงพยาบาลในเครือข่ายกว่า 300 แห่งทั่วประเทศ ไม่ต้องสำรองจ่าย",
    features: [
      "วงเงินค่ารักษาผู้ป่วยใน 500,000 บาท/ปี",
      "เบิกจ่ายตรงโรงพยาบาลในเครือข่าย 300+ แห่ง",
      "คุ้มครองโรคร้ายแรง 40 โรค",
      "ค่าห้องและอาหาร 4,000 บาท/วัน สูงสุด 365 วัน",
    ],
    image: "https://placehold.co/600x400/059669/ffffff?text=Health+Insurance",
  },
  {
    id: 3,
    name: "ประกันอุบัติเหตุ PA Shield",
    type: "accident",
    premium: 2_000,
    coverage: 300_000,
    description:
      "ประกันอุบัติเหตุส่วนบุคคล คุ้มครองรอบด้านทั้งเสียชีวิต ทุพพลภาพ และค่ารักษาพยาบาลจากอุบัติเหตุ",
    features: [
      "เสียชีวิตจากอุบัติเหตุ 300,000 บาท",
      "ทุพพลภาพถาวรสิ้นเชิง 300,000 บาท",
      "ค่ารักษาพยาบาลจากอุบัติเหตุ 30,000 บาท/ครั้ง",
      "เบี้ยประกันเริ่มต้นเพียง 2,000 บาท/ปี",
    ],
    image: "https://placehold.co/600x400/d97706/ffffff?text=Accident+Insurance",
  },
  {
    id: 4,
    name: "ประกันชีวิตบำนาญ สุขสันต์",
    type: "annuity",
    premium: 15_000,
    coverage: 3_000_000,
    description:
      "วางแผนเกษียณอายุด้วยประกันบำนาญ รับเงินรายเดือนหลังเกษียณตลอดชีวิต มั่นคงไม่ต้องกังวล",
    features: [
      "รับเงินบำนาญ 30,000 บาท/เดือน ตลอดชีวิต",
      "คุ้มครองชีวิตระหว่างสะสมเงิน",
      "ลดหย่อนภาษีได้สูงสุด 300,000 บาท/ปี",
      "มีเงินคืนแก่ผู้รับผลประโยชน์หากเสียชีวิตก่อนรับบำนาญครบ",
    ],
    image: "https://placehold.co/600x400/7c3aed/ffffff?text=Annuity+Insurance",
    recommended: true,
  },
];

export const mockPolicies: Policy[] = [
  {
    id: 1,
    userId: 1,
    productId: 1,
    productName: "ประกันชีวิต สุขใจ 20",
    type: "life",
    status: "active",
    startDate: "2025-01-01",
    endDate: "2045-01-01",
    premium: 5_000,
    coverage: 1_000_000,
  },
  {
    id: 2,
    userId: 1,
    productId: 2,
    productName: "ประกันสุขภาพ เบิกจ่ายตรง",
    type: "health",
    status: "active",
    startDate: "2024-06-01",
    endDate: "2025-06-01",
    premium: 8_000,
    coverage: 500_000,
  },
];

// In-memory store for inquiries (resets on server restart — fine for demo)
export const mockInquiries: Inquiry[] = [];
