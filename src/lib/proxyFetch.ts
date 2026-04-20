/**
 * Proxy Fetch Utility
 * Uses allorigins.win proxy to bypass CORS restrictions for educational purposes.
 * This is a frontend-only approach suitable for university projects.
 */

const PROXY_BASE = 'https://api.allorigins.win';

/**
 * Fetches a URL through the allorigins CORS proxy.
 * Returns the raw text content of the fetched page.
 * @param url - The target URL to fetch
 * @returns The response text content
 * @throws Error if the fetch fails
 */
export const proxyFetch = async (url: string): Promise<string> => {
  const response = await fetch(
    `${PROXY_BASE}/raw?url=${encodeURIComponent(url)}`
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
  }
  return response.text();
};

/**
 * Fetches URL info (status, headers) through the allorigins proxy.
 * Returns JSON metadata about the target URL.
 * @param url - The target URL to check
 * @returns Object with status_code, content_type, and content_length
 */
export const proxyFetchInfo = async (url: string): Promise<{
  status_code: number;
  content_type: string;
  content_length: number;
}> => {
  const response = await fetch(
    `${PROXY_BASE}/info?url=${encodeURIComponent(url)}`
  );
  if (!response.ok) {
    throw new Error(`Failed to fetch info: ${response.status}`);
  }
  return response.json();
};
