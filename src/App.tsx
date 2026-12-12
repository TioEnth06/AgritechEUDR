import { useEffect, useState } from "react";
import { CommodityDetailModal } from "./components/CommodityDetailModal";
import { CommoditySection } from "./components/CommoditySection";
import { EditorialChapterSection } from "./components/EditorialChapterSection";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ReadinessQuizModal } from "./components/ReadinessQuizModal";
import { RoleCardsSection } from "./components/RoleCardsSection";
import { RoleWorkspaceModal } from "./components/RoleWorkspaceModal";
import { TechHighlightSection } from "./components/TechHighlightSection";
import { TechSpecModal } from "./components/TechSpecModal";
import { TimelineAndFooter } from "./components/TimelineAndFooter";
import type { CommodityId, CommoditySpec, Language, RoleTab, TechFeatureId } from "./types/eudr";

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("agritrace_eudr_lang");
      if (saved === "id" || saved === "en") return saved;
    }
    return "id";
  });
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [workspaceTab, setWorkspaceTab] = useState<RoleTab>("farmer");
  const [workspacePlotId, setWorkspacePlotId] = useState<string>("PLOT-GAYO-014");
  const [selectedCommodity, setSelectedCommodity] = useState<CommoditySpec | null>(null);
  const [techSpecOpen, setTechSpecOpen] = useState(false);
  const [activeTech, setActiveTech] = useState<TechFeatureId>("drone");
  const [quizOpen, setQuizOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("agritrace_eudr_lang", lang);
  }, [lang]);

  const openWorkspaceOnTab = (tab: RoleTab, plotId?: string) => {
    if (plotId) {
      setWorkspacePlotId(plotId);
    }
    setWorkspaceTab(tab);
    setWorkspaceOpen(true);
  };

  const openTechModal = (tech: TechFeatureId) => {
    setActiveTech(tech);
    setTechSpecOpen(true);
  };

  const handleOpenDroneForCommodity = (_commodityId: CommodityId, plotId: string) => {
    openWorkspaceOnTab("farmer", plotId);
  };

  return (
    <div className="min-h-screen bg-[#F8F3F0] text-[#0F291E]">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        onOpenWorkspace={() => openWorkspaceOnTab("farmer")}
      />

      <main>
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          onOpenDroneDemo={() => openWorkspaceOnTab("farmer")}
        />

        <EditorialChapterSection
          lang={lang}
          onOpenRoleTab={(tab) => openWorkspaceOnTab(tab)}
        />

        <CommoditySection
          lang={lang}
          onSelectCommodity={setSelectedCommodity}
        />

        <RoleCardsSection
          lang={lang}
          onOpenRoleTab={(tab) => openWorkspaceOnTab(tab)}
        />

        <TechHighlightSection
          lang={lang}
          onOpenTechSpec={openTechModal}
        />

        <TimelineAndFooter
          lang={lang}
          onChangeLang={setLang}
          onOpenQuiz={() => setQuizOpen(true)}
          onOpenWorkspace={() => openWorkspaceOnTab("farmer")}
        />
      </main>

      <CommodityDetailModal
        commodity={selectedCommodity}
        lang={lang}
        onSelectCommodity={setSelectedCommodity}
        onChangeLang={setLang}
        onClose={() => setSelectedCommodity(null)}
        onOpenDroneForCommodity={handleOpenDroneForCommodity}
      />

      <RoleWorkspaceModal
        isOpen={workspaceOpen}
        activeTab={workspaceTab}
        initialPlotId={workspacePlotId}
        lang={lang}
        onChangeTab={setWorkspaceTab}
        onChangeLang={setLang}
        onClose={() => setWorkspaceOpen(false)}
      />

      <TechSpecModal
        isOpen={techSpecOpen}
        activeTech={activeTech}
        lang={lang}
        onSelectTech={setActiveTech}
        onChangeLang={setLang}
        onClose={() => setTechSpecOpen(false)}
        onOpenWorkspace={() => openWorkspaceOnTab("farmer")}
      />

      <ReadinessQuizModal
        isOpen={quizOpen}
        lang={lang}
        onChangeLang={setLang}
        onClose={() => setQuizOpen(false)}
        onOpenWorkspace={() => openWorkspaceOnTab("farmer")}
      />
    </div>
  );
}
