import { decodeFileId } from "./telegram.js";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const CODE_LENGTH = 8;
// Old long links are far longer than this, so the two formats cannot be confused
const SHORT_PATTERN = new RegExp(`^[A-Za-z0-9]{${CODE_LENGTH}}$`);

function randomCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(CODE_LENGTH));
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

// Returns a short code, or null so the caller can fall back to a long link
export async function createShortCode(env, fileId) {
  if (!env.app_data) return null;
  try {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const code = randomCode();
      if (await env.app_data.get(`short:${code}`)) continue;
      await env.app_data.put(`short:${code}`, fileId);
      return code;
    }
  } catch (error) {
    console.error("Short link error", error);
  }
  return null;
}

export async function resolveFileId(env, id) {
  if (SHORT_PATTERN.test(id)) {
    return env.app_data ? env.app_data.get(`short:${id}`) : null;
  }
  return decodeFileId(id);
}
