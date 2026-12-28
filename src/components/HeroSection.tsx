import { lazy, memo, Suspense, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import {
  CANVAS_ICONS,
  CANVAS_OBJECT_COUNT,
  MOUSE_REPEL_DISTANCE,
  MOUSE_REPEL_FORCE,
  type CanvasIcon,
} from "../constants/canvas";
import { drawIcon } from "../utils/drawIcons";
import ContactModal from "./ContactModal";
import ProjectInfoModal from "./ProjectInfoModal";

const AboutAuthorModal = lazy(() => import("./AboutAuthorModal"));
const HERO_TITLE = "ПЕРЕТВОРІТЬ ХАОС НА СИСТЕМУ";
const HERO_SUBTITLES = [
  "Системність для малого та середнього бізнесу.",
  "Від безладдя до структурованого навчання.",
] as const;

const getHeroLetterTransform = (index: number, isMobile: boolean) => {
  const spread = isMobile ? 220 : 440;
  const angle = ((index + 1) * 137.508) % 360;
  const radians = (angle * Math.PI) / 180;
  const radius = (0.45 + (index % 5) * 0.12) * spread;

  return {
    opacity: 0,
    x: Math.cos(radians) * radius,
    y: Math.sin(radians) * radius,
    rotate: ((index * 47) % 360) - 180,
    scale: 2,
  };
};

const OFFSCREEN_POINTER_POSITION = { x: -1000, y: -1000 };
const CONTACT_MODAL_OPEN_DELAY_MS = 150;
const SPRING_LETTER_TRANSITION = {
  type: "spring",
  damping: 15,
  stiffness: 100,
} as const;
const HERO_LETTER_VARIANTS = {
  visible: {
    transition: { staggerChildren: 0.03, delayChildren: 0.2 },
  },
} as const;

type CanvasObject = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  icon: CanvasIcon;
  rotation: number;
  rotationSpeed: number;
};

interface HeroSectionProps {
  isProjectInfoOpen: boolean;
  setIsProjectInfoOpen: (value: boolean) => void;
  isContactModalOpen: boolean;
  setIsContactModalOpen: (value: boolean) => void;
}

