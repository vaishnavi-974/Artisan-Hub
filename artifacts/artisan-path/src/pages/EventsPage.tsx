
import { useState } from "react";
import { useStore } from "@/hooks/useStore";
import { t } from "@/lib/translations";

const USER_EVENTS = [
  { id: "1", title: "Jaipur Craft Mela 2026", location: "Jaipur", date: "May 15, 2026", category: "Painting", description: "Annual craft fair featuring 200+ artisans from Rajasthan and beyond.", artisans: 45 },
  { id: "2", title: "Mumbai Art & Craft Exhibition", location: "Mumbai", date: "May 22, 2026", category: "Crafts", description: "Showcase of contemporary Indian crafts blending tradition with modernity.", artisans: 30 },
  { id: "3", title: "Varanasi Weaver's Festival", location: "Varanasi", date: "June 1, 2026", category: "Handloom", description: "Celebrating the art of Banarasi silk weaving with live demonstrations.", artisans: 60 },
  { id: "4", title: "Kolkata Pottery Workshop", location: "Kolkata", date: "June 10, 2026", category: "Pottery", description: "Hands-on pottery workshop led by master potters from West Bengal.", artisans: 15 },
  { id: "5", title: "Delhi Jewelry Showcase", location: "Delhi", date: "June 18, 2026", category: "Jewelry", description: "Exclusive exhibition of traditional and contemporary Indian jewelry designs.", artisans: 40 },
];

const ARTISAN_EVENTS = [
  { id: "a1", title: "Craft Export Fair 2026", location: "New Delhi", date: "May 20, 2026", description: "Connect with international buyers and exporters. Great opportunity for artisans.", spots: 50 },
  { id: "a2", title: "E-Commerce for Artisans Seminar", location: "Bangalore", date: "May 28, 2026", description: "Learn to sell your crafts online. Free registration for verified artisans.", spots: 100 },
  { id: "a3", title: "Master Artisan Recognition Award", location: "New Delhi", date: "June 5, 2026", description: "Annual awards celebrating excellence in traditional Indian crafts.", spots: 200 },
  { id: "a4", title: "Handcraft Business Workshop", location: "Mumbai", date: "June 15, 2026", description: "Learn pricing, branding, and marketing your handcrafted products.", spots: 75 },
];

export default function EventsPage() {
  const state = useStore();
  const isArtisan = state.mode === "artisan";
  const [joined, setJoined] = useState<Set<string>>(new Set());

  function handleJoin(id: string) {
    setJoined((prev) => new Set([...prev, id]));
  }

  return (
    <div className="min-h-screen py-8 px-4" style={{ background: "linear-gradient(160deg, #fff8f0 0%, #fff3e6 100%)" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">{t("events", state.language)}</h1>
          <p className="text-gray-500 text-sm mt-1">
            {isArtisan
              ? t("nearbyEvents", state.language)
              : t("nearbyArtisans", state.language)}
          </p>
        </div>

        {isArtisan ? (
          /* Artisan View: Events to Join */
          <div className="space-y-4">
            {ARTISAN_EVENTS.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-orange-500">📅</span>
                      <span className="text-xs text-gray-400 font-medium">{event.date}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <span>📍</span>{event.location}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-800 text-base">{event.title}</h3>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">{event.description}</p>
                    <p className="text-xs text-green-600 mt-2 font-medium">
                      {event.spots} spots available
                    </p>
                  </div>
                  {joined.has(event.id) ? (
                    <div className="flex-shrink-0 text-center">
                      <span className="text-green-600 text-sm font-semibold">✅ Joined!</span>
                    </div>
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
        ) : (
          /* User View: Artisans at Events */
          <div className="space-y-4">
            {USER_EVENTS.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all">
                <div className="h-2" style={{ background: "linear-gradient(135deg, #ff8c42, #d4580a)" }} />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                          {t(event.category as "Painting", state.language)}
                        </span>
                        <span className="text-xs text-gray-400">{event.date}</span>
                      </div>
                      <h3 className="font-bold text-gray-800 text-base">{event.title}</h3>
                      <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                        <span>📍</span> {event.location}
                      </p>
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{event.description}</p>
                      <p className="text-xs text-orange-500 mt-2 font-medium">
                        {event.artisans} artisans attending
                      </p>
                    </div>
                    {joined.has(event.id) ? (
                      <span className="flex-shrink-0 text-green-600 text-sm font-semibold">✅ Booked!</span>
                    ) : (
                      <button
                        onClick={() => handleJoin(event.id)}
                        className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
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
