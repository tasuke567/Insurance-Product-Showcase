export type ProductType = "life" | "health" | "accident" | "annuity";

export interface User {
  id: number;
  email: string;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  type: ProductType;
  premium: number;
  coverage: number;
  description: string;
  features: string[];
  image: string;
  recommended?: boolean;
}

export interface Policy {
  id: number;
  userId: number;
  productId: number;
  productName: string;
  type: ProductType;
  status: "active" | "expired" | "pending";
  startDate: string;
  endDate: string;
  premium: number;
  coverage: number;
}

export interface Inquiry {
  id?: number;
  name: string;
  email: string;
  phone: string;
  productId: number;
  message: string;
  createdAt?: string;
}

export interface AuthPayload {
  userId: number;
  email: string;
  name: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
