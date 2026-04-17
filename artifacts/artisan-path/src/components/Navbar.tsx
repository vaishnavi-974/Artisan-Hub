
import { useState } from "react";
import { getState, setState } from "@/lib/store";
import { useStore } from "@/hooks/useStore";
import { t, LANGUAGES } from "@/lib/translations";
import type { Language } from "@/lib/store";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const state = useStore();
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isArtisan = state.mode === "artisan";

  const userNav = ["home", "learn", "teachers", "events"];
  const artisanNav = ["home", "addProduct", "portfolio", "events"];
  const nav = isArtisan ? artisanNav : userNav;

  const navLabels: Record<string, string> = {
    home: t("home", state.language),
    learn: t("learn", state.language),
    teachers: t("teachers", state.language),
    events: t("events", state.language),
    addProduct: t("addProduct", state.language),
    portfolio: t("portfolio", state.language),
  };

  function toggleMode() {
    setState({ mode: isArtisan ? "user" : "artisan" });
  }

  function setLanguage(lang: Language) {
    setState({ language: lang });
    setLangOpen(false);
  }

  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{
        background: "linear-gradient(135deg, #ff8c42 0%, #ff6b35 40%, #d4580a 100%)",
        boxShadow: "0 4px 20px rgba(212,88,10,0.3)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2 text-white font-bold text-xl tracking-tight hover:opacity-90 transition-opacity"
          >
            <span className="text-2xl">🪡</span>
            <span>{t("appName", state.language)}</span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {nav.map((page) => (
              <button
                key={page}
                onClick={() => onNavigate(page)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  currentPage === page
                    ? "bg-white text-orange-600 shadow-md"
                    : "text-white hover:bg-white/20"
                }`}
              >
                {navLabels[page]}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Mode Switch */}
            <button
              onClick={toggleMode}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-medium transition-all border border-white/30"
            >
              <span>{isArtisan ? "🎨" : "🛍️"}</span>
              <span>{isArtisan ? t("artisanMode", state.language) : t("userMode", state.language)}</span>
            </button>

            {/* Language */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-medium transition-all border border-white/30"
              >
                <span>🌐</span>
                <span className="hidden sm:inline">{state.language}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-orange-100 py-2 min-w-[140px] z-50">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-orange-50 transition-colors ${
                        state.language === lang
                          ? "text-orange-600 font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu */}
            <button
              className="md:hidden text-white p-1"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden pb-3 pt-1 flex flex-col gap-1">
            {nav.map((page) => (
              <button
                key={page}
                onClick={() => { onNavigate(page); setMenuOpen(false); }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  currentPage === page
                    ? "bg-white text-orange-600"
                    : "text-white hover:bg-white/20"
                }`}
              >
                {navLabels[page]}
              </button>
            ))}
            <button
              onClick={() => { toggleMode(); setMenuOpen(false); }}
              className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/20"
            >
              {isArtisan ? `🛍️ ${t("userMode", state.language)}` : `🎨 ${t("artisanMode", state.language)}`}
            </button>
          </div>
        )}
      </div>

      {/* Click outside to close dropdowns */}
      {(langOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
      )}
    </nav>
  );
}
