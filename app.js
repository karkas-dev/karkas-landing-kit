/* Karkas Landing Kit — interactions, calculator, rotating tagline & Telegram brief */
const toast = (msg) => {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1800);
};

// Scroll progress & sticky nav
const progressBar = document.getElementById("progressBar");
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
  nav.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

// Ambient cursor glow
const glow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  glow.classList.add("on");
  glow.style.transform = `translate(${e.clientX - 280}px, ${e.clientY - 280}px)`;
}, { passive: true });

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Rotating hero phrase
const phrases = ["продающие сайты", "веб-сервисы и CRM", "Telegram-ботов", "AI-ассистентов"];
let pIdx = 0;
const rotator = document.getElementById("rotator");
setInterval(() => {
  rotator.style.opacity = "0";
  setTimeout(() => {
    pIdx = (pIdx + 1) % phrases.length;
    rotator.textContent = phrases[pIdx];
    rotator.style.opacity = "1";
  }, 240);
}, 2800);

// Interactive cost & timeline calculator
let currentSelection = { label: "Лендинг под запуск", price: 30000, days: 5 };
function recalc() {
  let price = currentSelection.price;
  let days = currentSelection.days;
  const extras = [];
  document.querySelectorAll(".check input:checked").forEach((cb) => {
    price += Number(cb.dataset.price);
    days += Number(cb.dataset.days);
    extras.push(cb.dataset.label);
  });
  document.getElementById("calcPrice").textContent = `${price.toLocaleString("ru-RU")} ₽`;
  document.getElementById("calcDays").textContent = `${days} дн.`;
  return { price, days, extras };
}
document.querySelectorAll(".seg__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".seg__btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSelection = {
      label: btn.dataset.label,
      price: Number(btn.dataset.price),
      days: Number(btn.dataset.days),
    };
    recalc();
  });
});
document.querySelectorAll(".check input").forEach((cb) => cb.addEventListener("change", recalc));
recalc();

document.getElementById("applyCalc").addEventListener("click", () => {
  const { price, days, extras } = recalc();
  const msg = document.getElementById("fMsg");
  msg.value =
    `Тип: ${currentSelection.label}\n` +
    (extras.length ? `Опции: ${extras.join(", ")}\n` : "") +
    `Ориентир по калькулятору: ${price.toLocaleString("ru-RU")} ₽ · ${days} дн.`;
  document.getElementById("brief").scrollIntoView({ behavior: "smooth" });
  toast("Расчёт перенесён в бриф");
});

// Telegram brief hook
function formatBrief(data) {
  return `Заявка с Karkas Landing Kit\nИмя: ${data.name}\nКонтакт: ${data.contact}\n\n${data.message || "—"}`;
}
document.getElementById("copyBrief").addEventListener("click", async () => {
  const data = Object.fromEntries(new FormData(document.getElementById("leadForm")).entries());
  await navigator.clipboard.writeText(formatBrief(data));
  toast("Бриф скопирован!");
});
document.getElementById("leadForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const statusEl = document.getElementById("formStatus");
  const data = Object.fromEntries(new FormData(form).entries());
  statusEl.textContent = "ОТПРАВКА...";
  // Для продакшена замените на ваш webhook / Telegram Bot API endpoint
  await new Promise((r) => setTimeout(r, 350));
  statusEl.textContent = `ГОТОВО — ЗАЯВКА ОТ ${data.name.toUpperCase()} СФОРМИРОВАНА (ДЕМО)`;
  toast("Заявка готова к отправке!");
  form.reset();
});
