import { corsHeaders, isApiKeyRequired } from "../utils/middleware.js";

// Public, read-only: tells the website whether to ask for an API key
export function onRequestGet({ env }) {
  return new Response(JSON.stringify({ requireApiKey: isApiKeyRequired(env) }), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...corsHeaders(),
    },
  });
}
