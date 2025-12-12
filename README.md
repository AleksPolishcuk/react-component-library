# React Component Library

Компонентна бібліотека, створена з використанням React, TypeScript та Storybook.

## 📦 Компоненти

### 1. Input Component

Смарт-компонент вводу з підтримкою:

- Різних типів (text, password, number, email)
- Перемикання видимості пароля
- Кнопки очищення
- Валідації та відображення помилок
- Повна сумісність з react-hook-form

### 2. Toast Component

Компонент сповіщень:

- Автоматичне закриття
- 4 типи: success, error, warning, info
- Анімації з Framer Motion
- Можливість закриття вручну

### 3. SidebarMenu Component

Бічне меню з вкладеною структурою:

- Слайд-анімація
- Розгортання/згортання підменю
- Закриття по кліку на оверлей
- Підтримка кількох рівнів вкладеності

## 🚀 Початок роботи

### Встановлення

\`\`\`bash

# Клонування репозиторію

git clone <repo-url>
cd react-component-library

# Встановлення залежностей

npm install

# Запуск Storybook

npm run storybook

# Запуск додатку

npm run dev
\`\`\`

### Команди

- \`npm run dev\` - запуск додатку
- \`npm run storybook\` - запуск Storybook
- \`npm run build\` - збірка додатку
- \`npm run build-storybook\` - збірка Storybook
- \`npm run lint\` - перевірка коду
- \`npm run format\` - форматування коду

## 📸 Скріншоти компонентів

### Input Component

![Input Default State](public/screenshots/input-default.png)
_Звичайний інпут з плейсхолдером_

![Input Password](public/screenshots/input-password.png)
_Поле пароля з перемикачем видимості_

![Input Clearable](public/screenshots/input-clearable.png)
_Інпут з кнопкою очищення_

### Toast Component

![Toast Success](public/screenshots/toast-success.png)
_Сповіщення про успіх_

![Toast Error](public/screenshots/toast-error.png)
_Сповіщення про помилку_

![Multiple Toasts](public/screenshots/toast-multiple.png)
_Декілька сповіщень_

### SidebarMenu Component

![Sidebar Closed](public/screenshots/sidebar-closed.png)
_Кнопка відкриття меню_

![Sidebar Open](public/screenshots/sidebar-open.png)
_Відкрите бічне меню_

![Sidebar Nested](public/screenshots/sidebar-nested.png)
_Меню з розгорнутим підменю_

### Storybook Interface

![Storybook UI](public/screenshots/storybook-ui.png)
_Інтерфейс Storybook з компонентами_

![React Hook Form Demo](public/screenshots/form-demo.png)
_Демо інтеграції з React Hook Form_

## 🛠 Технології

- **React 18** - бібліотека для побудови UI
- **TypeScript** - типобезпека
- **Vite** - збірка та дев-сервер
- **Storybook 7** - документація компонентів
- **Framer Motion** - анімації
- **React Hook Form** - управління формами
- **CSS Modules** - ізольовані стилі
- **ESLint + Prettier** - якість коду

## 📁 Структура проекту

\`\`\`
src/
├── components/ # Компоненти бібліотеки
│ ├── Input/ # Input компонент
│ ├── Toast/ # Toast компонент
│ ├── SidebarMenu/ # SidebarMenu компонент
│ └── index.ts # Barrel експорт
├── stories/ # Storybook stories
├── App.tsx # Демо-додаток
├── main.tsx # Точка входу
└── index.css # Глобальні стилі
\`\`\`

## 🎯 Особливості реалізації

✅ **TypeScript** - повна типізація всіх компонентів  
✅ **Адаптивний дизайн** - компоненти працюють на всіх пристроях  
✅ **Доступність (a11y)** - aria-атрибути, семантична розмітка  
✅ **Анімації** - плавні переходи з Framer Motion  
✅ **Модульність** - кожен компонент ізольований  
✅ **Документація** - детальні stories для кожного компонента  
✅ **Інтеграція** - підтримка React Hook Form

## 👨‍💻 Розробка нових компонентів

1. Створіть папку в \`src/components/ComponentName/\`
2. Реалізуйте компонент з TypeScript
3. Додайте CSS модулі
4. Створіть \`.stories.tsx\` для документації
5. Додайте експорт в \`src/components/index.ts\`

## 🧪 Тестування

Компоненти можна тестувати через Storybook:
\`\`\`bash
npm run storybook
\`\`\`

Або через демо-додаток:
\`\`\`bash
npm run dev
\`\`\`

## 📄 Ліцензія

MIT License - дивіться LICENSE файл
