
import type { Product } from "../types/Product";

const BASE = "https://dummyjson.com";

export interface SearchResult {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export async function searchProducts(query: string, signal?: AbortSignal): Promise<SearchResult> {
  const url = `${BASE}/products/search?q=${encodeURIComponent(query)}&limit=30`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<SearchResult>;
}
