import { useEffect, useRef, useState } from "react";
import { Calculator, ChevronDown, ContactRound, NotebookPen, Tags } from "lucide-react";

const links = [
  { label: "Тарифи", href: "#packages", icon: Tags },
  { label: "Прорахунок", href: "#calculation", icon: Calculator },
  { label: "Контакти", href: "#contacts", icon: ContactRound },
  { label: "Цифрові блокноти", href: "/notebooks", icon: NotebookPen },
];

export default function QuickNavigation() {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return <nav ref={container} aria-label="Навігація сайтом" className="relative shrink-0">
    <button ref={trigger} type="button" aria-expanded={open} aria-controls="quick-navigation-links"
      onClick={() => setOpen(!open)}
      className="flex min-h-11 items-center gap-1 rounded-xl border border-white/30 bg-purple-900/50 px-3 font-semibold text-white hover:bg-purple-900/70 focus-visible:outline-2 focus-visible:outline-white">
      Меню <ChevronDown size={17} aria-hidden="true" className={open ? "rotate-180" : ""} />
    </button>
    {open && <div id="quick-navigation-links"
      className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-purple-200 bg-purple-950 p-2 text-white shadow-xl">
      {links.map(({ label, href, icon: Icon }) => <a key={href} href={href} onClick={() => setOpen(false)}
        className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white">
        <Icon size={19} className="shrink-0 text-purple-200" aria-hidden="true" />{label}
      </a>)}
    </div>}
  </nav>;
}
