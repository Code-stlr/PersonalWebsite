# Эхсан Бали · Портфолио разработчика

[English](README.md) · [Қазақша](README.kk.md) · **Русский**

[Открыть сайт](https://callmex.duckdns.org/) · [Контакты](https://callmex.duckdns.org/contact/)

В личном портфолио собраны мои проекты, отдельные учебные работы и интересы. Сайт доступен на русском, казахском и английском языках и поддерживает светлую и тёмную темы. Скульптура из частиц на главной странице создана с помощью Three.js и учитывает системную настройку уменьшения анимации.

![Главная страница портфолио в тёмной теме со скульптурой из частиц Three.js](assets/portfolio-dark.webp)

## Структура проекта

| Каталог | Содержимое |
| --- | --- |
| `frontend/` | React, TypeScript, Vite, Tailwind CSS, Framer Motion и Three.js |
| `backend/` | Сервис FastAPI и тесты для `GET /api/health` |
| `deploy/` | Конфигурация Caddy и systemd для опубликованного сайта |

## Локальный запуск

Понадобятся [Node.js](https://nodejs.org/) 22.12+ (или 20.19+ для ветки 20), Python 3.12+ и [uv](https://docs.astral.sh/uv/getting-started/installation/). В Windows откройте `start.bat`, чтобы запустить оба сервиса и открыть сайт в браузере.

Для ручного запуска откройте два терминала в корне репозитория.

**Фронтенд**

```sh
cd frontend
npm ci
npm run dev
```

**Бэкенд**

```sh
cd backend
uv sync --locked
uv run uvicorn app.main:app --port 8000
```

Откройте [локальный сайт](http://localhost:5173/) или проверьте [состояние API](http://127.0.0.1:8000/api/health).

## Проверка и развёртывание

В каталоге `frontend/` выполните `npm run typecheck` и `npm run build`, а в `backend/` выполните `uv run pytest -q`.

Перед сборкой задайте публичный HTTPS-адрес сайта в `SITE_URL`. Настройте Caddy для раздачи `frontend/dist/` и укажите значения `SITE_DOMAIN`, `SITE_ROOT` и `SITE_API_UPSTREAM` для вашего сервера и API.

## Лицензия и авторство

Код проекта распространяется по [лицензии MIT](LICENSE). Авторы и лицензии скульптур указаны в файлах атрибуции [бюста на главной](frontend/public/bust-attribution.txt) и [Бельведерского торса](frontend/public/belvedere-attribution.txt).
