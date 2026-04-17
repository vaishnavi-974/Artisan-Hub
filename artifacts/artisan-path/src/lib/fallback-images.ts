
import type { Skill } from "./store";

// Category-level fallback (used for user-uploaded products with no image)
export const FALLBACK_IMAGES: Record<Skill, string> = {
  Painting:
    "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=300&fit=crop&auto=format",
  Jewelry:
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop&auto=format",
  Handloom:
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=300&fit=crop&auto=format",
  Pottery:
    "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&h=300&fit=crop&auto=format",
  Crafts:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&auto=format",
};

// Per-predefined-product unique images — keyed by product id
// These are looked up first, regardless of what is stored in localStorage
export const PREDEFINED_PRODUCT_IMAGES: Record<string, string> = {
  // Painting
  "pre-1":
    "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=300&fit=crop&auto=format", // Warli tribal folk painting
  "pre-2":
    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop&auto=format", // Madhubani colorful painting

  // Jewelry
  "pre-3":
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop&auto=format", // Kundan gold necklace
  "pre-4":
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=300&fit=crop&auto=format", // Silver earrings

  // Handloom
  "pre-5":
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=300&fit=crop&auto=format", // Banarasi silk saree
  "pre-6":
    "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop&auto=format", // Cotton woven dupatta

  // Pottery
  "pre-7":
    "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=400&h=300&fit=crop&auto=format", // Clay pots on shelf
  "pre-8":
    "https://images.unsplash.com/photo-1612198790700-b9c548b32f81?w=400&h=300&fit=crop&auto=format", // Terracotta decorative vase

  // Crafts
  "pre-9":
    "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=300&fit=crop&auto=format", // Bamboo woven basket
  "pre-10":
    "https://images.unsplash.com/photo-1567767292278-a204ad2c0fe3?w=400&h=300&fit=crop&auto=format", // Carved wooden decor
};

export function getProductImage(
  imageBase64: string | null,
  category: Skill,
  productId?: string
): string {
  // 1. Check per-product predefined image (bypasses localStorage)
  if (productId && PREDEFINED_PRODUCT_IMAGES[productId]) {
    return PREDEFINED_PRODUCT_IMAGES[productId];
  }
  // 2. Use uploaded base64/url if present
  if (imageBase64) return imageBase64;
  // 3. Fall back to category image
  return FALLBACK_IMAGES[category];
}
