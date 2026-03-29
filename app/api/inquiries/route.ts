import { NextRequest, NextResponse } from "next/server";
import { mockInquiries } from "@/lib/mock-data";
import type { Inquiry } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const inquiry: Inquiry = {
      ...body,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };

    mockInquiries.push(inquiry);

    return NextResponse.json(
      { message: "ส่งข้อมูลสำเร็จ", data: inquiry },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ message: "เกิดข้อผิดพลาดบนเซิร์ฟเวอร์" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(mockInquiries);
}
