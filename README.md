<div align="center">
  <img src="assets/cover.svg" alt="Karkas Landing Kit" width="100%" />
</div>

<p align="center">
  <a href="https://karkas-dev.github.io/karkas-landing-kit/"><img src="https://img.shields.io/badge/LIVE_DEMO-karkas--dev.github.io-FF7A2F?style=for-the-badge" alt="Live Demo"></a>
  <a href="https://t.me/ne_dosyp"><img src="https://img.shields.io/badge/Telegram-@ne__dosyp-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram"></a>
</p>

## Архитектурный шаблон продающего лендинга

Собран в фирменной тёмной эстетике **Karkas** (`#0B0C0E` + `#EDEAE4` + один акцент `#FF7A2F`, типографика **Unbounded + Onest + JetBrains Mono**). Никакой сборки — чистые `HTML5`, `CSS3`, `Vanilla JS`.

### Что внутри
- **Ambient Hero** с анимированной сеткой, живым статусом, ротацией заголовков и плёночным зерном
- **Витрина решений** с фирменными обсидиановыми иллюстрациями (`assets/`)
- **Интерактивный калькулятор** стоимости и сроков с переносом расчёта прямо в бриф
- **FAQ-аккордеон** и **4-шаговая схема работы**
- **Бриф-форма** с копированием заявки в буфер и точкой интеграции под Telegram Bot API / webhook

### Структура
```text
├── index.html          # Семантическая разметка всех секций
├── styles.css          # Дизайн-система на CSS-переменных (:root)
├── app.js              # Калькулятор, scroll-reveal, ротатор, бриф
└── assets/             # Обсидиановые визуалы и обложка
```

### Быстрый запуск
Откройте `index.html` в браузере или включите GitHub Pages на ветке `main`.

---
<div align="center">
  <img src="assets/preview.webp" alt="Karkas visual" width="72%" />
  <br />
  <sub>Сделано в <a href="https://karkas-dev.github.io"><b>Karkas</b></a> · <a href="https://t.me/ne_dosyp">@ne_dosyp</a></sub>
</div>
