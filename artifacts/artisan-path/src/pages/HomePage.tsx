
import { useState } from "react";
import { useStore } from "@/hooks/useStore";
import { t, SKILLS } from "@/lib/translations";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import type { Product, Skill } from "@/lib/store";

interface Props {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: Props) {
  const state = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const filtered = categoryFilter === "all"
    ? state.products
    : state.products.filter(p => p.category === categoryFilter);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #fff3e6 50%, #ffebd0 100%)" }}>
      {/* Hero Banner */}
      <div
        className="relative overflow-hidden text-center py-16 px-4"
        style={{
          background: "linear-gradient(135deg, #ff8c42 0%, #ff6b35 40%, #d4580a 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-10">
          {["🎨", "💍", "🧵", "🏺", "✂️"].map((emoji, i) => (
            <span
              key={i}
              className="absolute text-4xl"
              style={{
                top: `${10 + i * 18}%`,
                left: `${5 + i * 22}%`,
                transform: "rotate(-15deg)",
              }}
            >
              {emoji}
            </span>
          ))}
        </div>
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3">
            {t("welcomeTitle", state.language)}
          </h1>
          <p className="text-orange-100 text-base sm:text-lg max-w-xl mx-auto mb-6">
            {t("welcomeSubtitle", state.language)}
          </p>
          <button
            onClick={() => onNavigate("teachers")}
            className="inline-flex items-center gap-2 bg-white text-orange-600 font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <span>🔍</span>
            <span>{t("browseCrafts", state.language)}</span>
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setCategoryFilter("all")}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              categoryFilter === "all"
                ? "bg-orange-500 text-white shadow-md"
                : "bg-white text-gray-600 hover:bg-orange-50 border border-orange-100"
            }`}
          >
            {t("allCategories", state.language)}
          </button>
          {SKILLS.map((skill) => (
            <button
              key={skill}
              onClick={() => setCategoryFilter(skill)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                categoryFilter === skill
                  ? "bg-orange-500 text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-orange-50 border border-orange-100"
              }`}
            >
              {t(skill as Skill, state.language)}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🧺</div>
            <p className="text-gray-500 text-lg">{t("noProducts", state.language)}</p>
            {state.mode === "user" && (
              <p className="text-gray-400 text-sm mt-2">
                Switch to Artisan Mode to add products!
              </p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetail={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