// Винесені компоненти для кращої оптимізації
const HeroSection = memo(({
  isProjectInfoOpen,
  setIsProjectInfoOpen,
  isContactModalOpen,
  setIsContactModalOpen,
}: HeroSectionProps) => {
  const heroLetters = useMemo(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    return HERO_TITLE.split("").map((char, index) => ({
      char,
      hidden: getHeroLetterTransform(index, isMobile),
    }));
  }, []);
  const heroWords = useMemo(() => {
    return HERO_TITLE.split(" ").map((word, index, words) => {
      const offset = words.slice(0, index).reduce((length, previous) => length + previous.length + 1, 0);
      return heroLetters.slice(offset, offset + word.length);
    });
  }, [heroLetters]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef(OFFSCREEN_POINTER_POSITION);
  const animationFrameRef = useRef<number | null>(null);
  const contactOpenTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (isProjectInfoOpen || isContactModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isProjectInfoOpen, isContactModalOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isMobileViewport = window.innerWidth < 768;
    const objectCount = prefersReducedMotion
      ? Math.min(CANVAS_OBJECT_COUNT, 8)
      : isMobileViewport
        ? Math.min(CANVAS_OBJECT_COUNT, 12)
        : CANVAS_OBJECT_COUNT;

    // Встановлення розміру
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Ініціалізація об'єктів
    const objects: CanvasObject[] = [];
    for (let i = 0; i < objectCount; i++) {
      objects.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: 30 + Math.random() * 20,
        icon: CANVAS_ICONS[Math.floor(Math.random() * CANVAS_ICONS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
      });
    }

    // ПРОСТИЙ Mouse handler БЕЗ THROTTLE
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = OFFSCREEN_POINTER_POSITION;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // АНІМАЦІЯ
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      objects.forEach((obj, index) => {
        // 1. ВІДШТОВХУВАННЯ ВІД МИШІ
        const dx = obj.x - mouseRef.current.x;
        const dy = obj.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_REPEL_DISTANCE && dist > 0) {
          const force = (MOUSE_REPEL_DISTANCE - dist) / MOUSE_REPEL_DISTANCE;
          obj.vx += (dx / dist) * force * MOUSE_REPEL_FORCE;
          obj.vy += (dy / dist) * force * MOUSE_REPEL_FORCE;
        }

        // 2. НЕВАГОМІСТЬ
        obj.vx += (Math.random() - 0.5) * 0.1;
        obj.vy += (Math.random() - 0.5) * 0.1;

        // 3. ТЕРТЯ
        obj.vx *= 0.98;
        obj.vy *= 0.98;

        // 4. ОБМЕЖЕННЯ ШВИДКОСТІ
        const speed = Math.sqrt(obj.vx * obj.vx + obj.vy * obj.vy);
        if (speed > 6) {
          obj.vx = (obj.vx / speed) * 6;
          obj.vy = (obj.vy / speed) * 6;
        }

        // 5. ОНОВЛЕННЯ ПОЗИЦІЇ
        obj.x += obj.vx;
        obj.y += obj.vy;
        obj.rotation += obj.rotationSpeed;

        // 6. ВІДБИВАННЯ ВІД СТІН
        const margin = obj.size * 1.5;
        if (obj.x < margin) {
          obj.x = margin;
          obj.vx = Math.abs(obj.vx) * 0.8;
        }
        if (obj.x > canvas.width - margin) {
          obj.x = canvas.width - margin;
          obj.vx = -Math.abs(obj.vx) * 0.8;
        }
        if (obj.y < margin) {
          obj.y = margin;
          obj.vy = Math.abs(obj.vy) * 0.8;
        }
        if (obj.y > canvas.height - margin) {
          obj.y = canvas.height - margin;
          obj.vy = -Math.abs(obj.vy) * 0.8;
        }

        // 7. КОЛІЗІЇ
        for (let i = index + 1; i < objects.length; i++) {
          const other = objects[i];
          const dx2 = other.x - obj.x;
          const dy2 = other.y - obj.y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          const minDist = (obj.size + other.size) * 0.9;

          if (dist2 < minDist && dist2 > 0) {
            const angle = Math.atan2(dy2, dx2);
            const targetX = obj.x + Math.cos(angle) * minDist;
            const targetY = obj.y + Math.sin(angle) * minDist;

            const ax = (targetX - other.x) * 0.15;
            const ay = (targetY - other.y) * 0.15;

            obj.vx -= ax;
            obj.vy -= ay;
            other.vx += ax;
            other.vy += ay;

            const overlap = minDist - dist2;
            const moveX = (dx2 / dist2) * (overlap / 2);
            const moveY = (dy2 / dist2) * (overlap / 2);
            obj.x -= moveX;
            obj.y -= moveY;
            other.x += moveX;
            other.y += moveY;
          }
        }

        // 8. МАЛЮВАННЯ
        ctx.save();
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.rotation);

        drawIcon(ctx, obj.icon, obj.size);

        ctx.restore();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Resize
    const handleResize = () => {
      const oldW = canvas.width;
      const oldH = canvas.height;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      objects.forEach((obj) => {
        obj.x = (obj.x / oldW) * canvas.width;
        obj.y = (obj.y / oldH) * canvas.height;
      });
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (contactOpenTimeoutRef.current !== null) {
        window.clearTimeout(contactOpenTimeoutRef.current);
      }
    };
  }, []);

  const handleOpenContactFromProject = () => {
    setIsProjectInfoOpen(false);

    contactOpenTimeoutRef.current = window.setTimeout(() => {
      setIsContactModalOpen(true);
    }, CONTACT_MODAL_OPEN_DELAY_MS);
  };

  return (
    <div className="site-home-hero relative bg-gradient-to-br from-slate-900 via-purple-800 to-pink-800 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ pointerEvents: "auto", touchAction: "pan-y" }}
      />

      <div
        className="site-home-hero-content site-shell relative z-10 flex items-center justify-center"
        style={{ pointerEvents: "none" }}
      >
        <div
          className="text-center max-w-5xl mx-auto space-y-8"
          style={{ pointerEvents: "auto" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={HERO_LETTER_VARIANTS}
              className="text-center w-full overflow-visible"
            >
              <h1 className="site-home-title font-semibold text-white mb-4 leading-tight flex flex-wrap justify-center items-center">
                {heroWords.map((letters, wordIndex) => (
                  <span key={wordIndex} className="inline-block whitespace-nowrap">
                    {letters.map(({ char, hidden }, letterIndex) => (
                      <motion.span
                        key={letterIndex}
                        style={{ display: "inline-block" }}
                        variants={{
                          hidden,
                          visible: {
                            opacity: 1, x: 0, y: 0, rotate: 0, scale: 1,
                            transition: SPRING_LETTER_TRANSITION,
                          },
                        }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                ))}
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="max-w-5xl mx-auto px-4"
              >
                {HERO_SUBTITLES.map((line, index) => (
                  <p
                    key={line}
                    className={`text-sm sm:text-base md:text-2xl lg:text-3xl font-medium md:font-semibold text-purple-200 tracking-normal whitespace-normal ${
                      index === 0
                        ? "xl:text-4xl"
                        : "mt-4 sm:mt-6 md:mt-8 xl:text-3xl"
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Suspense fallback={<div className="h-[72px] w-[200px]" />}>
              <ProjectInfoModal
                open={isProjectInfoOpen}
                onOpenChange={setIsProjectInfoOpen}
                onOpenContact={handleOpenContactFromProject}
              />
            </Suspense>
          </motion.div>

          <ContactModal
            isOpen={isContactModalOpen}
            onClose={() => setIsContactModalOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Suspense fallback={<div className="h-[148px]" />}>
              <AboutAuthorModal />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </div>
  );
});

HeroSection.displayName = "HeroSection";


export default HeroSection;
