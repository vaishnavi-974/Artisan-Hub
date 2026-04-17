
import { useState } from "react";
import { useStore } from "@/hooks/useStore";
import { t } from "@/lib/translations";
import { setState } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import type { Product } from "@/lib/store";

interface Props {
  onNavigate: (page: string) => void;
}

const demandColors = {
  Low: { bg: "bg-yellow-50", text: "text-yellow-700", dot: "bg-yellow-400" },
  Medium: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-400" },
  High: { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-400" },
};

export default function PortfolioPage({ onNavigate }: Props) {
  const state = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [name, setName] = useState(state.artisanProfile.name);
  const [skill, setSkill] = useState(state.artisanProfile.skill);
  const [location, setLocation] = useState(state.artisanProfile.location);
  const [teaching, setTeaching] = useState(state.artisanProfile.availableForTeaching);
  const [saved, setSaved] = useState(false);

  const profile = state.artisanProfile;

  function handleSave() {
    setState({
      artisanProfile: {
        name: name.trim(),
        skill,
        location: location.trim(),
        availableForTeaching: teaching,
      },
    });
    setEditingProfile(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  // Demand breakdown across all products
  const demandCounts = state.products.reduce((acc, p) => {
    const d = p.aiAnalysis?.demand;
    if (d) acc[d] = (acc[d] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen py-8 px-4" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #fff3e6 100%)" }}>
      <div className="max-w-4xl mx-auto">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">
          <div
            className="h-24"
            style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
          />
          <div className="px-6 pb-6 -mt-10">
            <div className="w-20 h-20 rounded-2xl bg-orange-100 border-4 border-white flex items-center justify-center text-3xl shadow-lg mb-4">
              🧑‍🎨
            </div>

            {saved && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2 text-green-700 text-sm font-medium">
                <span>✅</span> {t("profileSaved", state.language)}
              </div>
            )}

            {!editingProfile ? (
              <div>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {profile.name || t("noProfile", state.language)}
                    </h2>
                    {profile.skill && (
                      <p className="text-orange-600 font-medium text-sm mt-0.5">
                        {t(profile.skill, state.language)}
                      </p>
                    )}
                    {profile.location && (
                      <p className="text-gray-500 text-sm mt-0.5 flex items-center gap-1">
                        <span>📍</span> {profile.location}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setName(profile.name);
                      setSkill(profile.skill);
                      setLocation(profile.location);
                      setTeaching(profile.availableForTeaching);
                      setEditingProfile(true);
                    }}
                    className="text-sm text-orange-500 hover:text-orange-700 font-medium border border-orange-200 px-3 py-1.5 rounded-lg hover:bg-orange-50 transition-colors"
                  >
                    {t("editing", state.language)}
                  </button>
                </div>

                {/* Stats row */}
                <div className="flex flex-wrap gap-3 mt-4">
                  {/* Total Products */}
                  <div className="bg-orange-50 rounded-xl px-4 py-2 text-center">
                    <p className="text-2xl font-bold text-orange-600">{state.products.length}</p>
                    <p className="text-xs text-gray-500">{t("totalProducts", state.language)}</p>
                  </div>

                  {/* Teaching Status */}
                  <div className={`rounded-xl px-4 py-2 flex items-center gap-2 ${profile.availableForTeaching ? "bg-green-50" : "bg-gray-50"}`}>
                    <span className={profile.availableForTeaching ? "text-green-600" : "text-gray-400"}>
                      {profile.availableForTeaching ? "✓" : "✗"}
                    </span>
                    <span className={`text-sm font-medium ${profile.availableForTeaching ? "text-green-700" : "text-gray-500"}`}>
                      {profile.availableForTeaching ? t("teachingYes", state.language) : t("teachingNo", state.language)}
                    </span>
                  </div>
                </div>

                {/* Demand Breakdown — artisan only */}
                {Object.keys(demandCounts).length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                      {t("demandLabel", state.language)} Breakdown
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {(["High", "Medium", "Low"] as const).map((d) =>
                        demandCounts[d] ? (
                          <div key={d} className={`flex items-center gap-2 px-4 py-2 rounded-xl ${demandColors[d].bg}`}>
                            <span className={`w-2 h-2 rounded-full ${demandColors[d].dot}`} />
                            <span className={`text-sm font-semibold ${demandColors[d].text}`}>
                              {t(d, state.language)}: {demandCounts[d]} product{demandCounts[d] > 1 ? "s" : ""}
                            </span>
                          </div>
                        ) : null
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="font-bold text-gray-800">{t("artisanProfile", state.language)}</h3>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">{t("name", state.language)}</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">{t("skill", state.language)}</label>
                  <select
                    value={skill}
                    onChange={(e) => setSkill(e.target.value as typeof skill)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm bg-white"
                  >
                    {(["Painting", "Jewelry", "Handloom", "Pottery", "Crafts"] as const).map((s) => (
                      <option key={s} value={s}>{t(s, state.language)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">{t("location", state.language)}</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none text-sm"
                    placeholder="e.g. Mumbai, Jaipur, Varanasi"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="teaching"
                    checked={teaching}
                    onChange={(e) => setTeaching(e.target.checked)}
                    className="w-4 h-4 accent-orange-500"
                  />
                  <label htmlFor="teaching" className="text-sm text-gray-700">
                    {t("availableForTeaching", state.language)}
                  </label>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setEditingProfile(false)}
                    className="flex-1 py-2.5 rounded-xl font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors text-sm"
                  >
                    {t("cancel", state.language)}
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex-1 py-2.5 rounded-xl font-medium text-white text-sm transition-all"
                    style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
                  >
                    {t("saveProfile", state.language)}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Products per demand group */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800 text-lg">
              {t("totalProducts", state.language)}: {state.products.length}
            </h3>
            <button
              onClick={() => onNavigate("addProduct")}
              className="text-sm text-orange-500 font-medium hover:text-orange-700 flex items-center gap-1"
            >
              <span>+</span> {t("addProduct", state.language)}
            </button>
          </div>

          {state.products.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl shadow-sm">
              <div className="text-5xl mb-3">🎨</div>
              <p className="text-gray-500">{t("noProducts", state.language)}</p>
              <button
                onClick={() => onNavigate("addProduct")}
                className="mt-4 px-6 py-2.5 rounded-full font-medium text-white text-sm"
                style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
              >
                {t("addProduct", state.language)}
              </button>
            </div>
          ) : (
            <>
              {/* Show grouped by demand if demand data exists */}
              {(["High", "Medium", "Low"] as const).map((demand) => {
                const group = state.products.filter((p) => p.aiAnalysis?.demand === demand);
                if (group.length === 0) return null;
                const colors = demandColors[demand];
                return (
                  <div key={demand} className="mb-6">
                    <div className={`flex items-center gap-2 mb-3 px-3 py-1.5 rounded-full w-fit ${colors.bg}`}>
                      <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
                      <span className={`text-xs font-semibold ${colors.text}`}>
                        {t(demand, state.language)} {t("demandLabel", state.language)} ({group.length})
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {group.map((product) => (
                        <ProductCard key={product.id} product={product} onViewDetail={setSelectedProduct} />
                      ))}
                    </div>
                  </div>
                );
              })}
              {/* Products without demand */}
              {(() => {
                const noDemand = state.products.filter((p) => !p.aiAnalysis?.demand);
                if (noDemand.length === 0) return null;
                return (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-2">
                    {noDemand.map((product) => (
                      <ProductCard key={product.id} product={product} onViewDetail={setSelectedProduct} />
                    ))}
                  </div>
                );
              })()}
            </>
          )}
        </div>
      </div>

      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
