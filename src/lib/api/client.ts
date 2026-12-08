"use client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message);
    this.name = "ApiError";
  }
}

export function isApiConfigured() { return Boolean(API_BASE_URL); }

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_BASE_URL) throw new ApiError("The API is not configured. Set NEXT_PUBLIC_API_BASE_URL.");
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/api/v1${path}`, {
      ...init,
      credentials: "include",
      headers: { accept: "application/json", ...(init.body ? { "content-type": "application/json" } : {}), ...init.headers },
    });
  } catch {
    throw new ApiError("Could not connect to StudyMate. Please try again.");
  }
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { message?: string | string[] } | null;
    const message = Array.isArray(payload?.message) ? payload.message.join(" ") : payload?.message;
    throw new ApiError(message || "Your request could not be completed.", response.status);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export type SafeUser = { id: string; name: string; email: string };
type ApiUser = { id: string; name?: string; firstName?: string; lastName?: string; email: string };
type UserResponse = ApiUser | { data: ApiUser } | { user: ApiUser };
function unwrapUser(response: UserResponse): SafeUser {
  const user = "data" in response ? response.data : "user" in response ? response.user : response;
  return { id: user.id, email: user.email, name: user.name?.trim() || [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email };
}

export async function login(email: string, password: string) {
  return unwrapUser(await request<UserResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }));
}

export async function register(firstName: string, lastName: string, email: string, password: string) {
  return unwrapUser(await request<UserResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ firstName: firstName.trim(), lastName: lastName.trim(), email, password }),
  }));
}

export async function currentUser() {
  return unwrapUser(await request<UserResponse>("/auth/me"));
}

export async function logout() {
  return request<void>("/auth/logout", { method: "POST" });
}

export async function requestPasswordReset(email: string) {
  return request<void>("/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
}

export async function submitContactEnquiry(payload: { name: string; email: string; topic: string; message: string }) {
  return request<void>("/contact-enquiries", { method: "POST", body: JSON.stringify(payload) });
}
