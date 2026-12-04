import type { Dispatch, SetStateAction } from "react";
import type { MultiStepFormData } from "../../data/surveyFormData";

type StepFieldsProps = {
  formData: MultiStepFormData;
  setFormData: Dispatch<SetStateAction<MultiStepFormData>>;
};

export default function StepFiveFields({ formData, setFormData }: StepFieldsProps) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи дотримуються в компанії дедлайнів? (від 1 до 10) *
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="1"
            max="10"
            value={formData.deadlineAdherence || 5}
            onChange={(e) =>
              setFormData({
                ...formData,
                deadlineAdherence: e.target.value,
              })
            }
            className="flex-1"
          />
          <span className="text-2xl font-semibold text-purple-600 w-12 text-center">
            {formData.deadlineAdherence || 5}
          </span>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Ніколи</span>
          <span>Завжди</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи є у працівників чіткий графік роботи? *
        </label>
        <select
          required
          value={formData.hasWorkSchedule}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasWorkSchedule: e.target.value,
              hasWorkScheduleOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, чіткий графік">
            Так, чіткий графік
          </option>
          <option value="Гнучкий графік">Гнучкий графік</option>
          <option value="Умовний графік">Умовний графік</option>
          <option value="Постійні овертайми">
            Постійні овертайми
          </option>
          <option value="Інше">Інше</option>
        </select>
        {formData.hasWorkSchedule === "Інше" && (
          <textarea
            value={formData.hasWorkScheduleOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                hasWorkScheduleOther: e.target.value,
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
          Який відсоток часу власник займається операційкою, а не
          стратегією? *
        </label>
        <select
          required
          value={formData.ownerOperationalPercent}
          onChange={(e) =>
            setFormData({
              ...formData,
              ownerOperationalPercent: e.target.value,
              ownerOperationalPercentOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="0-20% (в основному стратегія)">
            0-20% (в основному стратегія)
          </option>
          <option value="20-50% (збалансовано)">
            20-50% (збалансовано)
          </option>
          <option value="50-80% (більше операційки)">
            50-80% (більше операційки)
          </option>
          <option value="80-100% (постійно в операційці)">
            80-100% (постійно в операційці)
          </option>
          <option value="Інше">Інше</option>
        </select>
        {formData.ownerOperationalPercent === "Інше" && (
          <textarea
            value={formData.ownerOperationalPercentOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                ownerOperationalPercentOther: e.target.value,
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
          Чи існують у вас регламентовані перерви? *
        </label>
        <select
          required
          value={formData.hasScheduledBreaks}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasScheduledBreaks: e.target.value,
              hasScheduledBreaksOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, є чіткі перерви">
            Так, є чіткі перерви
          </option>
          <option value="Неформально, коли хто хоче">
            Неформально, коли хто хоче
          </option>
          <option value="Рідко встигаємо">Рідко встигаємо</option>
          <option value="Немає взагалі">Немає взагалі</option>
          <option value="Інше">Інше</option>
        </select>
        {formData.hasScheduledBreaks === "Інше" && (
          <textarea
            value={formData.hasScheduledBreaksOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                hasScheduledBreaksOther: e.target.value,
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
