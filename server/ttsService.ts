import { GoogleGenAI } from '@google/genai';
import { SPEECH_LANGUAGES } from '../shared/ledgerTypes.ts';
import type { SpeechLang } from '../shared/ledgerTypes.ts';

const VALID_LANG_CODES = new Set<string>(SPEECH_LANGUAGES.map((l) => l.code));

const LANGUAGE_VOICE_STYLES: Record<SpeechLang, string> = {
  'hi-IN':
    'Warm, natural, clear Indian Hindi speaker reading a Mandi market receipt calmly and distinctly at a steady conversational pace.',
  'te-IN':
    'Warm, natural, clear Indian Telugu speaker reading a Mandi market receipt calmly and distinctly at a steady conversational pace.',
  'kn-IN':
    'Warm, natural, clear Indian Kannada speaker reading a Mandi market receipt calmly and distinctly at a steady conversational pace.',
  'ta-IN':
    'Warm, natural, clear Indian Tamil speaker reading a Mandi market receipt calmly and distinctly at a steady conversational pace.',
  'ml-IN':
    'Warm, natural, clear Indian Malayalam speaker reading a Mandi market receipt calmly and distinctly at a steady conversational pace.',
  'gu-IN':
    'Warm, natural, clear Indian Gujarati speaker reading a Mandi market receipt calmly and distinctly at a steady conversational pace.',
  'mr-IN':
    'Warm, natural, clear Indian Marathi speaker reading a Mandi market receipt calmly and distinctly at a steady conversational pace.',
  'en-IN':
    'Warm, natural, clear Indian English speaker reading a Mandi market receipt calmly and distinctly at a steady conversational pace.',
};

interface CachedAudio {
  audioBase64: string;
  mimeType: string;
}

const MAX_CACHE_ENTRIES = 32;
const ttsCache = new Map<string, CachedAudio>();

function getCachedAudio(key: string): CachedAudio | null {
  const existing = ttsCache.get(key);
  if (!existing) return null;
  // Refresh LRU recency
  ttsCache.delete(key);
  ttsCache.set(key, existing);
  return existing;
}

function setCachedAudio(key: string, value: CachedAudio): void {
  if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) {
      ttsCache.delete(oldestKey);
    }
  }
  ttsCache.set(key, value);
}

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const err = new Error('Voice synthesis is not configured on the server.');
    (err as Error & { statusCode?: number }).statusCode = 503;
    throw err;
  }
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

export interface SynthesizeSpeechInput {
  text: unknown;
  language?: unknown;
}

export interface SynthesizeSpeechResult {
  audioBase64: string;
  mimeType: string;
  cached: boolean;
}

export async function synthesizeNaturalSpeech(
  input: SynthesizeSpeechInput,
): Promise<SynthesizeSpeechResult> {
  const rawText = typeof input.text === 'string' ? input.text.trim() : '';
  if (!rawText) {
    const err = new Error('Text to speak is required.');
    (err as Error & { statusCode?: number }).statusCode = 400;
    throw err;
  }
  if (rawText.length > 600) {
    const err = new Error('Text is too long for voice synthesis (max 600 characters).');
    (err as Error & { statusCode?: number }).statusCode = 400;
    throw err;
  }

  const language: SpeechLang =
    typeof input.language === 'string' && VALID_LANG_CODES.has(input.language)
      ? (input.language as SpeechLang)
      : 'hi-IN';

  const cacheKey = `${language}::${rawText}`;
  const cached = getCachedAudio(cacheKey);
  if (cached) {
    return {
      audioBase64: cached.audioBase64,
      mimeType: cached.mimeType,
      cached: true,
    };
  }

  const ai = getGeminiClient();
  const style = LANGUAGE_VOICE_STYLES[language];

  const response = await ai.models.generateContent({
    model: 'gemini-3.8-flash-lite-tts',
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: rawText,
            speechMetadata: {
              style,
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: 'Kore',
          },
        },
      },
    },
  });

  const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  const audioBase64 = inlineData?.data;
  if (!audioBase64) {
    const err = new Error('Voice synthesis did not return audio data.');
    (err as Error & { statusCode?: number }).statusCode = 502;
    throw err;
  }

  const mimeType = inlineData?.mimeType || 'audio/wav';
  setCachedAudio(cacheKey, { audioBase64, mimeType });

  return {
    audioBase64,
    mimeType,
    cached: false,
  };
}
