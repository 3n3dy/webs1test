import type { Dispatch, SetStateAction } from "react";
import type { MultiStepFormData } from "../../data/surveyFormData";

type StepFieldsProps = {
  formData: MultiStepFormData;
  setFormData: Dispatch<SetStateAction<MultiStepFormData>>;
  agreedToPrivacy: boolean;
  setAgreedToPrivacy: (agreed: boolean) => void;
  setShowPrivacyPolicy: (show: boolean) => void;
};

export default function StepEightFields({
  formData,
  setFormData,
  agreedToPrivacy,
  setAgreedToPrivacy,
  setShowPrivacyPolicy,
}: StepFieldsProps) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Яку одну проблему ви б хотіли вирішити в першу чергу? *
        </label>
        <textarea
          required
          value={formData.mainProblemToSolve}
          onChange={(e) =>
            setFormData({
              ...formData,
              mainProblemToSolve: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none"
          rows={2}
          placeholder="Опишіть головну проблему..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Яка ваша головна мета? *
        </label>
        <select
          required
          value={formData.mainGoal}
          onChange={(e) =>
            setFormData({
              ...formData,
              mainGoal: e.target.value,
              mainGoalOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Звільнити час власника">
            Звільнити час власника
          </option>
          <option value="Збільшити швидкість роботи команди">
            Збільшити швидкість роботи команди
          </option>
          <option value="Зменшити хаос і стрес">
            Зменшити хаос і стрес
          </option>
          <option value="Підготуватися до масштабування">
            Підготуватися до масштабування
          </option>
          <option value="Інше">Інше</option>
        </select>
        {formData.mainGoal === "Інше" && (
          <textarea
            value={formData.mainGoalOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                mainGoalOther: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none mt-2"
            rows={2}
            placeholder="Опишіть вашу мету..."
          />
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Як ви дізналися про ЗВИЧАЇКУ? *
        </label>
        <select
          required
          value={formData.howHeardAbout}
          onChange={(e) =>
            setFormData({
              ...formData,
              howHeardAbout: e.target.value,
              howHeardAboutOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Пошук Google">Пошук Google</option>
          <option value="Рекомендація">Рекомендація</option>
          <option value="Соціальні мережі">
            Соціальні мережі
          </option>
          <option value="Конференція/івент">
            Конференція/івент
          </option>
          <option value="Інше">Інше</option>
        </select>
        {formData.howHeardAbout === "Інше" && (
          <textarea
            value={formData.howHeardAboutOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                howHeardAboutOther: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none mt-2"
            rows={2}
            placeholder="Опишіть звідки дізнались..."
          />
        )}
      </div>

      {/* ✅ ЗМІНЕНО: Бюджет на реорганізацію */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Розрахунковий бюджет на реорганізацію процесів? *
        </label>
        <select
          required
          value={formData.budget}
          onChange={(e) =>
            setFormData({
              ...formData,
              budget: e.target.value,
              budgetOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="10 000 грн">10 000 грн</option>
          <option value="20 000 грн">20 000 грн</option>
          <option value="50 000 грн">50 000 грн</option>
          <option value="100 000 грн">100 000 грн</option>
          <option value="Інше">Інше</option>
        </select>
        {formData.budget === "Інше" && (
          <textarea
            value={formData.budgetOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                budgetOther: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none mt-2"
            rows={2}
            placeholder="Вкажіть ваш бюджет..."
          />
        )}
      </div>

      {/* ✅ ВИДАЛЕНО: preferredFormat */}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Опишіть ідеальну систему роботи вашої компанії*
        </label>
        <textarea
          required
          value={formData.idealSystemDescription}
          onChange={(e) =>
            setFormData({
              ...formData,
              idealSystemDescription: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none"
          rows={2}
          placeholder="Ваше бачення ідеальної системи..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи готові ви на зустріч для детального обговорення
          результатів? *
        </label>
        <select
          required
          value={formData.readyForCall}
          onChange={(e) =>
            setFormData({
              ...formData,
              readyForCall: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, готовий прямо зараз">
            Так, готовий прямо зараз
          </option>
          <option value="Так, протягом тижня">
            Так, протягом тижня
          </option>
          <option value="Поки хочу отримати аналіз письмово">
            Поки хочу отримати аналіз письмово
          </option>
          <option value="Не готовий">Не готовий</option>
        </select>
      </div>

      {/* ✅ НОВИЙ ПУНКТ: Згода з Privacy Policy */}
      <div className="mt-6 p-4 bg-gray-50 rounded-xl">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreedToPrivacy}
            onChange={(e) => setAgreedToPrivacy(e.target.checked)}
            className="w-5 h-5 text-purple-600 rounded mt-0.5 flex-shrink-0"
          />
          <span className="text-sm text-gray-700">
            Відправляючи форму, я автоматично погоджуюсь із{" "}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setShowPrivacyPolicy(true);
              }}
              className="text-purple-600 hover:text-purple-700 underline font-medium"
            >
              Політикою конфіденційності
            </button>{" "}
            та надаю згоду на обробку моїх персональних даних
            включаючи можливість отримання інформаційних
            повідомлень.
          </span>
        </label>
      </div>
    </>
  );
}
