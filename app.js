const form = document.getElementById("leadForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  statusEl.textContent = "Отправка...";

  // В продакшене замените на ваш endpoint / Telegram Bot webhook:
  // await fetch("https://your-api.example.com/lead", { method: "POST", body: JSON.stringify(data) });
  await new Promise((r) => setTimeout(r, 400));

  statusEl.textContent = `Спасибо, ${data.name}! Заявка принята (демо-режим).`;
  form.reset();
});
