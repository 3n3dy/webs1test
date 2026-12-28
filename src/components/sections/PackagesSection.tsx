import { useCallback, memo, useMemo, useState } from "react";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import {
  packageDetailColumns,
  servicePackages,
  type ServicePackage,
} from "../../data/packages";

type PackageGradientMap = Record<number, string>;

const ACTIVE_PACKAGE_GRADIENTS: PackageGradientMap = {
  0: "from-gray-900 via-purple-900 to-purple-800",
  1: "from-purple-900 via-purple-800 to-purple-900",
  2: "from-purple-800 to-gray-950",
};

const getActivePackageGradient = (activePackage: number | null) => {
  if (activePackage === null) {
    return "";
  }

  return ACTIVE_PACKAGE_GRADIENTS[activePackage] ?? ACTIVE_PACKAGE_GRADIENTS[2];
};

const getPackageDetailsByColumn = (activePackage: number, columnIndex: number) =>
  packageDetailColumns[activePackage * 3 + columnIndex]?.items ?? [];

// Секція пакетів
const PackagesSection = memo(() => {
  const [activePackage, setActivePackage] = useState<number | null>(null);
  const activePackageGradient = useMemo(
    () => getActivePackageGradient(activePackage),
    [activePackage],
  );

  const toggleCard = useCallback((index: number) => {
    setActivePackage((prev) => (prev === index ? null : index));
  }, []);

  return (
    <div
      id="packages"
      className="site-section scroll-mt-20 bg-gradient-to-b from-white to-purple-50"
    >
      <div className="site-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="site-section-heading text-center"
        >
          <h2 className="site-heading font-semibold text-gray-900 mb-5">
            Оберіть свій <span className="text-stone-600">шлях</span>
          </h2>
          <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Від базової структури до повної автоматизації
          </p>
        </motion.div>

        <div
          className={`${activePackage !== null ? "rounded-3xl overflow-hidden shadow-2xl" : ""} relative`}
        >
          {activePackage !== null && (
            <div
              className={`absolute inset-0 bg-gradient-to-r ${activePackageGradient} z-0 rounded-3xl`}
            ></div>
          )}

          {activePackage !== null && (
            <div className="relative z-10 pt-10 pb-8 px-8">
              <button type="button" onClick={() => setActivePackage(null)} className="absolute right-4 top-4 rounded-xl border border-white/30 px-3 py-2 text-sm text-white hover:bg-white/10">
                Закрити
              </button>
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-16 h-0.5 bg-white/30"></div>
                <span className="text-white/60 text-sm uppercase tracking-wider">
                  Пакет послуг
                </span>
                <div className="w-16 h-0.5 bg-white/30"></div>
              </div>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white text-center mb-6">
                {servicePackages[activePackage].name}
              </h3>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent mx-auto rounded-full"></div>
            </div>
          )}

          <div
            data-expanded={activePackage !== null}
            className={`site-package-grid grid transition-all duration-500 ${activePackage !== null ? "gap-0" : "gap-8"
              } ${activePackage !== null ? "relative z-10" : ""}`}
          >
            {servicePackages.map((pkg: ServicePackage, pkgIndex) => {
              const isFlipped = activePackage !== null;

              return (
                <motion.div
                  key={pkgIndex}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: pkgIndex * 0.1 }}
                  className="flip-card-container"
                >
                  <div
                    className={`flip-card-inner ${isFlipped ? "flipped" : ""}`}
                    style={{ minHeight: isFlipped ? "650px" : "auto" }}
                    onClick={() => toggleCard(pkgIndex)}
                  >
                    {/* FRONT */}
                    <div
                      className={`flip-card-front w-full bg-white rounded-3xl shadow-xl cursor-pointer flex flex-col ${pkg.popular ? "ring-4 ring-purple-500" : ""
                        } ${isFlipped ? "absolute inset-0" : "relative"}`}
                    >
                      <div className="p-6 lg:p-8 flex flex-col h-full">
                        {pkg.badge && (
                          <div
                            className={`inline-block px-4 py-2 bg-gradient-to-r ${pkg.color} text-white rounded-xl text-sm font-semibold mb-4 w-fit`}
                          >
                            {pkg.badge}
                          </div>
                        )}

                        <h3 className="text-2xl lg:text-3xl font-semibold text-gray-900 mb-2 line-clamp-2">
                          {pkg.name}
                        </h3>

                        <p className="text-3xl lg:text-4xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                          {pkg.price}
                        </p>

                        <ul className="space-y-3 mb-8 flex-1">
                          {pkg.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-sm lg:text-base text-gray-700">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <button
                          className={`w-full py-4 bg-gradient-to-r ${pkg.color} text-white rounded-xl font-semibold hover:shadow-lg transition-all mt-auto`}
                        >
                          Натисніть для деталей
                        </button>
                      </div>
                    </div>

                    {/* BACK - ✅ УМОВНА ВИСОТА */}
                    <div
                      className={`flip-card-back absolute w-full p-6 lg:p-8 text-white relative z-10 transition-all duration-500 overflow-y-auto ${activePackage !== null
                          ? pkgIndex === 0
                            ? "rounded-l-3xl"
                            : pkgIndex === 2
                              ? "rounded-r-3xl"
                              : ""
                          : "rounded-3xl"
                        }`}
                      style={{
                        boxShadow: "0 0 25px rgba(255, 255, 255, 0.12)",
                        minHeight: isFlipped ? "650px" : "0", // ✅ ТІЛЬКИ КОЛИ ПЕРЕВЕРНУТА
                        height: isFlipped ? "auto" : "0", // ✅ ПРИХОВАНА ДО ФЛИПУ
                        opacity: isFlipped ? 1 : 0, // ✅ НЕВИДИМА ДО ФЛИПУ
                      }}
                    >
                      {activePackage !== null && (
                        <div className="w-full h-full flex flex-col">
                          <div className="space-y-5 overflow-y-auto flex-1">
                            {getPackageDetailsByColumn(activePackage, pkgIndex).map(
                              (item, idx) => (
                                <div
                                  key={idx}
                                  className="p-4 lg:p-6 bg-white/10 rounded-xl hover:bg-white/15 transition-all"
                                >
                                  <p className="font-semibold text-lg lg:text-xl mb-3">
                                    {item.label}
                                  </p>
                                  <p className="text-white/90 text-sm lg:text-base leading-relaxed">
                                    {item.value}
                                  </p>
                                </div>
                              ),
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});

PackagesSection.displayName = "PackagesSection";


export default PackagesSection;
