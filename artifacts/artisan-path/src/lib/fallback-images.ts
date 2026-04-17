
import type { Skill } from "./store";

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

export function getProductImage(
  imageBase64: string | null,
  category: Skill
): string {
  if (imageBase64) return imageBase64;
  return FALLBACK_IMAGES[category];
}
