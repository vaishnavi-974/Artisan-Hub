
import { useState, useRef } from "react";
import { useStore } from "@/hooks/useStore";
import { t, SKILLS } from "@/lib/translations";
import { addProduct, generateId } from "@/lib/store";
import { generateAIAnalysis } from "@/lib/ai";
import AIAnalysisModal from "@/components/AIAnalysisModal";
import type { Skill, AIAnalysis } from "@/lib/store";

interface Props {
  onNavigate: (page: string) => void;
}

export default function AddProductPage({ onNavigate }: Props) {
  const state = useStore();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<Skill>("Painting");
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setImageBase64(result);
      setImagePreview(result);
    };
    reader.readAsDataURL(file);
  }

  function handleAnalyze() {
    if (!title.trim() || !price) return;
    const ai = generateAIAnalysis(category, Number(price));
    setAnalysis(ai);
    setShowModal(true);
  }

  function handleSaveAndAdd() {
    if (!title.trim() || !price) return;
    addProduct({
      id: generateId(),
      title: title.trim(),
      imageBase64,
      price: Number(price),
      category,
      aiAnalysis: analysis,
    });
    setSaved(true);
    setShowModal(false);
    setTimeout(() => {
      onNavigate("portfolio");
    }, 800);
  }

  function handleQuickAdd() {
    if (!title.trim() || !price) return;
    addProduct({
      id: generateId(),
      title: title.trim(),
      imageBase64,
      price: Number(price),
      category,
      aiAnalysis: null,
    });
    setSaved(true);
    setTimeout(() => {
      onNavigate("portfolio");
    }, 800);
  }

  return (
    <div className="min-h-screen py-8 px-4" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #fff3e6 100%)" }}>
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            {t("addProduct", state.language)}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Share your handcrafted creation with the world
          </p>
        </div>

        {saved && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2 text-green-700 font-medium">
            <span>✅</span> Product added successfully!
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-lg p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("productTitle", state.language)} *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Hand-painted Madhubani Canvas"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-gray-800"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("category", state.language)} *
            </label>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {SKILLS.map((skill) => (
                <button
                  key={skill}
                  onClick={() => setCategory(skill as Skill)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-medium transition-all border ${
                    category === skill
                      ? "bg-orange-500 text-white border-orange-500 shadow-md"
                      : "bg-gray-50 text-gray-600 border-gray-200 hover:border-orange-300"
                  }`}
                >
                  {t(skill as Skill, state.language)}
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("price", state.language)} *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">₹</span>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                min="0"
                className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 outline-none transition-all text-gray-800"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("uploadImage", state.language)}
            </label>
            <div
              onClick={() => fileRef.current?.click()}
              className="relative border-2 border-dashed border-orange-200 rounded-xl p-4 cursor-pointer hover:border-orange-400 hover:bg-orange-50 transition-all text-center"
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-40 object-cover rounded-lg"
                />
              ) : (
                <div className="py-6">
                  <div className="text-3xl mb-2">📷</div>
                  <p className="text-gray-500 text-sm">Click to upload product image</p>
                  <p className="text-gray-400 text-xs mt-1">PNG, JPG, WEBP</p>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
            {imagePreview && (
              <button
                onClick={() => { setImageBase64(null); setImagePreview(null); }}
                className="mt-2 text-xs text-red-500 hover:underline"
              >
                Remove image
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleQuickAdd}
              disabled={!title.trim() || !price}
              className="flex-1 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t("addProduct2", state.language)}
            </button>
            <button
              onClick={handleAnalyze}
              disabled={!title.trim() || !price}
              className="flex-1 py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
            >
              {t("analyzeAndAdd", state.language)}
            </button>
          </div>
        </div>
      </div>

      <AIAnalysisModal
        analysis={analysis}
        category={category}
        onSave={handleSaveAndAdd}
        onCancel={() => { setShowModal(false); setAnalysis(null); }}
      />
    </div>
  );
}
