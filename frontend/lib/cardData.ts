export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://kvoice.online";

export interface CardData {
  cardNumber: string;
  cardHolderName: string;
}

interface CachedCardData extends CardData {
  fetchedAt: number;
}

const CARD_CACHE_KEY = "yordam_card_data";
const CACHE_TTL_MS = 30_000;

let inFlightFetch: Promise<CardData | null> | null = null;

function readRawCache(): CachedCardData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(CARD_CACHE_KEY);
    if (!raw) return null;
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

/**
 * sessionStorage dan oldindan yuklangan karta ma'lumotini o'qiydi.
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

function writeCachedCardData(data: CardData): void {
  if (typeof window === "undefined") return;
  try {
    const payload: CachedCardData = {
      cardNumber: data.cardNumber,
      cardHolderName: data.cardHolderName,
      fetchedAt: Date.now(),
    };
    window.sessionStorage.setItem(CARD_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // sessionStorage ishlamasa ham sahifa ishlashda davom etadi
  }
}

/**
 * Backenddan karta ma'lumotini yuklaydi va sessionStorage ga saqlaydi.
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
