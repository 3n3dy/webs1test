import type { Dispatch, SetStateAction } from "react";
import type { MultiStepFormData } from "../../data/surveyFormData";

type StepFieldsProps = {
  formData: MultiStepFormData;
  setFormData: Dispatch<SetStateAction<MultiStepFormData>>;
};

export default function StepSevenFields({ formData, setFormData }: StepFieldsProps) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Що є головною причиною стресу в колективі? *
        </label>
        <textarea
          required
          value={formData.mainStressSource}
          onChange={(e) =>
            setFormData({
              ...formData,
              mainStressSource: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none"
          rows={2}
          placeholder="Дедлайни, невизначеність, перевантаження..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи є у вас «текучка» кадрів? *
        </label>
        <select
          required
          value={formData.hasTurnover}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasTurnover: e.target.value,
              hasTurnoverOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Висока (часто звільняються)">
            Висока (часто звільняються)
          </option>
          <option value="Середня">Середня</option>
          <option value="Низька">Низька</option>
          <option value="Практично немає">Практично немає</option>
          <option value="Інше">Інше</option>
        </select>
        {formData.hasTurnover === "Інше" && (
          <textarea
            value={formData.hasTurnoverOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                hasTurnoverOther: e.target.value,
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
          Наскільки швидко приймаються рішення в компанії? *
        </label>
        <select
          required
          value={formData.decisionSpeed}
          onChange={(e) =>
            setFormData({
              ...formData,
              decisionSpeed: e.target.value,
              decisionSpeedOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Години">Години</option>
          <option value="Дні">Дні</option>
          <option value="Тижні">Тижні</option>
          <option value="Місяці">Місяці</option>
          <option value="Інше">Інше</option>
        </select>
        {formData.decisionSpeed === "Інше" && (
          <textarea
            value={formData.decisionSpeedOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                decisionSpeedOther: e.target.value,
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
          Чи часто завдання «губляться» у чатах? *
        </label>
        <select
          required
          value={formData.tasksLostInChats}
          onChange={(e) =>
            setFormData({
              ...formData,
              tasksLostInChats: e.target.value,
              tasksLostInChatsOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Дуже часто">Дуже часто</option>
          <option value="Іноді">Іноді</option>
          <option value="Рідко">Рідко</option>
          <option value="Ніколи">Ніколи</option>
          <option value="Інше">Інше</option>
        </select>
        {formData.tasksLostInChats === "Інше" && (
          <textarea
            value={formData.tasksLostInChatsOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                tasksLostInChatsOther: e.target.value,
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
          Чи відчуваєте ви опір команди при впровадженні нових
          правил? *
        </label>
        <select
          required
          value={formData.resistanceToNewRules}
          onChange={(e) =>
            setFormData({
              ...formData,
              resistanceToNewRules: e.target.value,
              resistanceToNewRulesOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, сильний опір">
            Так, сильний опір
          </option>
          <option value="Частково">Частково</option>
          <option value="Мінімальний">Мінімальний</option>
          <option value="Ні, команда відкрита до змін">
            Ні, команда відкрита до змін
          </option>
          <option value="Інше">Інше</option>
        </select>
        {formData.resistanceToNewRules === "Інше" && (
          <textarea
            value={formData.resistanceToNewRulesOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                resistanceToNewRulesOther: e.target.value,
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
          Чи є у вас конфлікти між відділами? *
        </label>
        <select
          required
          value={formData.hasDepartmentConflicts}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasDepartmentConflicts: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, регулярно">Так, регулярно</option>
          <option value="Іноді">Іноді</option>
          <option value="Рідко">Рідко</option>
          <option value="Немає">Немає</option>
        </select>
      </div>
    </>
  );
}
