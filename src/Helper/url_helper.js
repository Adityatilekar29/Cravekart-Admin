export const API_URL =
  import.meta.env.VITE_API_URL || "https://cravekart-backend-9ugz.onrender.com/api";

export const MEDIA_URL = "";

export const IMG_URL = "";

export const getImageUrl = (img) => {
  const fallback = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800";
  if (!img) return fallback;

  const rawUrl = typeof img === "string" ? img : img.url;
  if (!rawUrl) return fallback;

  if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
    return rawUrl;
  }

  const cleanPath = rawUrl.replace(/^\/+/, "");
  return `https://cravekart-backend-9ugz.onrender.com/images/${cleanPath}`;
};