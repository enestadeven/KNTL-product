import { cacheLife } from "next/cache";
import { siteConfig } from "./config";
import type { RatingSummary } from "./types";

const fallback: RatingSummary = {
  value: siteConfig.rating.value,
  count: siteConfig.rating.count,
  live: false,
};

/**
 * Rating Google Maps.
 *
 * Tanpa API key, fungsi ini mengembalikan rating dari config.ts.
 * Untuk mengaktifkan data live:
 *   1. Aktifkan "Places API (New)" di Google Cloud Console.
 *   2. Isi GOOGLE_PLACES_API_KEY dan GOOGLE_PLACE_ID di .env.local.
 *   3. Redeploy. Tidak ada kode yang perlu diubah.
 *
 * Hasil di-cache maksimal 1 jam agar hemat kuota API.
 */
export async function getRatingSummary(): Promise<RatingSummary> {
  "use cache";
  cacheLife("hours");

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID || siteConfig.googlePlaceId;

  if (!apiKey || !placeId) {
    return fallback;
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount",
        },
      },
    );

    if (!response.ok) {
      return fallback;
    }

    const data = (await response.json()) as {
      rating?: number;
      userRatingCount?: number;
    };

    if (typeof data.rating !== "number" || typeof data.userRatingCount !== "number") {
      return fallback;
    }

    return {
      value: data.rating,
      count: data.userRatingCount,
      live: true,
    };
  } catch {
    return fallback;
  }
}
