// The marker contains no identity and grants no application access.
export const AUDIENCE_COOKIE = '__Secure-nr-audience=off';

const HOSTS = new Set(['nimishraote.com', 'www.nimishraote.com', 'nimishraote-site.vercel.app']);

export function audienceAllowed() {
  return typeof window !== 'undefined' && process.env.NODE_ENV === 'production' &&
    location.protocol === 'https:' && HOSTS.has(location.hostname) &&
    !document.cookie.split(';').some(value => value.trim() === AUDIENCE_COOKIE) &&
    !navigator.webdriver && !/bot|crawler|spider|headless|playwright|lighthouse/i.test(navigator.userAgent);
}
