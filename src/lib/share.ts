import {
  CAKE_FLAVORS,
  type CakeConfig,
  type CakeFlavorId,
  type CharacterId,
  CHARACTERS,
  DEFAULT_BOUQUET,
  DEFAULT_CAKE,
  DEFAULT_WISH,
  FLOWER_OPTIONS,
  type BouquetConfig,
  type FlowerType,
  type GiftId,
  GIFTS,
  MAX_LETTER_LENGTH,
  MELODIES,
  type MelodyId,
  OCCASIONS,
  type OccasionId,
  RIBBON_OPTIONS,
  type RibbonColorId,
  type ThemeId,
  THEMES,
  type WishData,
  WRAP_OPTIONS,
  type WrapColorId,
} from './wishData';

const HASH_PREFIX = 'wish=';
const COMPRESSED_HASH_PREFIX = 'wz=';
const DRAFT_STORAGE_KEY = 'wishyy-draft-v2';
const LEGACY_DRAFT_KEY = 'mochi-wish-draft-v1';
const SAVED_STORAGE_KEY = 'wishyy-saved-v2';
const LEGACY_SAVED_KEY = 'mochi-wish-saved-v1';

interface CompactPayload {
  v: 2 | 1;
  o?: OccasionId;
  r: string;
  s: string;
  y: string;
  h: string;
  t: ThemeId;
  c: CharacterId;
  g: GiftId[];
  m: MelodyId;
  l: string;
  p: string;
  b?: BouquetConfig;
  k?: CakeConfig;
}

const VALID_MELODIES = new Set<string>(MELODIES.map((m) => m.id));
const VALID_FLOWERS = new Set<string>(FLOWER_OPTIONS.map((f) => f.id));
const VALID_WRAPS = new Set<string>(WRAP_OPTIONS.map((w) => w.id));
const VALID_RIBBONS = new Set<string>(RIBBON_OPTIONS.map((r) => r.id));
const VALID_FLAVORS = new Set<string>(CAKE_FLAVORS.map((f) => f.id));

