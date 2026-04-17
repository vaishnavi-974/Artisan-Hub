
import { useState } from "react";
import Navbar from "@/components/Navbar";
import HomePage from "@/pages/HomePage";
import AddProductPage from "@/pages/AddProductPage";
import PortfolioPage from "@/pages/PortfolioPage";
import TeachersPage from "@/pages/TeachersPage";
import LearnPage from "@/pages/LearnPage";
import EventsPage from "@/pages/EventsPage";

type Page = "home" | "addProduct" | "portfolio" | "teachers" | "learn" | "events";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  function navigate(page: string) {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main>
        {currentPage === "home" && <HomePage onNavigate={navigate} />}
        {currentPage === "addProduct" && <AddProductPage onNavigate={navigate} />}
        {currentPage === "portfolio" && <PortfolioPage onNavigate={navigate} />}
        {currentPage === "teachers" && <TeachersPage onNavigate={navigate} />}
        {currentPage === "learn" && <LearnPage onNavigate={navigate} />}
        {currentPage === "events" && <EventsPage />}
      </main>
    </div>
  );
}
