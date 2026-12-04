import type { Dispatch, SetStateAction } from "react";
import type { MultiStepFormData } from "../../data/surveyFormData";
import { sanitizePhoneInput } from "../../utils/formHelpers";

type StepFieldsProps = {
  formData: MultiStepFormData;
  setFormData: Dispatch<SetStateAction<MultiStepFormData>>;
};

export default function StepOneFields({ formData, setFormData }: StepFieldsProps) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Назва вашої компанії *
        </label>
        <input
          type="text"
          required
          value={formData.companyName}
          onChange={(e) =>
            setFormData({
              ...formData,
              companyName: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="ТОВ 'ТОВЧИК'"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ПІБ особи, яка заповнює анкету *
        </label>
        <input
          type="text"
          required
          value={formData.fullName}
          onChange={(e) =>
            setFormData({ ...formData, fullName: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="Українець Воля Соняшникович"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Ваша роль/посада в компанії *
        </label>
        <input
          type="text"
          required
          value={formData.position}
          onChange={(e) =>
            setFormData({ ...formData, position: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="Директор / Власник / HR-менеджер"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Контакти для зв'язку (Email/Telegram) *
        </label>
        <input
          type="text"
          required
          value={formData.contacts}
          onChange={(e) =>
            setFormData({ ...formData, contacts: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="individual@company.com або @username"
        />
      </div>

      {/* ✅ НОВИЙ ПУНКТ: Номер телефону */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Номер мобільного телефону *
        </label>
        <input
          type="tel"
          required
          value={formData.phone}
          onChange={(e) => {
            setFormData({
              ...formData,
              phone: sanitizePhoneInput(e.target.value),
            });
          }}
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="380950571649"
          pattern="380[0-9]{9}"
        />
        <p className="text-xs text-gray-500 mt-1">
          Формат: 380XXXXXXXXX
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Сфера діяльності (ніша) *
        </label>
        <input
          type="text"
          required
          value={formData.industry}
          onChange={(e) =>
            setFormData({ ...formData, industry: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
          placeholder="IT, Маркетинг, Виробництво, Послуги..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Кількість співробітників у штаті *
        </label>
        <select
          required
          value={formData.employeeCount}
          onChange={(e) =>
            setFormData({
              ...formData,
              employeeCount: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="1-5 осіб">1-5 осіб</option>
          <option value="6-15 осіб">6-15 осіб</option>
          <option value="16-30 осіб">16-30 осіб</option>
          <option value="31-50 осіб">31-50 осіб</option>
          <option value="Більше 50 осіб">Більше 50 осіб</option>
        </select>
      </div>

      {/* ✅ ЗМІНЕНО: Вік компанії */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Вік компанії на ринку *
        </label>
        <select
          required
          value={formData.companyAge}
          onChange={(e) =>
            setFormData({
              ...formData,
              companyAge: e.target.value,
            })
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
        >
          <option value="">Оберіть...</option>
          <option value="до року">до року</option>
          <option value="1-4">1-4</option>
          <option value="5 років">5 років</option>
          <option value="понад 5 років">понад 5 років</option>
        </select>
      </div>
    </>
  );
}
