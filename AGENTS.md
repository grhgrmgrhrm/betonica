# betonica — сайт услуг по бетону и диагностике (Витебск)

Статический сайт на Astro (каркас AstroWind 1.0.0-beta.66, Astro 7 + Tailwind v4).
Прод: https://grhgrmgrhrm.github.io/betonica/ — деплой GitHub Actions на push в `main`.

## Команды

```bash
npm run dev      # локальная разработка, http://localhost:4321/
npm run build    # прод-сборка в dist/
npm run preview  # просмотр собранной версии
npm run check    # astro check + eslint + prettier
npm run fix      # eslint --fix + prettier -w
npm run images   # scripts/optimize-images.mjs
```

Node >= 22.22.3 (в Actions используется 24). Зависимости — строго `npm ci` по lockfile.

## Ключевые точки

- `src/lib/siteConfig.ts` — единственный источник контактов: телефон, мессенджеры (Viber/WhatsApp/Telegram), ИП/УНП, email, ID Яндекс.Метрики (пустой = аналитика неактивна)
- `src/lib/serviceImages.ts` — картинки услуг (slug → src + alt): hero-секции страниц услуг + кружки на главной. Файлы в `src/assets/images/services/`
- `src/content/services/*.md` — 11 услуг, поля: order (порядок кружков), category, cta, related
- `src/data/gallery.ts` — галерея «Наши работы», фото в `public/images/works/`
- Кастомные компоненты: `src/components/betonica/` (ServiceCircles, GalleryTabs, MobileBar, SchemaOrg, Metrika)
- Контент материалов заказчика: `C:\Users\grhgrmgrhrm\Desktop\betonica\` (docx + txt-выгрузка)

## Стиль кружков услуг

Взят из проекта georazvedka (`C:\Users\grhgrmgrhrm\work\github\georazvedka`): круглое фото
150×150 с белым кольцом (border 6px) и тенью, без карточек. Сетка: до 380px — 1 колонка
по центру, 380–767px — 2, от 768px — 3.
