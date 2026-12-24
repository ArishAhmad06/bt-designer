export interface ListingImageResult {
  url: string;
  photoPageUrl: string;
  photographer: string;
  photographerUrl: string;
}

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY as string | undefined;

// Cache by query so the same search is never requested twice
const cache = new Map<string, Promise<ListingImageResult | null>>();

export function findListingImage(
  query: string
): Promise<ListingImageResult | null> {
  if (!ACCESS_KEY) return Promise.resolve(null);

  const key = query.trim().toLowerCase();
  if (!cache.has(key)) {
    cache.set(key, fetchListingImage(key));
  }
  return cache.get(key)!;
}

async function fetchListingImage(
  query: string
): Promise<ListingImageResult | null> {
  try {
    const params = new URLSearchParams({
      query,
      per_page: '1',
      orientation: 'landscape',
      content_filter: 'high',
    });

    const response = await fetch(
      `https://api.unsplash.com/search/photos?${params.toString()}`,
      {
        headers: {
          Authorization: `Client-ID ${ACCESS_KEY}`,
          'Accept-Version': 'v1',
        },
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    const photo = data.results?.[0];
    if (!photo) return null;

    return {
      url: photo.urls.regular,
      photoPageUrl: photo.links.html,
      photographer: photo.user.name,
      photographerUrl: photo.user.links.html,
    };
  } catch {
    return null;
  }
}