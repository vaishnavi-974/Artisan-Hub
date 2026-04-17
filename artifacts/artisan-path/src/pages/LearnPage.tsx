
import { useState } from "react";
import { useStore } from "@/hooks/useStore";
import { t } from "@/lib/translations";
import { getProductImage } from "@/lib/fallback-images";
import { getTranslatedDescription, getTranslatedSteps } from "@/lib/ai";
import type { Product } from "@/lib/store";

interface Props {
  onNavigate?: (page: string) => void;
}

export default function LearnPage({}: Props) {
  const state = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const learnable = state.products.filter((p) => p.aiAnalysis?.stepsOriginal?.length);

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{ background: "linear-gradient(160deg, #fff8f0 0%, #fff3e6 100%)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">{t("learn", state.language)}</h1>
          <p className="text-gray-500 text-sm mt-1">
            {t("courses", state.language)} — step-by-step guides from our artisan community
          </p>
        </div>

        {learnable.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
            <div className="text-6xl mb-4">📚</div>
            <p className="text-gray-600 text-lg font-medium">No courses available yet</p>
            <p className="text-gray-400 text-sm mt-2">
              Products with AI analysis will appear here as step-by-step courses
            </p>
          </div>
        ) : !selectedProduct ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {learnable.map((product) => {
              const imgSrc = getProductImage(product.imageBase64, product.category, product.id);
              const stepCount = product.aiAnalysis?.stepsOriginal.length ?? 0;
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer hover:-translate-y-1"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="relative" style={{ height: 160 }}>
                    <img
                      src={imgSrc}
                      alt={product.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                      {t(product.category as "Painting", state.language)}
                    </span>
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-white/90 text-gray-700 text-xs font-semibold px-2 py-1 rounded-lg">
                        {stepCount} {t("steps", state.language)}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight mb-3 line-clamp-2">
                      {product.title}
                    </h3>
                    <button
                      className="w-full py-2 rounded-xl text-xs font-semibold text-white"
                      style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
                    >
                      {t("learnFrom", state.language)} →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div>
            <button
              onClick={() => setSelectedProduct(null)}
              className="mb-6 flex items-center gap-2 text-orange-500 hover:text-orange-700 font-medium text-sm"
            >
              ← Back to courses
            </button>

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <div className="relative" style={{ height: 220 }}>
                <img
                  src={getProductImage(
                    selectedProduct.imageBase64,
                    selectedProduct.category,
                    selectedProduct.id
                  )}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <h2 className="text-white font-bold text-xl">{selectedProduct.title}</h2>
                  <p className="text-orange-200 text-sm">
                    {t(selectedProduct.category as "Painting", state.language)}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Translated description */}
                {selectedProduct.aiAnalysis && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                      <span className="text-orange-500">📖</span>{" "}
                      {t("description", state.language)}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {getTranslatedDescription(
                        selectedProduct.aiAnalysis,
                        selectedProduct.category,
                        state.language
                      )}
                    </p>
                  </div>
                )}

                {/* Translated steps */}
                {selectedProduct.aiAnalysis && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <span className="text-orange-500">🎓</span>{" "}
                      {t("courses", state.language)}
                    </h3>
                    <div className="space-y-3">
                      {getTranslatedSteps(
                        selectedProduct.aiAnalysis,
                        selectedProduct.category,
                        state.language
                      ).map((step, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-4 p-4 bg-orange-50 rounded-xl"
                        >
                          <div
                            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                            style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
                          >
                            {i + 1}
                          </div>
                          <p className="text-gray-700 text-sm leading-relaxed pt-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
