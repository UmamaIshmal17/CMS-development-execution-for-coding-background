const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

/**
 * Fetches published content lists/details from the public CMS endpoints.
 * These routes require no auth and only ever return PUBLISHED items.
 * `revalidate` controls Next.js ISR caching (seconds).
 */
async function apiFetch(path, { revalidate = 60 } = {}) {
  const res = await fetch(`${API_URL}${path}`, { next: { revalidate } });
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error(`API request failed: ${res.status} ${path}`);
  }
  return res.json();
}

export const getBlogPosts = (params = '') => apiFetch(`/blog/public${params}`);
export const getBlogPost = (slug) => apiFetch(`/blog/public/${slug}`);

export const getServices = (params = '') => apiFetch(`/services/public${params}`);
export const getService = (slug) => apiFetch(`/services/public/${slug}`);

export const getCareers = (params = '') => apiFetch(`/careers/public${params}`);
export const getCareer = (slug) => apiFetch(`/careers/public/${slug}`);
