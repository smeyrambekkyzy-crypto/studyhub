# StudyHub

Учебный сайт на React и Vite. Страница объединяет описание проекта, услуги, портфолио и контакты.

## Локальный запуск

Из корня репозитория с установленным Node.js и npm выполните

```sh
cd react.project
npm ci
npm run dev
```

Откройте адрес из терминала. Для проверки кода и сборки используйте `npm run lint` и `npm run build` в той же папке.

## Структура

- [App.jsx](react.project/src/App.jsx) собирает страницу из Header, Main и Footer.
- [siteContent.js](react.project/src/data/siteContent.js) хранит тексты и данные разделов.
- [App.css](react.project/src/App.css) задаёт оформление.

Страница отображает локальные данные. Для просмотра не требуется вход в аккаунт.

[Конфигурация GitHub Pages](.github/workflows/deploy.yml) выдаёт заданию публикации права на Pages и запрос OIDC-токена. Это права автоматизации GitHub Actions. Посетители сайта не получают эти учётные данные.

[Все проекты и учебные примеры →](https://github.com/smeyrambekkyzy-crypto/saya)