function bytesToBase64Url(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64url: string): Uint8Array {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLength));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function compressBytes(input: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const stream = new Blob([input as BlobPart]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    const buffer = await new Response(stream).arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

async function decompressBytes(input: Uint8Array): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const stream = new Blob([input as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    const buffer = await new Response(stream).arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function sanitizeBouquet(raw?: Partial<BouquetConfig>): BouquetConfig {
  const flowers = Array.isArray(raw?.flowers)
    ? Array.from(new Set(raw.flowers.filter((f): f is FlowerType => typeof f === 'string' && VALID_FLOWERS.has(f)))).slice(0, 6)
    : DEFAULT_BOUQUET.flowers;
  const wrap: WrapColorId =
    raw?.wrap && typeof raw.wrap === 'string' && VALID_WRAPS.has(raw.wrap)
      ? (raw.wrap as WrapColorId)
      : DEFAULT_BOUQUET.wrap;
  const ribbon: RibbonColorId =
    raw?.ribbon && typeof raw.ribbon === 'string' && VALID_RIBBONS.has(raw.ribbon)
      ? (raw.ribbon as RibbonColorId)
      : DEFAULT_BOUQUET.ribbon;
  return {
    flowers: flowers.length > 0 ? flowers : DEFAULT_BOUQUET.flowers,
    wrap,
    ribbon,
  };
}

function sanitizeCake(raw?: Partial<CakeConfig>): CakeConfig {
  const flavor: CakeFlavorId =
    raw?.flavor && typeof raw.flavor === 'string' && VALID_FLAVORS.has(raw.flavor)
      ? (raw.flavor as CakeFlavorId)
      : DEFAULT_CAKE.flavor;
  const numCandles = typeof raw?.candles === 'number' && Number.isFinite(raw.candles) ? Math.round(raw.candles) : DEFAULT_CAKE.candles;
  return {
    flavor,
    candles: Math.min(7, Math.max(1, numCandles)),
  };
}

export function sanitizeWish(raw: Partial<WishData>): WishData {
  const occasion: OccasionId =
    raw.occasion && raw.occasion in OCCASIONS ? raw.occasion : DEFAULT_WISH.occasion;
  const theme: ThemeId = raw.theme && raw.theme in THEMES ? raw.theme : DEFAULT_WISH.theme;
  const character: CharacterId =
    raw.character && raw.character in CHARACTERS ? raw.character : DEFAULT_WISH.character;
  const melody: MelodyId =
    raw.melody && VALID_MELODIES.has(raw.melody) ? raw.melody : DEFAULT_WISH.melody;
  const rawGifts = Array.isArray(raw.gifts) ? raw.gifts : DEFAULT_WISH.gifts;
  const gifts = Array.from(
    new Set(rawGifts.filter((g): g is GiftId => typeof g === 'string' && g in GIFTS))
  ).slice(0, 7);

  return {
    occasion,
    recipient: typeof raw.recipient === 'string' ? raw.recipient.trim().slice(0, 48) : '',
    sender: typeof raw.sender === 'string' ? raw.sender.trim().slice(0, 48) : '',
    year:
      typeof raw.year === 'string'
        ? raw.year.trim().slice(0, 20)
        : OCCASIONS[occasion].defaultValue,
    headline:
      typeof raw.headline === 'string' && raw.headline.trim().length > 0
        ? raw.headline.trim().slice(0, 60)
        : OCCASIONS[occasion].defaultHeadline,
    theme,
    character,
    gifts: gifts.length > 0 ? gifts : ['hug'],
    melody,
    letter:
      typeof raw.letter === 'string' && raw.letter.trim().length > 0
        ? raw.letter.slice(0, MAX_LETTER_LENGTH)
        : DEFAULT_WISH.letter,
    promise: typeof raw.promise === 'string' ? raw.promise.trim().slice(0, 300) : '',
    bouquet: sanitizeBouquet(raw.bouquet),
    cake: sanitizeCake(raw.cake),
    createdAt: typeof raw.createdAt === 'number' ? raw.createdAt : undefined,
  };
}

function buildPayload(wish: WishData): CompactPayload {
  const clean = sanitizeWish(wish);
  return {
    v: 2,
    o: clean.occasion,
    r: clean.recipient,
    s: clean.sender,
    y: clean.year,
    h: clean.headline,
    t: clean.theme,
    c: clean.character,
    g: clean.gifts,
    m: clean.melody,
    l: clean.letter,
    p: clean.promise,
    b: clean.bouquet,
    k: clean.cake,
  };
}

function payloadToWish(parsed: Partial<CompactPayload>): WishData {
  return sanitizeWish({
    occasion: parsed.o,
    recipient: parsed.r,
    sender: parsed.s,
    year: parsed.y,
    headline: parsed.h,
    theme: parsed.t,
    character: parsed.c,
    gifts: parsed.g,
    melody: parsed.m,
    letter: parsed.l,
    promise: parsed.p,
    bouquet: parsed.b,
    cake: parsed.k,
  });
}

export function encodeWishToUrl(wish: WishData): string {
  const payload = buildPayload(wish);
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  const encoded = bytesToBase64Url(bytes);
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#${HASH_PREFIX}${encoded}`;
}

export async function encodeWishToUrlAsync(wish: WishData): Promise<string> {
  const payload = buildPayload(wish);
  const rawBytes = new TextEncoder().encode(JSON.stringify(payload));
  const base = `${window.location.origin}${window.location.pathname}`;

  const compressed = await compressBytes(rawBytes);
  if (compressed && compressed.length < rawBytes.length * 0.92) {
    const encoded = bytesToBase64Url(compressed);
    return `${base}#${COMPRESSED_HASH_PREFIX}${encoded}`;
  }

  return `${base}#${HASH_PREFIX}${bytesToBase64Url(rawBytes)}`;
}

export function decodeWishFromHash(hash: string): WishData | null {
  try {
    const trimmed = hash.startsWith('#') ? hash.slice(1) : hash;
    if (!trimmed.startsWith(HASH_PREFIX)) return null;
    const encoded = trimmed.slice(HASH_PREFIX.length);
    if (!encoded || encoded.length > 140000) return null;

    const bytes = base64UrlToBytes(encoded);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<CompactPayload>;
    if (!parsed || typeof parsed !== 'object') return null;
    return payloadToWish(parsed);
  } catch {
    return null;
  }
}

export async function decodeWishFromHashAsync(hash: string): Promise<WishData | null> {
  try {
    const trimmed = hash.startsWith('#') ? hash.slice(1) : hash;
    if (trimmed.startsWith(HASH_PREFIX)) {
      return decodeWishFromHash(hash);
    }
    if (!trimmed.startsWith(COMPRESSED_HASH_PREFIX)) return null;

    const encoded = trimmed.slice(COMPRESSED_HASH_PREFIX.length);
    if (!encoded || encoded.length > 140000) return null;

    const compressed = base64UrlToBytes(encoded);
    const rawBytes = await decompressBytes(compressed);
    if (!rawBytes) return null;

    const json = new TextDecoder().decode(rawBytes);
    const parsed = JSON.parse(json) as Partial<CompactPayload>;
    if (!parsed || typeof parsed !== 'object') return null;
    return payloadToWish(parsed);
  } catch {
    return null;
  }
}

export function isCompressedWishHash(hash: string): boolean {
  const trimmed = hash.startsWith('#') ? hash.slice(1) : hash;
  return trimmed.startsWith(COMPRESSED_HASH_PREFIX);
}

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function saveDraft(wish: WishData): void {
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(wish));
  } catch {
    // Ignore quota issues
  }
}

export function loadDraft(): WishData | null {
  try {
    const raw =
      window.localStorage.getItem(DRAFT_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WishData>;
    return sanitizeWish({ ...DEFAULT_WISH, ...parsed });
  } catch {
    return null;
  }
}

export interface SavedWishEntry {
  id: string;
  wish: WishData;
  url: string;
  createdAt: number;
}

export function loadSavedWishes(): SavedWishEntry[] {
  try {
    const raw =
      window.localStorage.getItem(SAVED_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .slice(0, 12)
      .filter(
        (item): item is SavedWishEntry =>
          item &&
          typeof item.id === 'string' &&
          typeof item.url === 'string' &&
          item.wish &&
          typeof item.createdAt === 'number'
      )
      .map((item) => ({
        ...item,
        wish: sanitizeWish(item.wish),
      }));
  } catch {
    return [];
  }
}

export function saveCreatedWish(wish: WishData, url: string): SavedWishEntry[] {
  const existing = loadSavedWishes();
  const entry: SavedWishEntry = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    wish: sanitizeWish({ ...wish, createdAt: Date.now() }),
    url,
    createdAt: Date.now(),
  };
  const deduped = existing.filter((item) => item.url !== url);
  const next = [entry, ...deduped].slice(0, 8);
  try {
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota issues
  }
  return next;
}

export function deleteSavedWish(id: string): SavedWishEntry[] {
  const next = loadSavedWishes().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}
