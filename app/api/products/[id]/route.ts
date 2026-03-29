import { NextRequest, NextResponse } from "next/server";
import { mockProducts } from "@/lib/mock-data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === Number(id));

  if (!product) {
    return NextResponse.json({ message: "ไม่พบผลิตภัณฑ์" }, { status: 404 });
  }

  return NextResponse.json(product);
}
