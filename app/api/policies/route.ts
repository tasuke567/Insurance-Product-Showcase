import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { mockPolicies } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("Authorization");
  const token = authHeader?.replace("Bearer ", "");

  if (!token) {
    return NextResponse.json({ message: "กรุณาเข้าสู่ระบบก่อน" }, { status: 401 });
  }

  const payload = await verifyToken(token);
  if (!payload) {
    return NextResponse.json({ message: "Token ไม่ถูกต้องหรือหมดอายุ" }, { status: 401 });
  }

  const userPolicies = mockPolicies.filter((p) => p.userId === payload.userId);
  return NextResponse.json(userPolicies);
}
