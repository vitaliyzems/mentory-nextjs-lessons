# Урок 05. Server и Client Components

## О проекте

Учебный проект на Next.js, демонстрирующий взаимодействие Server Components и Client Components, передачу данных между ними и организацию клиентской интерактивности.

## Архитектура компонентов

```text
RootLayout (Server)
└── CatalogLayout (Server)
    └── CatalogPage (Server)
        ├── CategoryFilter (Client)
        └── CourseList (Server)
            └── CourseCard (Server)
                ├── Link
                └── FavoriteButton (Client)
```

### Разделение Server и Client Components

**Server Components** используются для получения и обработки данных, формирования структуры страниц и отображения содержимого. В проекте к ним относятся RootLayout, CatalogLayout, CatalogPage, CourseList и CourseCard.

**Client Components** используются там, где необходима интерактивность браузера: обработчики событий и управление состоянием с помощью React Hooks. В проекте это CategoryFilter и FavoriteButton.

Директива `'use client'` размещена непосредственно в компонентах, которым необходима клиентская функциональность. Родительские компоненты остаются серверными, что позволяет минимизировать клиентскую часть приложения.

### Передача данных

Через границу Server/Client передаются сериализуемые свойства `id` и `title`. Обычные серверные функции через props не передаются. Обработчики событий и состояние избранного реализованы непосредственно внутри FavoriteButton.

## Проверка Production

Сборка проекта:

```bash
npm run build
```

Запуск production-версии:

```bash
npm run start -- --hostname 127.0.0.1
```

Проверяемые сценарии:

- Прямое открытие страницы `/catalog`.
- Переход в каталог через компонент Link.
- Переключение избранного с помощью мыши.
- Переключение избранного с помощью клавиатуры.

### Демонстрация

[Посмотреть скринкаст проверки](./docs/lesson-05-demo.mov)
