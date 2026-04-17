
import { useStore } from "@/hooks/useStore";
import { t } from "@/lib/translations";
import { getProductImage } from "@/lib/fallback-images";
import { getTranslatedDescription, getTranslatedSteps, getTranslatedImprovements } from "@/lib/ai";
import type { Product } from "@/lib/store";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: Props) {
  const state = useStore();

  if (!product) return null;

  const imgSrc = getProductImage(product.imageBase64, product.category, product.id);
  const ai = product.aiAnalysis;

  const description = ai ? getTranslatedDescription(ai, product.category, state.language) : null;
  const steps = ai ? getTranslatedSteps(ai, product.category, state.language) : null;
  const improvements = ai ? getTranslatedImprovements(ai, product.category, state.language) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 transition-colors text-sm font-bold"
        >
          ✕
        </button>

        <div className="relative overflow-hidden rounded-t-3xl" style={{ height: 280 }}>
          <img
            src={imgSrc}
            alt={product.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-12">
            <span className="bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              {t(product.category, state.language)}
            </span>
            <h2 className="text-white font-bold text-xl mt-1">{product.title}</h2>
            <p className="text-orange-200 font-semibold">₹{product.price.toLocaleString("en-IN")}</p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {ai && description && (
            <>
              {/* Description */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <span className="text-orange-500">📖</span> {t("description", state.language)}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
              </div>

              {/* Steps */}
              {steps && steps.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <span className="text-orange-500">📚</span> {t("steps", state.language)}
                  </h3>
                  <div className="space-y-2">
                    {steps.map((step, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-bold">
                          {i + 1}
                        </span>
                        <p className="text-gray-600 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Improvements */}
              {improvements && improvements.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <span className="text-orange-500">✨</span> {t("improvements", state.language)}
                  </h3>
                  <div className="space-y-2">
                    {improvements.map((imp, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5 flex-shrink-0">•</span>
                        <p className="text-gray-600 text-sm">{imp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {!ai && (
            <div className="text-center py-6 text-gray-400">
              <p className="text-sm">No AI analysis available for this product.</p>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl font-semibold text-white transition-all"
            style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
          >
            {t("close", state.language)}
          </button>
        </div>
      </div>
    </div>
  );
}
