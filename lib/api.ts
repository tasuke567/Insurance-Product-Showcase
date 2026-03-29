import type { Product, Policy } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/api/products`, { cache: "no-store" });
  if (!res.ok) throw new Error("ไม่สามารถโหลดรายการผลิตภัณฑ์ได้");
  return res.json();
}

export async function fetchProduct(id: string): Promise<Product> {
  const res = await fetch(`${BASE_URL}/api/products/${id}`, {
    next: { revalidate: 3600 }, // ISR: revalidate every hour
  });
  if (!res.ok) throw new Error("ไม่พบผลิตภัณฑ์ที่ต้องการ");
  return res.json();
}

export async function fetchPolicies(token: string): Promise<Policy[]> {
  const res = await fetch(`${BASE_URL}/api/policies`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("ไม่สามารถโหลดกรมธรรม์ได้");
  return res.json();
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ token: string; user: { id: number; email: string; name: string } }> {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message ?? "เข้าสู่ระบบไม่สำเร็จ");
  }
  return res.json();
}
