// The site's public origin, used for metadataBase, canonical URLs and share images.
// Defaults to the current live deployment. When coachingwithdiddi.com is pointed
// at Vercel, set NEXT_PUBLIC_SITE_URL to https://www.coachingwithdiddi.com.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://coach-diddi.vercel.app").replace(/\/$/, "");
