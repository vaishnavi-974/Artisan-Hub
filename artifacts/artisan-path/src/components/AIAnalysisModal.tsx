
import { useStore } from "@/hooks/useStore";
import { t } from "@/lib/translations";
import { getTranslatedDescription, getTranslatedSteps, getTranslatedImprovements } from "@/lib/ai";
import type { AIAnalysis, Skill } from "@/lib/store";

interface Props {
  analysis: AIAnalysis | null;
  category: Skill;
  onSave: () => void;
  onCancel: () => void;
}

export default function AIAnalysisModal({ analysis, category, onSave, onCancel }: Props) {
  const state = useStore();

  if (!analysis) return null;

  const demandColors = {
    Low: "bg-yellow-100 text-yellow-700",
    Medium: "bg-blue-100 text-blue-700",
    High: "bg-green-100 text-green-700",
  };

  const description = getTranslatedDescription(analysis, category, state.language);
  const steps = getTranslatedSteps(analysis, category, state.language);
  const improvements = getTranslatedImprovements(analysis, category, state.language);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-3xl z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
              <span className="text-xl">🤖</span>
            </div>
            <div>
              <h2 className="font-bold text-gray-800">{t("aiAnalysis", state.language)}</h2>
              <p className="text-xs text-gray-500">{t(category, state.language)} • {state.language}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Suggested Price */}
          <div className="bg-orange-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-orange-600 uppercase tracking-wide mb-1">
              {t("suggestedPrice", state.language)}
            </p>
            <p className="text-2xl font-bold text-orange-700">
              ₹{analysis.suggestedPrice.toLocaleString("en-IN")}
            </p>
          </div>

          {/* Demand — visible to artisan in analysis */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              {t("demand", state.language)}
            </p>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${demandColors[analysis.demand]}`}>
              <span className="w-2 h-2 rounded-full bg-current opacity-70" />
              {t(analysis.demand, state.language)}
            </span>
          </div>

          {/* Description — translated */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              {t("description", state.language)}
            </p>
            <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
          </div>

          {/* Steps — translated */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              {t("steps", state.language)}
            </p>
            <div className="space-y-2">
              {steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-gray-600 text-sm leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Improvements — translated */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              {t("improvements", state.language)}
            </p>
            <div className="space-y-2">
              {improvements.map((imp, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                  <p className="text-gray-600 text-sm">{imp}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onCancel}
              className="flex-1 py-3 rounded-xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              {t("cancel", state.language)}
            </button>
            <button
              onClick={onSave}
              className="flex-1 py-3 rounded-xl font-semibold text-white transition-all"
              style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
            >
              {t("saveAndAdd", state.language)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
