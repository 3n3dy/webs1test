import { useState, memo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronRight,
  ChevronLeft,
  Send,
  Check,
  FileText,
} from "lucide-react";
import {
  createSubmissionTimestamp,
  submitGoogleScriptForm,
} from "../utils/formHelpers";

import { INITIAL_FORM_DATA, type MultiStepFormData } from "../data/surveyFormData";
import StepOneFields from "./survey/StepOneFields";
import StepTwoFields from "./survey/StepTwoFields";
import StepThreeFields from "./survey/StepThreeFields";
import StepFourFields from "./survey/StepFourFields";
import StepFiveFields from "./survey/StepFiveFields";
import StepSixFields from "./survey/StepSixFields";
import StepSevenFields from "./survey/StepSevenFields";
import StepEightFields from "./survey/StepEightFields";

interface MultiStepFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOTAL_STEPS = 8;



const MultiStepFormModal = memo(
  ({ isOpen, onClose }: MultiStepFormModalProps) => {
    const [step, setStep] = useState(1);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const closeTimeoutRef = useRef<number | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
    const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);

    const [formData, setFormData] = useState<MultiStepFormData>(INITIAL_FORM_DATA);

    const resetForm = () => {
      setStep(1);
      setIsSubmitting(false);
      setIsSuccess(false);
      setShowPrivacyPolicy(false);
      setAgreedToPrivacy(false);
      setFormData(INITIAL_FORM_DATA);
    };

    const handleClose = () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }

      resetForm();
      onClose();
    };

    useEffect(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
    }, [step]);

    useEffect(() => {
      return () => {
        if (closeTimeoutRef.current !== null) {
          window.clearTimeout(closeTimeoutRef.current);
        }
      };
    }, []);

    const handleSubmit = async () => {
      if (!agreedToPrivacy) {
        alert("Будь ласка, погодьтесь з Політикою конфіденційності");
        return;
      }

      setIsSubmitting(true);
      try {
        const payload = {
          timestamp: createSubmissionTimestamp(),
          ...formData,
        };

        await submitGoogleScriptForm(payload);
        setIsSuccess(true);
        closeTimeoutRef.current = window.setTimeout(handleClose, 3000);
      } catch (error) {
        console.error("Survey form submission failed", error);
        alert(
          "Помилка відправки. Спробуйте ще раз або зв'яжіться з нами: hanna.ws.g@gmail.com",
        );
      }
      setIsSubmitting(false);
    };

    const nextStep = () => {
      if (step < TOTAL_STEPS) {
        setStep(step + 1);
      }
    };

    const prevStep = () => {
      if (step > 1) {
        setStep(step - 1);
      }
    };

    if (!isOpen) return null;

    return (
      <AnimatePresence>
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-3xl max-w-2xl w-full site-modal-panel max-h-[90dvh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="site-modal-header sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-t-3xl flex items-center justify-between z-10">
              <div>
                <h2 className="text-3xl font-semibold mb-1">
                  Діагностика компанії
                </h2>
                <p className="text-purple-100">Крок {step} з {TOTAL_STEPS}</p>
              </div>
              <button
                onClick={handleClose}
                className="hover:bg-white/20 rounded-full p-2 transition-colors"
              >
                <X size={28} />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="h-2 bg-gray-200">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                initial={{ width: 0 }}
                animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div
              ref={scrollContainerRef}
              className="site-modal-body p-6 flex-1"
            >
              <AnimatePresence mode="wait">
                {/* БЛОК 1: Ідентифікація */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      🏢 Ідентифікація (База)
                    </h3>
                    <StepOneFields formData={formData} setFormData={setFormData} />
                  </motion.div>
                )}

                {/* БЛОК 2: Корпоративна культура */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      ☕ Корпоративна культура та «Звичаї»
                    </h3>
                    <StepTwoFields formData={formData} setFormData={setFormData} />
                  </motion.div>
                )}

                {/* БЛОК 3: Комунікації */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      💬 Комунікації (Інформаційні потоки)
                    </h3>
                    <StepThreeFields formData={formData} setFormData={setFormData} />
                  </motion.div>
                )}

                {/* БЛОК 4: Операційні процеси */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      ⚙️ Операційні процеси та стандарти
                    </h3>
                    <StepFourFields formData={formData} setFormData={setFormData} />
                  </motion.div>
                )}
                {/* БЛОК 5: Управління часом */}
                {step === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      ⏳ Управління часом (Пісочний годинник)
                    </h3>
                    <StepFiveFields formData={formData} setFormData={setFormData} />
                  </motion.div>
                )}

                {/* БЛОК 6: Делегування та контроль */}
                {step === 6 && (
                  <motion.div
                    key="step6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      📊 Делегування та контроль
                    </h3>
                    <StepSixFields formData={formData} setFormData={setFormData} />
                  </motion.div>
                )}

                {/* БЛОК 7: Проблемні зони */}
                {step === 7 && (
                  <motion.div
                    key="step7"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      🔍 Проблемні зони (Діагностика)
                    </h3>
                    <StepSevenFields formData={formData} setFormData={setFormData} />
                  </motion.div>
                )}

                {/* БЛОК 8: Очікування */}
                {step === 8 && !isSuccess && (
                  <motion.div
                    key="step8"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      🎯 Очікування від ЗВИЧАЇКИ
                    </h3>
                    <StepEightFields
                      formData={formData}
                      setFormData={setFormData}
                      agreedToPrivacy={agreedToPrivacy}
                      setAgreedToPrivacy={setAgreedToPrivacy}
                      setShowPrivacyPolicy={setShowPrivacyPolicy}
                    />
                  </motion.div>
                )}

                {/* SUCCESS MESSAGE */}
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check size={40} className="text-green-600" />
                    </div>
                    <h3 className="text-3xl font-semibold text-gray-900 mb-3">
                      Дякуємо!
                    </h3>
                    <p className="text-gray-600 text-lg mb-2">
                      Ваша діагностика відправлена успішно!
                    </p>
                    <p className="text-gray-500">
                      Ми проаналізуємо відповіді та зв'яжемося з вами найближчим
                      часом.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Buttons */}
            {!isSuccess && (
              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-3xl flex gap-4">
                {step > 1 && (
                  <button
                    onClick={prevStep}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    <ChevronLeft size={20} />
                    Назад
                  </button>
                )}

                {step < 8 ? (
                  <button
                    onClick={nextStep}
                    disabled={
                      step === 1 &&
                      (!formData.companyName ||
                        !formData.fullName ||
                        !formData.position ||
                        !formData.contacts ||
                        !formData.phone ||
                        !formData.industry ||
                        !formData.employeeCount ||
                        !formData.companyAge)
                    }
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Далі
                    <ChevronRight size={20} />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting || !agreedToPrivacy}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                        Відправка...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Відправити діагностику
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </motion.div>

          {/* ✅ PRIVACY POLICY POPUP */}
          {showPrivacyPolicy && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
              onClick={() => setShowPrivacyPolicy(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="site-modal-header sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-t-3xl flex items-center justify-between z-10">
                  <h2 className="text-3xl font-semibold flex items-center gap-3">
                    <FileText className="w-8 h-8" />
                    Політика конфіденційності
                  </h2>
                  <button
                    onClick={() => setShowPrivacyPolicy(false)}
                    className="hover:bg-white/20 rounded-full p-2 transition-all"
                  >
                    <X size={28} />
                  </button>
                </div>

                <div className="p-8 space-y-6 text-gray-700 leading-relaxed">
                  {/* Вступ */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border-l-4 border-purple-600">
                    <p className="text-lg text-gray-800">
                      Ми цінуємо вашу довіру та дбаємо про безпеку вашої
                      інформації. Поки ви занурюєтесь у культуру своєї компанії
                      та плануєте її розвиток за чашкою чаю, проект{" "}
                      <strong>«ЗВИЧАЇКА»</strong> забезпечує надійну роботу
                      систем, зокрема й захист ваших даних.
                    </p>
                  </div>

                  {/* Секція 1 */}
                  <section>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-purple-600">1.</span> Загальні
                      положення
                    </h3>
                    <p className="mb-3">
                      Ця Політика визначає порядок збору, обробки та зберігання
                      персональних даних користувачів сайту. Ми розробили її
                      відповідно до:
                    </p>
                    <ul className="space-y-2 pl-4">
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>
                          <a
                            href="https://zakon.rada.gov.ua/laws/show/2297-17#Text"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:text-purple-800 underline font-medium"
                          >
                            Закону України «Про захист персональних даних»
                          </a>
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>
                          <a
                            href="https://gdpr-text.com/uk/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:text-purple-800 underline font-medium"
                          >
                            Загального регламенту про захист даних (GDPR)
                            Європейського Союзу
                          </a>
                        </span>
                      </li>
                    </ul>
                  </section>

                  {/* Секція 2 */}
                  <section>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-purple-600">2.</span> Які дані ми
                      збираємо
                    </h3>
                    <p className="mb-4">
                      Ми збираємо дані лише у випадку, якщо ви вирішили
                      співпрацювати з нами та добровільно надали інформацію
                      через форми зворотного зв'язку або анкети.
                    </p>
                    <div className="space-y-3">
                      <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="font-semibold text-gray-900 mb-2">
                          Персональні дані:
                        </p>
                        <p>
                          Ім'я, прізвище, номер телефону, адреса електронної
                          пошти.
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl">
                        <p className="font-semibold text-gray-900 mb-2">
                          Технічні дані:
                        </p>
                        <p>
                          Сайт автоматично фіксує технічну інформацію
                          (IP-адреса, cookies, дані браузера). Ці дані
                          зберігаються тимчасово та використовуються для
                          коректної роботи сайту, аналітики відвідуваності та
                          захисту від спаму.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Секція 3 */}
                  <section>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-purple-600">3.</span> Мета обробки
                      даних
                    </h3>
                    <p className="mb-3">
                      Ваша інформація допомагає нам зробити співпрацю
                      максимально ефективною:
                    </p>
                    <ul className="space-y-2 pl-4">
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>
                          Надання консультацій та підготовка індивідуальних
                          пропозицій
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>
                          Автоматизація процесів: після заповнення форми ваші
                          дані передаються до нашої внутрішньої системи обліку
                          для систематизації роботи
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>
                          Інформування про послуги, новини проекту та спеціальні
                          пропозиції (у кожному листі ви знайдете кнопку
                          «Відписатися»)
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">•</span>
                        <span>
                          Виконання договірних та переддоговірних зобов'язань
                        </span>
                      </li>
                    </ul>
                  </section>

                  {/* Секція 4 */}
                  <section>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-purple-600">4.</span> Зберігання та
                      захист інформації
                    </h3>
                    <p className="mb-4">
                      Ми використовуємо сучасні стандарти захисту для вашого
                      спокою:
                    </p>
                    <div className="space-y-3">
                      <div className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400">
                        <p className="font-semibold text-gray-900 mb-2">
                          🔒 Захищене з'єднання:
                        </p>
                        <p>
                          Передача даних із сайту здійснюється через
                          SSL-шифрування.
                        </p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400">
                        <p className="font-semibold text-gray-900 mb-2">
                          💾 Внутрішня система обліку:
                        </p>
                        <p>
                          Після відправлення дані автоматично потрапляють до
                          нашої внутрішньої системи обліку клієнтів, побудованої
                          на базі захищених хмарних сервісів Google та CRM.
                        </p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-xl border-l-4 border-purple-400">
                        <p className="font-semibold text-gray-900 mb-2">
                          🛡️ Обмежений доступ:
                        </p>
                        <p>
                          Доступ до бази даних мають лише авторизовані
                          спеціалісти проекту «ЗВИЧАЇКА» із застосуванням
                          двофакторної автентифікації. Ми не зберігаємо
                          персональні дані на сервері сайту довше, ніж це
                          необхідно для їх технічної передачі в систему обліку.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Секція 5 */}
                  <section>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-purple-600">5.</span> Передача
                      третім сторонам
                    </h3>
                    <p>
                      Ми <strong>не продаємо і не передаємо</strong> ваші дані
                      третім особам без вашої згоди, за винятком випадків,
                      передбачених законодавством України, або використання
                      технічних сервісів (CRM, Google Workspace), які
                      забезпечують процес зберігання та обробки даних на умовах
                      конфіденційності.
                    </p>
                  </section>

                  {/* Секція 6 */}
                  <section>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-purple-600">6.</span> Ваші права
                    </h3>
                    <p className="mb-3">
                      Як суб'єкт персональних даних, ви маєте право:
                    </p>
                    <ul className="space-y-2 pl-4">
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">✓</span>
                        <span>
                          Знати, які дані ми обробляємо, та отримати до них
                          доступ
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">✓</span>
                        <span>
                          Вимагати виправлення або повного видалення ваших даних
                          із нашої системи
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">✓</span>
                        <span>
                          Відкликати згоду на обробку даних у будь-який момент
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-purple-600 mt-1">✓</span>
                        <span>Відмовитися від маркетингових повідомлень</span>
                      </li>
                    </ul>
                  </section>

                  {/* Секція 7 */}
                  <section>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-purple-600">7.</span> Термін
                      зберігання
                    </h3>
                    <p>
                      Дані зберігаються протягом періоду, необхідного для
                      досягнення цілей обробки, або до моменту відкликання вашої
                      згоди.
                    </p>
                  </section>

                  {/* Секція 8 - Контакти */}
                  <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-2xl">
                    <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                      <span>8.</span> Контактна інформація
                    </h3>
                    <p className="mb-3">
                      З питань конфіденційності та обробки даних звертайтесь:
                    </p>
                    <div className="space-y-2">
                      <p>
                        <strong>Email:</strong>{" "}
                        <a
                          href="mailto:hanna.ws.g@gmail.com"
                          className="underline hover:text-purple-200 transition-colors"
                        >
                          hanna.ws.g@gmail.com
                        </a>
                      </p>
                      <p>
                        <strong>Телефон:</strong>{" "}
                        <a
                          href="tel:+380950571649"
                          className="underline hover:text-purple-200 transition-colors"
                        >
                          +380 95 057 16 49
                        </a>
                      </p>
                    </div>
                  </section>

                  {/* Останнє оновлення */}
                  <section className="bg-gray-100 p-5 rounded-xl border-t-4 border-gray-300">
                    <p className="text-sm text-gray-700">
                      <strong className="text-gray-900">
                        Останнє оновлення:
                      </strong>{" "}
                      01 лютого 2026 р.
                      <br />
                      <span className="text-gray-600">
                        Ми залишаємо за собою право оновлювати цю політику.
                        Зміни набувають чинності з моменту публікації на сайті.
                      </span>
                    </p>
                  </section>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </AnimatePresence>
    );
  },
);

MultiStepFormModal.displayName = "MultiStepFormModal";

export default MultiStepFormModal;
