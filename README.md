# ПродажOFF - Корпоративный SPA-сайт

Современный одностраничный веб-сайт для компании ПродажOFF, занимающейся оптово-розничными поставками товаров из Китая.

## Технологический стек

- **React 19+** с TypeScript 5.9+
- **Vite 7+** как сборщик и dev-сервер
- **React Router DOM 7+** для роутинга
- **Framer Motion 12+** для анимаций
- **React Hook Form 7+** + **Yup 1.7+** для работы с формами
- **Lucide React** для иконок
- **EmailJS** для отправки форм

## Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка для production
npm run build

# Превью production сборки
npm run preview

# Проверка кода линтером
npm run lint
```

## Настройка EmailJS

Для работы формы обратной связи необходимо настроить EmailJS:

1. Создайте аккаунт на [EmailJS](https://www.emailjs.com/)
2. Создайте сервис и шаблон
3. Создайте файл `.env` в корне проекта:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Структура проекта

```
src/
├── components/     # Компоненты приложения
│   ├── Layout/    # Header, Footer, Layout
│   ├── UI/        # Базовые UI-компоненты
│   ├── Sections/  # Секции страниц
│   └── Forms/     # Компоненты форм
├── pages/         # Страницы приложения
├── data/          # Статические данные
├── styles/        # Глобальные стили
└── utils/         # Утилиты
```

## Особенности

- ✅ Полностью типизированный TypeScript код
- ✅ Адаптивный дизайн (mobile-first)
- ✅ Lazy loading страниц для оптимизации
- ✅ Code splitting для уменьшения bundle size
- ✅ Плавные анимации через Framer Motion
- ✅ Валидация форм через React Hook Form + Yup
- ✅ SEO оптимизация (robots.txt, sitemap.xml)
- ✅ Семантическая HTML разметка

## Цветовая схема

- **Черный** (#000000) - основной фон
- **Красный** (#dc2626) - акцентный цвет
- **Белый** (#ffffff) - текст

## Лицензия

© 2024 ПродажOFF. Все права защищены.
