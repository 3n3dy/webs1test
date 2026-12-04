import type { Dispatch, SetStateAction } from "react";
import type { MultiStepFormData } from "../../data/surveyFormData";

type StepFieldsProps = {
  formData: MultiStepFormData;
  setFormData: Dispatch<SetStateAction<MultiStepFormData>>;
};

export default function StepThreeFields({ formData, setFormData }: StepFieldsProps) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Де відбувається основне робоче спілкування? *
        </label>
        <input
          type="text"
          required
          value={formData.mainCommunicationChannel}
          onChange={(e) =>
            setFormData({
              ...formData,
              mainCommunicationChannel: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="Telegram, Email, Viber, Slack, CRM..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи часто виникають ситуації «я цього не чув» або «мені
          не казали»? *
        </label>
        <select
          required
          value={formData.hasInfoGaps}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasInfoGaps: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Дуже часто">Дуже часто</option>
          <option value="Іноді">Іноді</option>
          <option value="Рідко">Рідко</option>
          <option value="Практично ніколи">
            Практично ніколи
          </option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи використовуєте ви таск-менеджери? *
        </label>
        <select
          required
          value={formData.usesTaskManagers}
          onChange={(e) =>
            setFormData({
              ...formData,
              usesTaskManagers: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, активно (Asana, Trello, Jira)">
            Так, активно (Asana, Trello, Jira)
          </option>
          <option value="Використовуємо, але не всі">
            Використовуємо, але не всі
          </option>
          <option value="Пробували, але не прижилося">
            Пробували, але не прижилося
          </option>
          <option value="Ні, все в месенджерах">
            Ні, все в месенджерах
          </option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Скільки часу в день керівник витрачає на роз'яснення
          завдань вручну? *
        </label>
        <select
          required
          value={formData.timeSpentExplaining}
          onChange={(e) =>
            setFormData({
              ...formData,
              timeSpentExplaining: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Менше години">Менше години</option>
          <option value="1-2 години">1-2 години</option>
          <option value="3-4 години">3-4 години</option>
          <option value="5+ годин (більшу частину дня)">
            5+ годин (більшу частину дня)
          </option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи є у вас єдина база знань/регламентів? *
        </label>
        <select
          required
          value={formData.hasKnowledgeBase}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasKnowledgeBase: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, систематизована (Wiki, Notion)">
            Так, систематизована (Wiki, Notion)
          </option>
          <option value="Є файли на Google Drive">
            Є файли на Google Drive
          </option>
          <option value="Частково, розкидано">
            Частково, розкидано
          </option>
          <option value="Ні, все в головах">
            Ні, все в головах
          </option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи проводяться у вас регулярні зустрічі 1-на-1 з
          персоналом? *
        </label>
        <select
          required
          value={formData.hasOneOnOneMeetings}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasOneOnOneMeetings: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, регулярно">Так, регулярно</option>
          <option value="Іноді">Іноді</option>
          <option value="Тільки при проблемах">
            Тільки при проблемах
          </option>
          <option value="Ні, не проводяться">
            Ні, не проводяться
          </option>
        </select>
      </div>
    </>
  );
}
