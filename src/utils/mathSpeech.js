/**
 * Normalizes math symbols into natural spoken English for ElevenLabs TTS
 * while keeping hyphens in compound words (e.g., "4-digit", "2-step") intact.
 */
export function normalizeMathSpeech(text) {
  if (!text) return "";
  return String(text)
    .replace(/(\d)\s*–\s*(\d)/g, "$1 to $2")
    .replace(/\u2212/g, " minus ")
    .replace(/\s-\s/g, " minus ")
    .replace(/(\d)\s*-\s*(\d)/g, "$1 minus $2")
    .replace(/\+/g, " plus ")
    .replace(/×/g, " times ")
    .replace(/\s\*\s/g, " times ")
    .replace(/÷/g, " divided by ")
    .replace(/=/g, " equals ")
    .replace(/\s{2,}/g, " ")
    .trim();
}
