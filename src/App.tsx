import "./App.css";
import { useState } from "react";
import { PainSolutionSection } from "./components/sections/PainSolutionSection";
import { ReasonsSection } from "./components/sections/ReasonSection";
import { ProcessSection } from "./components/sections/ProcessSection";
import { PersonalCalculationSection } from "./components/sections/PersonalCalculationSection";
import { CTASection } from "./components/sections/CTASection";
import { Footer } from "./components/footer";
import YiEgg from "./components/YiEgg";
import HeroSection from "./components/HeroSection";
import PackagesSection from "./components/sections/PackagesSection";
import Header from "./components/header";
import QuickNavigation from "./components/QuickNavigation";

const KnowledgeBaseLanding = () => {
  const [isProjectInfoOpen, setIsProjectInfoOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const hasOpenModal = isProjectInfoOpen || isContactModalOpen;

  return (
    <div className="w-full">
      <Header />
      {!hasOpenModal && <QuickNavigation />}
      <HeroSection
        isProjectInfoOpen={isProjectInfoOpen}
        setIsProjectInfoOpen={setIsProjectInfoOpen}
        isContactModalOpen={isContactModalOpen}
        setIsContactModalOpen={setIsContactModalOpen}
      />
      <div
        className={`absolute bottom-10 left-0 right-0 flex justify-center transition-[z-index] ${
          hasOpenModal ? "z-0 pointer-events-none" : "z-40"
        }`}
      >
        <YiEgg />
      </div>
      <PainSolutionSection />
      <PackagesSection />
      <div id="calculation" className="scroll-mt-20"><PersonalCalculationSection /></div>
      <ReasonsSection />
      <ProcessSection />

      <CTASection />
      <Footer />
    </div>
  );
};

export default KnowledgeBaseLanding;
