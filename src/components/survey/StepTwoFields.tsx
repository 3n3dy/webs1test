import type { Dispatch, SetStateAction } from "react";
import type { MultiStepFormData } from "../../data/surveyFormData";

type StepFieldsProps = {
  formData: MultiStepFormData;
  setFormData: Dispatch<SetStateAction<MultiStepFormData>>;
};

export default function StepTwoFields({ formData, setFormData }: StepFieldsProps) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи є у компанії прописана місія та цінності, які знають
          усі працівники? *
        </label>
        <select
          required
          value={formData.hasMissionValues}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasMissionValues: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, є і всі знають">
            Так, є і всі знають
          </option>
          <option value="Є, але не всі знають">
            Є, але не всі знають
          </option>
          <option value="В процесі створення">
            В процесі створення
          </option>
          <option value="Ні, немає">Ні, немає</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Як часто у вас відбуваються спільні неформальні заходи?
          *
        </label>
        <select
          required
          value={formData.informalEventsFrequency}
          onChange={(e) =>
            setFormData({
              ...formData,
              informalEventsFrequency: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Щодня (чай/кава)">
            Щодня (чай/кава)
          </option>
          <option value="Щотижня">Щотижня</option>
          <option value="Щомісяця">Щомісяця</option>
          <option value="Раз на кілька місяців">
            Раз на кілька місяців
          </option>
          <option value="Практично ніколи">
            Практично ніколи
          </option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи існують у вас «ритуали»? (ранкові наради, підсумки
          тижня) *
        </label>
        <select
          required
          value={formData.hasRituals}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasRituals: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, регулярно">Так, регулярно</option>
          <option value="Іноді">Іноді</option>
          <option value="Ні, немає">Ні, немає</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Як би ви описали атмосферу в колективі трьома словами? *
        </label>
        <input
          type="text"
          required
          value={formData.teamAtmosphere}
          onChange={(e) =>
            setFormData({
              ...formData,
              teamAtmosphere: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="Дружня, динамічна, стресова..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи є у вас «книга новачка» (Onboarding)? *
        </label>
        <select
          required
          value={formData.hasOnboarding}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasOnboarding: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, детальна">Так, детальна</option>
          <option value="Є базова інформація">
            Є базова інформація
          </option>
          <option value="Ні, все усно">Ні, все усно</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Наскільки легко новий співробітник адаптується? (від 1
          до 10) *
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="1"
            max="10"
            value={formData.onboardingEase || 5}
            onChange={(e) =>
              setFormData({
                ...formData,
                onboardingEase: e.target.value,
              })
            }
            className="flex-1"
          />
          <span className="text-2xl font-semibold text-purple-600 w-12 text-center">
            {formData.onboardingEase || 5}
          </span>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Дуже складно</span>
          <span>Дуже легко</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи знають працівники, до кого йти з ідеєю щодо
          покращення роботи? *
        </label>
        <select
          required
          value={formData.knowsWhereToGoWithIdeas}
          onChange={(e) =>
            setFormData({
              ...formData,
              knowsWhereToGoWithIdeas: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, це зрозуміло">
            Так, це зрозуміло
          </option>
          <option value="Частково">Частково</option>
          <option value="Ні, не знають">Ні, не знають</option>
        </select>
      </div>
    </>
  );
}
