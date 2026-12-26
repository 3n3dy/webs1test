import { memo, useState, useEffect, useRef } from "react";
import QuickNavigation from "./QuickNavigation";

const Header = memo(() => {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY < 10 || currentScrollY <= lastScrollY.current);
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 border-b border-purple-400/50 bg-purple-700/75 backdrop-blur-md transition-transform duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg hover:scale-110 sm:h-12 sm:w-12"
          title="Повернутися на початок">
          <img alt="Лого ЗВИЧАЇКА" className="h-full w-full object-contain" src="/favicon.png" />
        </button>
        <div className="text-center">
          <span className="block text-sm font-bold text-white drop-shadow-md sm:text-xl">ПРОЄКТ ЗВИЧАЇКА</span>
          <span className="block text-[10px] leading-tight text-purple-100 sm:text-sm">Корпоративна екосистема управління знаннями та адаптацією</span>
        </div>
        <QuickNavigation />
      </div>
    </div>
  );
});

Header.displayName = "Header";
export default Header;
