/**
 * api/_igdbToken.js
 *
 * Internal helper — NOT a public Vercel route (prefixed with _).
 * Fetches a Twitch OAuth bearer token using client_credentials grant,
 * caches it in module-level memory with an expiry check so we
 * don't mint a new token on every request.
 *
 * Usage:
 *   import { getIgdbToken } from './_igdbToken.js';
 */

const TWITCH_TOKEN_URL = 'https://id.twitch.tv/oauth2/token';

/** Module-level in-memory cache (survives across requests in the same lambda instance) */
let _cachedToken = null;
let _tokenExpiresAt = 0; // Unix ms

/**
 * Returns a valid IGDB bearer token, refreshing it when it's expired or missing, or when forceRefresh is true.
 * @param {boolean} [forceRefresh=false]
 * @returns {Promise<{ access_token: string }>}
 */
export async function getIgdbToken(forceRefresh = false) {
  const now = Date.now();
  // Refresh 60 seconds before actual expiry as safety buffer
  if (!forceRefresh && _cachedToken && now < _tokenExpiresAt - 60_000) {
    return { access_token: _cachedToken };
  }

  const clientId = process.env.IGDB_CLIENT_ID;
  const clientSecret = process.env.IGDB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error(
      'IGDB_CLIENT_ID and IGDB_CLIENT_SECRET environment variables are required.'
    );
  }

  const params = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'client_credentials',
  });

  const res = await fetch(TWITCH_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Twitch token error ${res.status}: ${text}`);
  }

  const json = await res.json();
  _cachedToken = json.access_token;
  // expires_in is in seconds
  _tokenExpiresAt = now + json.expires_in * 1000;

  return { access_token: _cachedToken };
}
