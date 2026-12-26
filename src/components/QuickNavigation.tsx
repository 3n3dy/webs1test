import { useState } from "react";
import { Calculator, ContactRound, Menu, NotebookPen, Tags, X } from "lucide-react";

const links = [
  { label: "Тарифи", href: "#packages", icon: Tags },
  { label: "Прорахунок", href: "#calculation", icon: Calculator },
  { label: "Контакти", href: "#contacts", icon: ContactRound },
  { label: "Цифрові блокноти", href: "/notebooks", icon: NotebookPen },
];

export default function QuickNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Швидка навігація" className="fixed right-0 top-1/2 z-40 -translate-y-1/2">
      <button
        type="button"
        aria-label={open ? "Закрити навігацію" : "Відкрити навігацію"}
        aria-expanded={open}
        aria-controls="quick-navigation-links"
        onClick={() => setOpen(!open)}
        className="ml-auto flex h-12 w-12 items-center justify-center rounded-l-2xl border border-purple-300/60 bg-purple-800 text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 lg:hidden"
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <div
        id="quick-navigation-links"
        className={`${open ? "flex" : "hidden"} mt-2 flex-col gap-1 rounded-l-2xl border border-purple-200/60 bg-purple-950/95 p-2 text-white shadow-xl backdrop-blur-md lg:mt-0 lg:flex`}
      >
        {links.map(({ label, href, icon: Icon }) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
          >
            <Icon size={19} className="shrink-0 text-purple-200" aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
