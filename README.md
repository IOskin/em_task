### Установка и запуск

- **1. Установить зависимости**

```bash
npm install
```

- **2. Настроить базу данных**

Создайте базу данных PostgreSQL (по умолчанию используется `user_service` на `localhost:5432`).

Скопируйте файл `.env.example` в `.env` и при необходимости измените значения:

```bash
cp .env.example .env
```

- **3. Применить миграции Prisma**

```bash
npx prisma migrate dev
```

- **4. Собрать и запустить**

```bash
npm run build
npm start
```

- **Запуск в dev-режиме**

```bash
npm run dev
```

Сервер по умолчанию слушает порт из `PORT` (по умолчанию `3000`).

### Переменные окружения (.env)

- **DATABASE_URL**: строка подключения к PostgreSQL, например  
  `postgresql://postgres:password@localhost:5432/user_service`
- **JWT_SECRET**: секретный ключ для подписания JWT
- **JWT_EXPIRES_IN**: время жизни токена, например `7d`
- **PORT**: порт HTTP-сервера, по умолчанию `3000`

### Роуты и примеры запросов

Базовый URL: `http://localhost:3000/api`

- **Документация Swagger**

  - URL: `GET /api/docs`

---

- **Регистрация**  
  `POST /api/auth/register`

  **Body (JSON):**

  ```json
  {
    "fullName": "John Doe",
    "birthDate": "1990-01-01",
    "email": "john@example.com",
    "password": "strong-password",
    "role": "user"
  }
  ```

  **curl:**

  ```bash
  curl -X POST http://localhost:3000/api/auth/register \
    -H "Content-Type: application/json" \
    -d '{
      "fullName": "John Doe",
      "birthDate": "1990-01-01",
      "email": "john@example.com",
      "password": "strong-password",
      "role": "user"
    }'
  ```

---

- **Логин**  
  `POST /api/auth/login`

  **Body (JSON):**

  ```json
  {
    "email": "john@example.com",
    "password": "strong-password"
  }
  ```

  **curl:**

  ```bash
  curl -X POST http://localhost:3000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{
      "email": "john@example.com",
      "password": "strong-password"
    }'
  ```

  В ответе придёт `token` (JWT), который нужно использовать в заголовке `Authorization: Bearer <token>`.

---

- **Получить список пользователей (только admin)**  
  `GET /api/users`

  **curl:**

  ```bash
  curl -X GET http://localhost:3000/api/users \
    -H "Authorization: Bearer <JWT_TOKEN>"
  ```

---

- **Получить пользователя по id (сам пользователь или admin)**  
  `GET /api/users/:id`

  **curl:**

  ```bash
  curl -X GET http://localhost:3000/api/users/<USER_ID> \
    -H "Authorization: Bearer <JWT_TOKEN>"
  ```

---

- **Заблокировать пользователя (сам пользователь или admin)**  
  `PATCH /api/users/:id/block`

  **curl:**

  ```bash
  curl -X PATCH http://localhost:3000/api/users/<USER_ID>/block \
    -H "Authorization: Bearer <JWT_TOKEN>"
  ```




## Структура проекта

```
src/
├── config/          # Конфигурация (env, prisma-клиент)
├── controllers/     # HTTP-контроллеры
├── factories/       # Фабрика DTO-ответов
├── middlewares/     # JWT-аутентификация, обработка ошибок
├── repositories/    # Слой доступа к БД (паттерн Repository)
├── routes/          # Маршруты Express
├── services/        # Бизнес-логика
├── types/           # TypeScript-типы и интерфейсы
└── index.ts         # Точка входа
```

## Установка и запуск

```bash
npm install
cp .env.example .env   # заполнить DATABASE_URL и JWT_SECRET
npx prisma migrate dev --name init
npm run dev
```
