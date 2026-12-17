/* =========================================================================
   AUDIO ENGINE (ElevenLabs "Alice" pipeline architecture)
   Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
   Model: eleven_multilingual_v2
   Strictly ElevenLabs-only: static pre-generated .mp3 + optional API cache,
   NO browser TTS fallback, strict single-channel anti-overlap.
   ========================================================================= */
import { audioMap } from './audioMap.js';

export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
export const MODEL_ID = 'eleven_multilingual_v2';

export const STYLE_SETTINGS = {
  celebration: {
    stability: 0.18,
    similarity_boost: 0.55,
    style: 0.72,
    use_speaker_boost: true,
  },
  encouragement: {
    stability: 0.24,
    similarity_boost: 0.60,
    style: 0.60,
    use_speaker_boost: true,
  },
  question: {
    stability: 0.28,
    similarity_boost: 0.65,
    style: 0.50,
    use_speaker_boost: true,
  },
  emphasis: {
    stability: 0.25,
    similarity_boost: 0.60,
    style: 0.58,
    use_speaker_boost: true,
  },
  thinking: {
    stability: 0.32,
    similarity_boost: 0.65,
    style: 0.38,
    use_speaker_boost: true,
  },
  statement: {
    stability: 0.28,
    similarity_boost: 0.62,
    style: 0.48,
    use_speaker_boost: true,
  },
};

export let audioMuted = false;

// Single global playback controller & abort/session token
let currentAudioElement = null;
let playbackSessionId = 0;

// In-memory cache for any dynamic ElevenLabs fetches
const elevenLabsCache = new Map();
const pendingFetches = new Map();

export function setMuted(m) {
  audioMuted = Boolean(m);
  if (audioMuted) {
    stopNarration();
  }
}

export function stopNarration() {
  playbackSessionId += 1;
  if (currentAudioElement) {
    try {
      currentAudioElement.onended = null;
      currentAudioElement.onerror = null;
      currentAudioElement.pause();
      currentAudioElement.currentTime = 0;
      currentAudioElement.removeAttribute('src');
    } catch (_) {
      // Ignore cleanup errors on unmounted media
    }
    currentAudioElement = null;
  }
}

export async function getAudioUrl(text, style = 'statement') {
  if (!text) return null;

  // 1. Static pre-generated audioMap check (zero latency)
  if (audioMap && audioMap[text]) {
    return audioMap[text];
  }

  // 2. In-memory dynamic cache check
  const cacheKey = `${style}::${text}`;
  if (elevenLabsCache.has(cacheKey)) {
    return elevenLabsCache.get(cacheKey);
  }
  if (pendingFetches.has(cacheKey)) {
    return pendingFetches.get(cacheKey);
  }

  // 3. Optional dynamic ElevenLabs API fallback (no Web Speech API fallback)
  const apiKey =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_ELEVENLABS_API_KEY
      : null;

  if (!apiKey) {
    return null;
  }

  const fetchPromise = (async () => {
    try {
      const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
          method: 'POST',
          headers: {
            Accept: 'audio/mpeg',
            'Content-Type': 'application/json',
            'xi-api-key': apiKey,
          },
          body: JSON.stringify({
            text,
            model_id: MODEL_ID,
            voice_settings: {
              stability: voiceSettings.stability,
              similarity_boost: voiceSettings.similarity_boost,
              style: voiceSettings.style,
              use_speaker_boost: voiceSettings.use_speaker_boost,
            },
          }),
        }
      );

      if (!response.ok) return null;
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      elevenLabsCache.set(cacheKey, blobUrl);
      return blobUrl;
    } catch (_) {
      return null;
    } finally {
      pendingFetches.delete(cacheKey);
    }
  })();

  pendingFetches.set(cacheKey, fetchPromise);
  return fetchPromise;
}

export function preloadNarration(segments) {
  const segList = Array.isArray(segments) ? segments : [segments];
  segList.forEach((seg) => {
    const normalized = typeof seg === 'string' ? { text: seg, style: 'statement' } : seg;
    if (normalized && normalized.text) {
      getAudioUrl(normalized.text, normalized.style).catch(() => {});
    }
  });
}

function playSingleSegment(seg, mySessionId) {
  return new Promise(async (resolve) => {
    if (audioMuted || mySessionId !== playbackSessionId || !seg || !seg.text) {
      return resolve();
    }

    const url = await getAudioUrl(seg.text, seg.style);
    if (audioMuted || mySessionId !== playbackSessionId || !url) {
      return resolve();
    }

    // Double-ensure any lingering audio element is halted before creating a new one
    if (currentAudioElement) {
      try {
        currentAudioElement.onended = null;
        currentAudioElement.onerror = null;
        currentAudioElement.pause();
        currentAudioElement.currentTime = 0;
      } catch (_) {}
      currentAudioElement = null;
    }

    const audio = new Audio(url);
    currentAudioElement = audio;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      audio.onended = null;
      audio.onerror = null;
      if (currentAudioElement === audio) {
        currentAudioElement = null;
      }
      resolve();
    };

    audio.onended = finish;
    audio.onerror = finish;

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (audioMuted || mySessionId !== playbackSessionId) {
              try {
                audio.pause();
                audio.currentTime = 0;
              } catch (_) {}
              finish();
            }
          })
          .catch(finish);
      }
    } catch (_) {
      finish();
    }
  });
}

export async function narrate(segments, autoplay = true) {
  stopNarration();
  if (!autoplay || audioMuted || !segments) return;

  const mySessionId = playbackSessionId;
  const rawList = Array.isArray(segments) ? segments : [segments];
  const segList = rawList
    .filter(Boolean)
    .map((s) => (typeof s === 'string' ? { text: s, style: 'statement' } : s));

  for (let i = 0; i < segList.length; i += 1) {
    if (mySessionId !== playbackSessionId || audioMuted) return;

    // Eagerly preload next segment while current plays
    if (i + 1 < segList.length) {
      preloadNarration(segList[i + 1]);
    }

    await playSingleSegment(segList[i], mySessionId);
  }
}

export function speak(text, style = 'statement', autoplay = true) {
  return narrate([{ text, style }], autoplay);
}

// Semantic narration segment helpers
export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'celebration' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct = (text) => ({ text, style: 'encouragement' });
