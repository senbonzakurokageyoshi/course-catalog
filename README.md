# Course Catalog

Семестровый проект по дисциплине **Advanced Web Technologies** (Лабораторная работа №1).

## Что реализовано

- Четыре маршрута: `/`, `/about`, `/courses`, `/courses/[id]`
- Server Components для всех страниц с данными
- Client Component `LikeButton` с локальным `useState` — единственный файл с `'use client'`
- `generateStaticParams` — все страницы курсов пресобираются при билде
- `loading.tsx` — видимое состояние загрузки благодаря задержке 300 мс в mock-данных
- `not-found.tsx` — корректно отображается при переходе на несуществующий курс
- Навигация через `next/link` во всех компонентах
- Tailwind CSS для стилизации

## Запуск

```bash
npm install
npm run dev
```

Открыть [http://localhost:3000](http://localhost:3000).

## Сборка

```bash
npm run build
npm start
```
