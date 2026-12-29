// Add this function to the existing site's Apps Script project.
// In its existing doPost, after parsing the JSON, dispatch notebook_feedback
// to handleNotebookFeedback_(data) before the consultation/survey logic.
function handleNotebookFeedback_(data) {
  const reply = (ok) => ContentService
    .createTextOutput(JSON.stringify({ ok: ok, type: "notebook_feedback" }))
    .setMimeType(ContentService.MimeType.JSON);
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const contact = typeof data.contact === "string" ? data.contact.trim() : "";
  if (!message || message.length > 2000 || contact.length > 200) return reply(false);

  try {
    MailApp.sendEmail({
      to: "hello@zvychaika.com",
      subject: "Відгук про цифрові блокноти",
      body: ["Новий відгук про цифрові блокноти", "", message, "",
        "Контакт: " + (contact || "не вказано")].join("\n")
    });
    return reply(true);
  } catch (error) {
    console.error("Notebook feedback email failed");
    return reply(false);
  }
}
