/**
 * URL Utility Functions
 * Provides URL normalization and validation for all security tools.
 * Used across Security Headers Analyzer, Web Tools, and Scanner pages.
 */

/**
 * Normalizes user input into a proper URL with https:// scheme.
 * Handles inputs like "example.com", "www.google.com", "http://site.org"
 * @param input - Raw user input string
 * @returns Normalized URL string or null if invalid
 */
export const normalizeUrl = (input: string): string | null => {
  let trimmed = input.trim();
  if (!trimmed) return null;

  // Remove leading/trailing quotes or angle brackets
  trimmed = trimmed.replace(/^["'<]+|["'>]+$/g, '');

  // Add https:// scheme if missing
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = 'https://' + trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    // Only allow http and https protocols
    if (!['http:', 'https:'].includes(parsed.protocol)) return null;
    // Basic domain validation - must have at least one dot and valid TLD
    if (!/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(parsed.hostname)) return null;
    return parsed.href;
  } catch {
    return null;
  }
};

/**
 * Extracts the hostname from a URL string.
 * @param url - A valid URL string
 * @returns The hostname portion of the URL
 */
export const getHostname = (url: string): string => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

/**
 * Checks if a URL uses HTTPS protocol.
 * @param url - A valid URL string
 * @returns true if the URL uses https://
 */
export const isHttps = (url: string): boolean => {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
};
