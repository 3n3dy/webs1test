import type { Dispatch, SetStateAction } from "react";
import type { MultiStepFormData } from "../../data/surveyFormData";

type StepFieldsProps = {
  formData: MultiStepFormData;
  setFormData: Dispatch<SetStateAction<MultiStepFormData>>;
};

export default function StepFourFields({ formData, setFormData }: StepFieldsProps) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи описані ключові бізнес-процеси у вигляді схем чи
          інструкцій? *
        </label>
        <select
          required
          value={formData.hasProcessDocumentation}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasProcessDocumentation: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, детально">Так, детально</option>
          <option value="Частково">Частково</option>
          <option value="Тільки основні">Тільки основні</option>
          <option value="Ні, нічого не описано">
            Ні, нічого не описано
          </option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Хто контролює якість виконання завдань? *
        </label>
        <input
          type="text"
          required
          value={formData.whoControlsQuality}
          onChange={(e) =>
            setFormData({
              ...formData,
              whoControlsQuality: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="Власник, керівник відділу, кожен сам..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи часто виникають «пожежі», які доводиться гасити
          власнику особисто? *
        </label>
        <select
          required
          value={formData.hasFirefighting}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasFirefighting: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Щодня">Щодня</option>
          <option value="Кілька разів на тиждень">
            Кілька разів на тиждень
          </option>
          <option value="Іноді">Іноді</option>
          <option value="Рідко">Рідко</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Чи замінна кожна людина в команді? *
        </label>
        <select
          required
          value={formData.hasIrreplaceable}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasIrreplaceable: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, процеси дозволяють швидко замінити">
            Так, процеси дозволяють швидко замінити
          </option>
          <option value="Частково, деякі замінні">
            Частково, деякі замінні
          </option>
          <option value="Є 1-2 'зірки', без яких все зупиниться">
            Є 1-2 'зірки', без яких все зупиниться
          </option>
          <option value="Кожен незамінний">
            Кожен незамінний
          </option>
        </select>
      </div>

      {/* ✅ ЗМІНЕНО: SELECT замість textarea */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Як ви передаєте справи, якщо людина йде у відпустку? *
        </label>
        <select
          required
          value={formData.howHandleVacations}
          onChange={(e) =>
            setFormData({
              ...formData,
              howHandleVacations: e.target.value,
              howHandleVacationsOther: "",
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Є система де все чітко видно, проблем немає">
            Є система де все чітко видно, проблем немає
          </option>
          <option value="Працівник змушений описати все від А до Я перед відпусткою">
            Працівник змушений описати все від А до Я перед
            відпусткою
          </option>
          <option value="В останній день комусь швидко передаються справи">
            В останній день комусь швидко передаються справи
          </option>
          <option value="Інше">Інше</option>
        </select>
        {/* ✅ ДОДАНО: Текстове поле для "Інше" */}
        {formData.howHandleVacations === "Інше" && (
          <textarea
            value={formData.howHandleVacationsOther}
            onChange={(e) =>
              setFormData({
                ...formData,
                howHandleVacationsOther: e.target.value,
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
          Чи є чіткий розподіл зон відповідальності? *
        </label>
        <select
          required
          value={formData.hasClearResponsibilities}
          onChange={(e) =>
            setFormData({
              ...formData,
              hasClearResponsibilities: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Так, все чітко">Так, все чітко</option>
          <option value="В цілому так">В цілому так</option>
          <option value="Частково, є перетини">
            Частково, є перетини
          </option>
          <option value="Ні, часто незрозуміло хто за що відповідає">
            Ні, часто незрозуміло хто за що відповідає
          </option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Наскільки часто робочі завдання дублюються різними
          людьми? *
        </label>
        <select
          required
          value={formData.taskDuplicationFrequency}
          onChange={(e) =>
            setFormData({
              ...formData,
              taskDuplicationFrequency: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="Часто">Часто</option>
          <option value="Іноді">Іноді</option>
          <option value="Рідко">Рідко</option>
          <option value="Практично ніколи">
            Практично ніколи
          </option>
        </select>
      </div>
    </>
  );
}
