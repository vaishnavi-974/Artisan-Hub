
import { useState } from "react";
import { useStore } from "@/hooks/useStore";
import { t, SKILLS } from "@/lib/translations";
import type { Skill } from "@/lib/store";

const DEMO_TEACHERS = [
  { name: "Priya Sharma", skill: "Painting" as Skill, location: "Jaipur", products: 12, bio: "Master of Rajasthani miniature painting with 15 years of experience." },
  { name: "Rajan Mehta", skill: "Pottery" as Skill, location: "Mumbai", products: 8, bio: "Traditional terracotta artist, trained in Bankura style pottery." },
  { name: "Kavitha Nair", skill: "Handloom" as Skill, location: "Kochi", products: 20, bio: "Kerala kasavu weaving expert, preserving 200-year-old loom traditions." },
  { name: "Arjun Singh", skill: "Jewelry" as Skill, location: "Delhi", products: 15, bio: "Kundan and Meenakari jewelry specialist from a family of goldsmiths." },
  { name: "Meera Patel", skill: "Crafts" as Skill, location: "Ahmedabad", products: 18, bio: "Kutchi embroidery and mirror work artisan representing Gujarat's heritage." },
];

interface Props {
  onNavigate?: (page: string) => void;
}

export default function TeachersPage({ }: Props) {
  const state = useStore();
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [cityFilter, setCityFilter] = useState("");
  const [booked, setBooked] = useState<string | null>(null);

  const artisanTeachers = state.artisanProfile.availableForTeaching && state.artisanProfile.name
    ? [
        {
          name: state.artisanProfile.name,
          skill: state.artisanProfile.skill,
          location: state.artisanProfile.location,
          products: state.products.length,
          bio: `${t(state.artisanProfile.skill, state.language)} artisan from ${state.artisanProfile.location || "India"}.`,
        },
        ...DEMO_TEACHERS,
      ]
    : DEMO_TEACHERS;

  const filtered = artisanTeachers.filter((teacher) => {
    const catMatch = categoryFilter === "all" || teacher.skill === categoryFilter;
    const cityMatch = !cityFilter.trim() || teacher.location.toLowerCase().includes(cityFilter.toLowerCase());
    return catMatch && cityMatch;
  });

  const skillEmoji: Record<Skill, string> = {
    Painting: "🎨",
    Jewelry: "💍",
    Handloom: "🧵",
    Pottery: "🏺",
    Crafts: "✂️",
  };

  return (
    <div className="min-h-screen py-8 px-4" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #fff3e6 100%)" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">{t("teachers", state.language)}</h1>
          <p className="text-gray-500 text-sm mt-1">Learn directly from master artisans across India</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">
              {t("filterByCategory", state.language)}
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-orange-400 outline-none text-sm bg-white"
            >
              <option value="all">{t("allCategories", state.language)}</option>
              {SKILLS.map((skill) => (
                <option key={skill} value={skill}>{t(skill as Skill, state.language)}</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">
              {t("filterByCity", state.language)}
            </label>
            <input
              type="text"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              placeholder="e.g. Jaipur, Mumbai..."
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-orange-400 outline-none text-sm"
            />
          </div>
        </div>

        {/* Teacher Cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-gray-500">{t("noTeachers", state.language)}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {filtered.map((teacher, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #fff3e6, #ffddb8)" }}
                  >
                    {skillEmoji[teacher.skill]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 truncate">{teacher.name}</h3>
                    <p className="text-orange-600 text-sm font-medium">{t(teacher.skill, state.language)}</p>
                    <p className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
                      <span>📍</span> {teacher.location}
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mt-3 leading-relaxed">{teacher.bio}</p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-gray-400">
                    {teacher.products} products
                  </span>
                  {booked === teacher.name ? (
                    <span className="text-sm text-green-600 font-medium">✅ Booked!</span>
                  ) : (
                    <button
                      onClick={() => setBooked(teacher.name)}
                      className="px-4 py-2 rounded-full text-sm font-medium text-white transition-all"
                      style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
                    >
                      {t("bookArtisan", state.language)}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
