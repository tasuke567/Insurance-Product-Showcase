"use server";

import { mockInquiries } from "@/lib/mock-data";

export type InquiryFormState = {
  success: boolean;
  message: string;
} | null;

export async function submitInquiry(
  _prevState: InquiryFormState,
  formData: FormData
): Promise<InquiryFormState> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();
  const productId = Number(formData.get("productId") ?? 0);

  if (!name || !email || !phone || !message) {
    return { success: false, message: "กรุณากรอกข้อมูลให้ครบถ้วน" };
  }

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  mockInquiries.push({
    id: Date.now(),
    name,
    email,
    phone,
    productId,
    message,
    createdAt: new Date().toISOString(),
  });

  return {
    success: true,
    message: "ส่งข้อมูลสำเร็จ! เจ้าหน้าที่จะติดต่อกลับภายใน 24 ชั่วโมง",
  };
}
