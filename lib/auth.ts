import { SignJWT, jwtVerify } from "jose";
import type { AuthPayload } from "@/types";

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "insurance-showcase-secret-key-2024"
);

export async function signToken(payload: AuthPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(SECRET_KEY);
}

export async function verifyToken(token: string): Promise<AuthPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload as unknown as AuthPayload;
  } catch {
    return null;
  }
}
