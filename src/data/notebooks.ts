export type NotebookGalleryImage = {
  src: string;
  alt: string;
};

export type NotebookProduct = {
  id: string;
  title: string;
  type: "Блокнот" | "Шаблон сторінки";
  description: string;
  format: string;
  orientation: string;
  downloadLink: string;
  files?: { url: string; name: string }[];
  gallery: NotebookGalleryImage[];
  active: boolean;
};

// Додавайте нові продукти сюди. Для Google Drive вставляйте звичайне share-посилання.
export const notebooks: NotebookProduct[] = [
  {
    id: "day-in-order",
    title: "День у системі",
    type: "Шаблон сторінки",
    description:
      "Односторінковий планер для трьох головних фокусів, плану дня, задач і нотаток.",
    format: "PDF · 1 сторінка",
    orientation: "A4, вертикальна",
    downloadLink: "/notebooks/day-in-order.pdf",
    gallery: [
      {
        src: "/notebooks/day-in-order-preview.png",
        alt: "Попередній перегляд сторінки планера «День у системі»",
      },
    ],
    active: true,
  },
];

export const notebookInstructions = {
  ipad: [
    "Завантажте PDF у Файли або відкрийте його з папки «Завантаження».",
    "У меню «Поділитися» виберіть Goodnotes, Notability, Noteshelf або Penly.",
    "Додайте сторінку до потрібного блокнота й пишіть Apple Pencil.",
  ],
  android: [
    "Знайдіть PDF у папці «Завантаження» або відкрийте його з браузера.",
    "Імпортуйте файл у Samsung Notes, Penly, Noteshelf чи Xodo.",
    "Збережіть сторінку в блокнот і заповнюйте стилусом.",
  ],
};

export const notebookApps = [
  "iPadOS",
  "Android",
  "Goodnotes",
  "Notability",
  "Samsung Notes",
  "Noteshelf",
  "Penly",
  "Xodo",
];

export const notebookFaq = [
  {
    question: "Як завантажити файл на iPad або Android-планшет?",
    answer:
      "Натисніть «Завантажити макет». PDF збережеться на пристрій. На iPad відкрийте його з Файлів, на Android — із папки «Завантаження», а потім імпортуйте в застосунок для нотаток.",
  },
  {
    question: "Як додати сторінку у вже наявний блокнот?",
    answer:
      "Завантажте PDF та скористайтеся командою імпорту сторінки у своєму застосунку. У більшості планерів можна вставити PDF після вибраної сторінки або додати його як новий блокнот і скопіювати сторінку.",
  },
  {
    question: "Чи потрібна платна підписка на застосунок?",
    answer:
      "Сам PDF безкоштовний. Для імпорту або рукописних позначок може знадобитися застосунок для нотаток; його умови та безкоштовні можливості залежать від розробника.",
  },
];
