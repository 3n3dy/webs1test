import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

type FeedbackStatus = "idle" | "sending" | "sent" | "error" | "email";

export default function FeedbackForm() {
  const [status, setStatus] = useState<FeedbackStatus>("idle");
  const [emailLink, setEmailLink] = useState("mailto:hello@zvychaika.com");

  const submitFeedback = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const message = String(formData.get("message") ?? "").trim();
    const contact = String(formData.get("contact") ?? "").trim();
    const website = String(formData.get("website") ?? "");

    if (!message || website) return;

    setStatus("sending");
    try {
      const response = await fetch("/api/notebooks/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, contact, website }),
      });

      if (!response.ok) {
        const body = ["Відгук про цифрові блокноти", "", message, "", `Контакт: ${contact || "не вказано"}`].join("\n");
        setEmailLink(`mailto:hello@zvychaika.com?subject=${encodeURIComponent("Відгук про цифрові блокноти")}&body=${encodeURIComponent(body)}`);
        setStatus("email");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      const body = ["Відгук про цифрові блокноти", "", message, "", `Контакт: ${contact || "не вказано"}`].join("\n");
      setEmailLink(`mailto:hello@zvychaika.com?subject=${encodeURIComponent("Відгук про цифрові блокноти")}&body=${encodeURIComponent(body)}`);
      setStatus("email");
    }
  };

  return (
    <form onSubmit={submitFeedback} className="rounded-[2rem] bg-white p-6 shadow-xl sm:p-9">
      <label htmlFor="notebook-feedback" className="block text-sm font-semibold text-slate-800">
        Ваші враження або ідея нового шаблону <span aria-hidden="true">*</span>
      </label>
      <textarea
        id="notebook-feedback"
        name="message"
        required
        maxLength={2000}
        rows={5}
        className="mt-2 w-full resize-y rounded-2xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
        placeholder="Чого вам бракувало? Що було зручно або що можна покращити?"
      />

      <label htmlFor="notebook-contact" className="mt-5 block text-sm font-semibold text-slate-800">
        Telegram або email <span className="font-normal text-slate-500">(необов’язково)</span>
      </label>
      <input
        id="notebook-contact"
        name="contact"
        type="text"
        maxLength={200}
        autoComplete="email"
        className="mt-2 min-h-12 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
        placeholder="@username або name@example.com"
      />

      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="notebook-website">Не заповнюйте це поле</label>
        <input id="notebook-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-purple-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 disabled:cursor-wait disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "sending" ? "Надсилаємо…" : "Надіслати відгук"}
      </button>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        Надсилаючи форму, ви передаєте відповідь і вказаний контакт власниці проєкту для опрацювання відгуку. Контакт можна не залишати. Деталі — у <a className="underline decoration-purple-400 underline-offset-2 hover:text-purple-800" href="/privacy">політиці конфіденційності</a>.
      </p>
      <p className="mt-3 min-h-6 text-sm" aria-live="polite" role="status">
        {status === "sent" && <span className="text-emerald-700">Дякуємо! Ваш відгук надіслано.</span>}
        {status === "email" && (
          <span className="text-slate-700">
            Автоматичне надсилання зараз недоступне. Ваш текст збережено у формі.{" "}
            <a className="underline" href={emailLink}>Відкрити готовий лист на hello@zvychaika.com</a>.
          </span>
        )}
        {status === "error" && (
          <span className="text-red-700">
            Не вдалося надіслати відгук. Спробуйте пізніше або напишіть на{" "}
            <a className="underline" href="mailto:hello@zvychaika.com">hello@zvychaika.com</a>.
          </span>
        )}
      </p>
    </form>
  );
}
