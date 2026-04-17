
import { useStore } from "@/hooks/useStore";
import { t } from "@/lib/translations";
import { getProductImage } from "@/lib/fallback-images";
import type { Product } from "@/lib/store";

interface ProductCardProps {
  product: Product;
  onViewDetail?: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetail }: ProductCardProps) {
  const state = useStore();
  const imgSrc = getProductImage(product.imageBase64, product.category, product.id);

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
      onClick={() => onViewDetail?.(product)}
    >
      <div className="relative overflow-hidden" style={{ height: 200 }}>
        <img
          src={imgSrc}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            const img = e.currentTarget;
            img.src = `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-orange-600 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
          {t(product.category as "Painting", state.language)}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-sm leading-tight mb-2 line-clamp-2">
          {product.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-orange-600">₹{product.price.toLocaleString("en-IN")}</span>
          {onViewDetail && (
            <span className="text-xs text-orange-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              {t("viewDetails", state.language)} →
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
