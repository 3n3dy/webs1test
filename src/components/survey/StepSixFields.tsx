import type { Dispatch, SetStateAction } from "react";
import type { MultiStepFormData } from "../../data/surveyFormData";

type StepFieldsProps = {
  formData: MultiStepFormData;
  setFormData: Dispatch<SetStateAction<MultiStepFormData>>;
};

export default function StepSixFields({ formData, setFormData }: StepFieldsProps) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи довіряє керівництво команді приймати рішення
          самостійно? *
        </label>
        <select
          required
          value={formData.trustsTeam}
          onChange={(e) =>
            setFormData({
              ...formData,
              trustsTeam: e.target.value,
              trustsTeamOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, повністю">Так, повністю</option>
          <option value="Частково, залежить від ситуації">
            Частково, залежить від ситуації
          </option>
          <option value="Рідко">Рідко</option>
          <option value="Ні, всі рішення через керівника">
            Ні, всі рішення через керівника
          </option>
          <option value="Інше">Інше</option>
        </select>
        {formData.trustsTeam === "Інше" && (
          <textarea
            value={formData.trustsTeamOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                trustsTeamOther: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none mt-2"
            rows={2}
            placeholder="Опишіть вашу ситуацію..."
          />
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи є система звітності? *
        </label>
        <select
          required
          value={formData.hasReportingSystem}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasReportingSystem: e.target.value,
              hasReportingSystemOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, щоденна">Так, щоденна</option>
          <option value="Так, щотижнева">Так, щотижнева</option>
          <option value="Періодично">Періодично</option>
          <option value="Ні, немає системи">
            Ні, немає системи
          </option>
          <option value="Інше">Інше</option>
        </select>
        {formData.hasReportingSystem === "Інше" && (
          <textarea
            value={formData.hasReportingSystemOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                hasReportingSystemOther: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none mt-2"
            rows={2}
            placeholder="Опишіть вашу ситуацію..."
          />
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи зафіксовані KPI для кожної посади? *
        </label>
        <select
          required
          value={formData.hasKPIs}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasKPIs: e.target.value,
              hasKPIsOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, для всіх">Так, для всіх</option>
          <option value="Для частини посад">
            Для частини посад
          </option>
          <option value="Тільки для продажів">
            Тільки для продажів
          </option>
          <option value="Ні, немає">Ні, немає</option>
          <option value="Інше">Інше</option>
        </select>
        {formData.hasKPIs === "Інше" && (
          <textarea
            value={formData.hasKPIsOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                hasKPIsOther: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none mt-2"
            rows={2}
            placeholder="Опишіть вашу ситуацію..."
          />
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Як вимірюється успіх роботи адміністративного персоналу?
          *
        </label>
        <textarea
          required
          value={formData.howMeasureAdminSuccess}
          onChange={(e) =>
            setFormData({
              ...formData,
              howMeasureAdminSuccess: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none"
          rows={2}
          placeholder="Опишіть критерії оцінки..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи отримує персонал зворотний зв'язок щодо своєї роботи?
          *
        </label>
        <select
          required
          value={formData.feedbackFrequency}
          onChange={(e) =>
            setFormData({
              ...formData,
              feedbackFrequency: e.target.value,
              feedbackFrequencyOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Регулярно (щотижня/щомісяця)">
            Регулярно (щотижня/щомісяця)
          </option>
          <option value="Іноді">Іноді</option>
          <option value="Тільки при проблемах">
            Тільки при проблемах
          </option>
          <option value="Рідше ніж раз на рік">
            Рідше ніж раз на рік
          </option>
          <option value="Інше">Інше</option>
        </select>
        {formData.feedbackFrequency === "Інше" && (
          <textarea
            value={formData.feedbackFrequencyOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                feedbackFrequencyOther: e.target.value,
              })
            }
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none mt-2"
            rows={2}
            placeholder="Опишіть вашу ситуацію..."
          />
        )}
      </div>
    </>
  );
}
