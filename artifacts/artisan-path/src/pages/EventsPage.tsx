
import { useState } from "react";
import { useStore } from "@/hooks/useStore";
import { t } from "@/lib/translations";
import { CRAFT_EVENTS, ARTISAN_EVENTS } from "@/lib/events";
import type { Skill } from "@/lib/store";
import { SKILLS } from "@/lib/translations";

export default function EventsPage() {
  const state = useStore();
  const isArtisan = state.mode === "artisan";
  const [joined, setJoined] = useState<Set<string>>(new Set());

  // User filters
  const [catFilter, setCatFilter] = useState<string>("all");
  const [cityFilter, setCityFilter] = useState("");
  const [appliedCity, setAppliedCity] = useState("");

  function handleJoin(id: string) {
    setJoined((prev) => new Set([...prev, id]));
  }

  // ── ARTISAN: show events based on artisan location ──
  const artisanLocation = state.artisanProfile.location.toLowerCase().trim();
  const artisanEvents = artisanLocation
    ? ARTISAN_EVENTS.filter((e) =>
        e.location.toLowerCase().includes(artisanLocation) || artisanLocation === ""
      )
    : ARTISAN_EVENTS;

  // ── USER: filter by category AND city ──
  const userFiltered = CRAFT_EVENTS.filter((e) => {
    const catMatch = catFilter === "all" || e.category === catFilter;
    const cityMatch =
      !appliedCity.trim() ||
      e.location.toLowerCase().includes(appliedCity.toLowerCase().trim());
    return catMatch && cityMatch;
  });

  if (isArtisan) {
    return (
      <div className="min-h-screen py-8 px-4" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #fff3e6 100%)" }}>
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800">{t("events", state.language)}</h1>
            <p className="text-gray-500 text-sm mt-1">
              {t("nearbyEvents", state.language)}
              {artisanLocation && (
                <span className="ml-1 text-orange-500 font-medium">
                  — {state.artisanProfile.location}
                </span>
              )}
            </p>
          </div>

          {artisanEvents.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
              <div className="text-5xl mb-3">📅</div>
              <p className="text-gray-500">{t("noEvents", state.language)}</p>
              <p className="text-gray-400 text-sm mt-1">Set your location in Portfolio to see nearby events</p>
            </div>
          ) : (
            <div className="space-y-4">
              {artisanEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-orange-500">📅</span>
                        <span className="text-xs text-gray-400 font-medium">{event.date}</span>
                        <span className="text-gray-300">•</span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <span>📍</span>{event.location}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-800 text-base">{event.name}</h3>
                      <p className="text-gray-500 text-sm mt-1 leading-relaxed">{event.description}</p>
                      <div className="flex gap-3 mt-2">
                        <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium">
                          {event.spots} spots
                        </span>
                        <span className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded-full font-medium">
                          🏆 {event.prize}
                        </span>
                      </div>
                    </div>
                    {joined.has(event.id) ? (
                      <span className="flex-shrink-0 text-green-600 text-sm font-semibold whitespace-nowrap">
                        ✅ {t("joined", state.language)}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleJoin(event.id)}
                        className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
                        style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
                      >
                        {t("joinEvent", state.language)}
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

  // USER VIEW
  return (
    <div className="min-h-screen py-8 px-4" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #fff3e6 100%)" }}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">{t("events", state.language)}</h1>
          <p className="text-gray-500 text-sm mt-1">{t("nearbyArtisans", state.language)}</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                {t("filterByCategory", state.language)}
              </label>
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-orange-400 outline-none text-sm bg-white"
              >
                <option value="all">{t("allCategories", state.language)}</option>
                {SKILLS.map((skill) => (
                  <option key={skill} value={skill}>{t(skill as Skill, state.language)}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
                {t("filterByCity", state.language)}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  placeholder={t("enterCity", state.language)}
                  className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 focus:border-orange-400 outline-none text-sm"
                  onKeyDown={(e) => e.key === "Enter" && setAppliedCity(cityFilter)}
                />
                <button
                  onClick={() => setAppliedCity(cityFilter)}
                  className="px-3 py-2.5 rounded-xl text-white text-xs font-semibold flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
                >
                  {t("applyFilter", state.language)}
                </button>
              </div>
            </div>
          </div>
          {(catFilter !== "all" || appliedCity) && (
            <button
              onClick={() => { setCatFilter("all"); setCityFilter(""); setAppliedCity(""); }}
              className="mt-3 text-xs text-orange-500 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Events */}
        {userFiltered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-gray-500 font-medium">{t("noEvents", state.language)}</p>
            <p className="text-gray-400 text-sm mt-1">Try a different category or city</p>
          </div>
        ) : (
          <div className="space-y-4">
            {userFiltered.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all">
                <div className="h-1.5" style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }} />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1 min-w-0">
                      {/* Category + Date */}
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                          {t(event.category, state.language)}
                        </span>
                        <span className="text-xs text-gray-400">📅 {event.date}</span>
                      </div>

                      {/* Name */}
                      <h3 className="font-bold text-gray-800 text-base">{event.name}</h3>

                      {/* Location */}
                      <p className="text-gray-500 text-sm flex items-center gap-1 mt-0.5">
                        <span>📍</span> {event.location}
                      </p>

                      {/* Description */}
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{event.description}</p>

                      {/* Stats row */}
                      <div className="flex gap-3 mt-3 flex-wrap">
                        <div className="bg-green-50 rounded-lg px-3 py-1.5 text-center">
                          <p className="text-base font-bold text-green-700">{event.availableSpots}</p>
                          <p className="text-xs text-green-600">{t("eventSpots", state.language)}</p>
                        </div>
                        <div className="bg-orange-50 rounded-lg px-3 py-1.5 text-center">
                          <p className="text-base font-bold text-orange-600">{event.participatingArtisansCount}</p>
                          <p className="text-xs text-orange-500">{t("artisansAttending", state.language)}</p>
                        </div>
                      </div>
                    </div>

                    {joined.has(event.id) ? (
                      <span className="flex-shrink-0 text-green-600 text-sm font-semibold whitespace-nowrap">
                        ✅ {t("booked", state.language)}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleJoin(event.id)}
                        className="flex-shrink-0 px-4 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
                        style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }}
                      >
                        {t("bookArtisan", state.language)}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
