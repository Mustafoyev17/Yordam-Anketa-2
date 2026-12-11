export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://kvoice.online";

export interface CardData {
  cardNumber: string;
  cardHolderName: string;
}

interface CachedCardData extends CardData {
  fetchedAt: number;
}

const CARD_CACHE_KEY = "yordam_card_data_v1";
const CACHE_TTL_MS = 5 * 60_000;

let memoryCache: CachedCardData | null = null;
let inFlightFetch: Promise<CardData | null> | null = null;

function parseCachedPayload(raw: string | null): CachedCardData | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CachedCardData>;
    if (
      typeof parsed.cardNumber !== "string" &&
      typeof parsed.cardHolderName !== "string"
    ) {
      return null;
    }
    return {
      cardNumber: typeof parsed.cardNumber === "string" ? parsed.cardNumber : "",
      cardHolderName:
        typeof parsed.cardHolderName === "string" ? parsed.cardHolderName : "",
      fetchedAt: typeof parsed.fetchedAt === "number" ? parsed.fetchedAt : 0,
    };
  } catch {
    return null;
  }
}

function readRawCache(): CachedCardData | null {
  if (memoryCache) return memoryCache;
  if (typeof window === "undefined") return null;

  const fromLocal = (() => {
    try {
      return parseCachedPayload(window.localStorage.getItem(CARD_CACHE_KEY));
    } catch {
      return null;
    }
  })();

  if (fromLocal) {
    memoryCache = fromLocal;
    return fromLocal;
  }

  try {
    const fromSession = parseCachedPayload(
      window.sessionStorage.getItem(CARD_CACHE_KEY)
    );
    if (fromSession) {
      memoryCache = fromSession;
    }
    return fromSession;
  } catch {
    return null;
  }
}

/**
 * Keshdan (xotira, localStorage yoki sessionStorage) oldindan yuklangan
 * karta ma'lumotini kechikishsiz o'qiydi.
 */
export function readCachedCardData(): CardData | null {
  const cached = readRawCache();
  if (!cached) return null;
  return {
    cardNumber: cached.cardNumber,
    cardHolderName: cached.cardHolderName,
  };
}

function isCardCacheFresh(maxAgeMs = CACHE_TTL_MS): boolean {
  const cached = readRawCache();
  if (!cached || cached.fetchedAt <= 0) return false;
  return Date.now() - cached.fetchedAt < maxAgeMs;
}

export function writeCachedCardData(data: CardData): void {
  const payload: CachedCardData = {
    cardNumber: data.cardNumber,
    cardHolderName: data.cardHolderName,
    fetchedAt: Date.now(),
  };
  memoryCache = payload;

  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(payload);
  try {
    window.localStorage.setItem(CARD_CACHE_KEY, serialized);
  } catch {
    // localStorage cheklangan bo'lsa sessionStorage ga yoziladi
  }
  try {
    window.sessionStorage.setItem(CARD_CACHE_KEY, serialized);
  } catch {
    // sessionStorage ishlamasa xotiradagi kesh saqlanib qoladi
  }
}

/**
 * Backenddan karta ma'lumotini yuklaydi va keshga saqlaydi.
 * Bir vaqtda bir nechta so'rov ketmasligi uchun in-flight so'rovni ulashadi.
 */
export async function fetchCardData(options?: {
  force?: boolean;
}): Promise<CardData | null> {
  const force = options?.force ?? false;
  if (!force && isCardCacheFresh()) {
    return readCachedCardData();
  }

  if (inFlightFetch) {
    return inFlightFetch;
  }

  inFlightFetch = (async () => {
    try {
      const res = await fetch(`${API_URL}/api/card`, { cache: "no-store" });
      if (!res.ok) return null;
      const json = await res.json();
      const data: CardData = {
        cardNumber: typeof json?.cardNumber === "string" ? json.cardNumber : "",
        cardHolderName:
          typeof json?.cardHolderName === "string" ? json.cardHolderName : "",
      };
      writeCachedCardData(data);
      return data;
    } catch {
      return null;
    } finally {
      inFlightFetch = null;
    }
  })();

  return inFlightFetch;
}
