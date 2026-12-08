import "server-only";
import { cache } from "react";
import { destinations as demoDestinations, faqs as demoFaqs, programs as demoPrograms, scholarships as demoScholarships, universities as demoUniversities } from "@/data";
import type { University } from "@/types";

const API_BASE_URL = process.env.API_BASE_URL?.replace(/\/+$/, "");
const REVALIDATE_SECONDS = 300;
const USE_DEMO_FALLBACK = process.env.API_DEMO_FALLBACK !== "false";
const warnedFallbacks = new Set<string>();

type ApiList<T> = T[] | { data: T[]; meta?: { total: number; page: number; pageSize: number; pageCount: number } };

function warnFallback(path: string, reason: string) {
  const route = path.split("?")[0];
  const key = `${route}:${reason}`;
  if (warnedFallbacks.has(key)) return;
  warnedFallbacks.add(key);
  console.warn(`[StudyMate] ${route} ${reason}; using bundled demo data. Set API_DEMO_FALLBACK=false to disable the fallback.`);
}

async function get<T>(path: string, fallback: T): Promise<T> {
  if (!API_BASE_URL) return fallback;
  const response = await fetch(`${API_BASE_URL}/api/v1${path}`, {
    headers: { accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS, tags: [`api:${path.split("?")[0]}`] },
  });
  // Keep the site usable while optional catalog modules are being added to NestJS.
  // Set API_DEMO_FALLBACK=false once every production endpoint is implemented.
  if (response.status === 404 && USE_DEMO_FALLBACK) {
    warnFallback(path, "is not registered in the API yet");
    return fallback;
  }
  if (response.status === 404 && fallback === null) return fallback;
  if (!response.ok) throw new Error(`StudyMate API returned ${response.status} for ${path}`);
  return response.json() as Promise<T>;
}

function rows<T>(value: ApiList<T>): T[] {
  return Array.isArray(value) ? value : value.data;
}

async function getList<T>(path: string, fallback: T[]): Promise<T[]> {
  const result = rows(await get<ApiList<T>>(path, fallback));
  if (result.length === 0 && USE_DEMO_FALLBACK && fallback.length > 0) {
    warnFallback(path, "returned no records");
    return fallback;
  }
  return result;
}

export const getUniversities = cache(async () => getList("/universities?page=1&pageSize=100", demoUniversities));
export const getUniversity = cache(async (slug: string) => {
  const result = await get<University | { data: University } | null>(`/universities/${encodeURIComponent(slug)}`, demoUniversities.find(item => item.slug === slug) ?? null);
  return result && "data" in result ? result.data : result;
});
export const getPrograms = cache(async () => getList("/programs?page=1&pageSize=100", demoPrograms));
export const getDestinations = cache(async () => getList("/destinations", demoDestinations));
export const getScholarships = cache(async () => getList("/scholarships?page=1&pageSize=100", demoScholarships));
export const getFaqs = cache(async () => getList("/faqs", demoFaqs));
export function hasApiBaseUrl() { return Boolean(API_BASE_URL); }
