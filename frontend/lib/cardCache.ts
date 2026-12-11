const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://kvoice.online";
const CARD_CACHE_KEY = "cachedCardInfo";

export interface CardInfo {
  cardNumber: string;
  cardHolderName: string;
}

let inFlightRequest: Promise<CardInfo | null> | null = null;

/** Reads cached card info from localStorage if available. */
export function readCachedCard(): CardInfo | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CARD_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.cardNumber === "string" &&
      typeof parsed?.cardHolderName === "string"
    ) {
      return {
        cardNumber: parsed.cardNumber,
        cardHolderName: parsed.cardHolderName,
      };
    }
    return null;
  } catch {
    return null;
  }
}

/** Writes card info to localStorage cache. */
export function writeCachedCard(info: CardInfo): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CARD_CACHE_KEY, JSON.stringify(info));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

/** Fetches card info from backend (deduplicating concurrent calls) and caches it. */
export async function fetchAndCacheCard(): Promise<CardInfo | null> {
  if (inFlightRequest) return inFlightRequest;

  inFlightRequest = (async () => {
    try {
      const res = await fetch(`${API_URL}/api/card`, { cache: "no-store" });
      if (!res.ok) return null;
      const data = await res.json();
      const info: CardInfo = {
        cardNumber: typeof data?.cardNumber === "string" ? data.cardNumber : "",
        cardHolderName:
          typeof data?.cardHolderName === "string" ? data.cardHolderName : "",
      };
      writeCachedCard(info);
      return info;
    } catch {
      return null;
    } finally {
      inFlightRequest = null;
    }
  })();

  return inFlightRequest;
}
