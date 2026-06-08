# 💰 Expense Tracker

**Трекер личных расходов** — простое и красивое веб-приложение для учёта финансов. Работает полностью на стороне клиента, данные сохраняются в localStorage.

## 🌟 Возможности

- ✅ Добавление расходов с указанием категории, суммы, даты и описания
- ✅ Автоматический подсчёт общей суммы расходов
- ✅ Статистика по категориям в виде таблицы
- ✅ Удаление записей
- ✅ Сохранение данных в localStorage
- ✅ Красивое пустое состояние, когда расходов нет
- ✅ Адаптивный дизайн для мобильных устройств
- ✅ Анимация волн моря на фоне
- ✅ Плавающие частицы для атмосферы

## 🛠 Используемые технологии

- **HTML5** — семантическая разметка
- **CSS3** — Flexbox, Grid, CSS-переменные, анимации, backdrop-filter
- **Vanilla JavaScript (ES6+)** — чистая логика без фреймворков
- **localStorage** — хранение данных в браузере
- **GitHub Pages** — деплой

## 🚀 Запуск локально

1. Клонируйте репозиторий:

```bash
git clone https://github.com/Ernur-monkey/Expense_tracker.git
```

2. Откройте файл `index.html` в браузере:

```bash
cd Expense_tracker
start index.html
```

Или просто перетащите `index.html` в окно браузера.

## 🌐 Деплой на GitHub Pages

Проект уже задеплоен на GitHub Pages:

👉 **[https://ernur-monkey.github.io/Expense_tracker/](https://ernur-monkey.github.io/Expense_tracker/)**

### Как включить GitHub Pages (если нужно заново):

1. Зайдите в репозиторий на GitHub → **Settings** → **Pages**
2. В разделе **Branch** выберите `main` (или `master`) и `/ (root)`
3. Нажмите **Save**
4. Через 1-2 минуты сайт будет доступен по адресу: `https://ernur-monkey.github.io/Expense_tracker/`

## 📸 Скриншот проекта

![Expense Tracker Screenshot](assets/screenshot.png)

## 📁 Структура проекта

```
expense-tracker/
├── index.html          # Главная страница
├── style.css           # Стили с анимацией волн
├── script.js           # JavaScript логика
├── assets/
│   └── screenshot.png  # Скриншот для README
└── README.md           # Документация
```

## 💾 Работа с localStorage

Данные сохраняются в браузере под ключом `expenses`.

### Формат данных

```json
[
  {
    "id": 17123456789,
    "category": "Еда",
    "amount": 5000,
    "date": "2026-06-08",
    "description": "Пицца"
  },
  {
    "id": 17123456890,
    "category": "Транспорт",
    "amount": 1200,
    "date": "2026-06-08",
    "description": "Такси"
  }
]
```

### Особенности

- `JSON.stringify` при сохранении
- `JSON.parse` при загрузке
- Обработка ошибок через `try/catch`
- При повреждённых данных — пустой список и `console.warn`

## 🧠 Архитектура JavaScript

```javascript
loadExpenses()      // Загрузка из localStorage
saveExpenses()      // Сохранение в localStorage
renderExpenses()    // Отрисовка списка расходов
renderSummary()     // Отрисовка общей суммы
renderCategories()  // Отрисовка статистики по категориям
addExpense()        // Добавление нового расхода
deleteExpense(id)   // Удаление расхода по id
updateAll()         // Полное обновление интерфейса
```

## 🎨 Дизайн

- Современный минималистичный UI
- Стеклянные карточки (glassmorphism) с backdrop-filter
- Анимация волн моря на фоне (3 слоя SVG-волн)
- Плавающие частицы
- Градиентные кнопки и заголовки
- Цветовые индикаторы для каждой категории
- Адаптивность под мобильные устройства
- Плавные переходы и hover-эффекты

## 📄 Лицензия

MIT
