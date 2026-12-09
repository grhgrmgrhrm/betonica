export type GalleryCategory = 'all' | 'beton' | 'diagnostika' | 'voda';

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
}

// Подписи по ТЗ: «место + задача и результат» в 2 строки.
// Оригиналы — в assets-src/works/, конвертация в WebP — scripts/optimize-images.mjs.
// TODO: заменить оставшиеся стоковые фото (diagnostika, voda) на реальные с объектов.
export const galleryItems: GalleryItem[] = [
  {
    src: '/images/works/sverlenie-1.webp',
    alt: 'Алмазное бурение ряда отверстий в бетонной стене',
    caption: 'Витебск. Пробурили ряд отверстий в монолитной стене под коммуникации — ровно, без трещин и сколов',
    category: 'beton',
  },
  {
    src: '/images/works/burenie-3.webp',
    alt: 'Бурение отверстий под ограждения в бетоне',
    caption: 'Витебск. Бурение под ограждения — установка крепится строго вертикально, отверстия в одну линию',
    category: 'beton',
  },
  {
    src: '/images/works/sverlenie-3.webp',
    alt: 'Алмазная коронка в процессе бурения бетона',
    caption: 'Алмазное бурение железобетона: профессиональная коронка идёт через арматуру без ударов',
    category: 'beton',
  },
  {
    src: '/images/works/sverlenie-2.webp',
    alt: 'Процесс алмазного бурения на объекте',
    caption: 'Витебск. Бурение на стройке — работаем с водосбором, объект остаётся чистым',
    category: 'beton',
  },
  {
    src: '/images/works/sverlenie-4.webp',
    alt: 'Бурение проёма в плите на зимнем объекте',
    caption: 'Зимний объект. Бурим проём в плите пакетом отверстий двумя установками — работаем в любую погоду',
    category: 'beton',
  },
  {
    src: '/images/works/rezka-2.webp',
    alt: 'Бурение проёма в монолитной стене пакетом отверстий',
    caption: 'Проём в монолитной стене методом алмазного бурения — пакет отверстий без ударов и трещин',
    category: 'beton',
  },
  {
    src: '/images/works/teplovizor-2.webp',
    alt: 'Тепловизионная съёмка дома — жёлто-красные пятна утечек тепла',
    caption: 'Поиск протечки и теплопотерь тепловизором — без вскрытия пола',
    category: 'diagnostika',
  },
  {
    src: '/images/works/osmotr-2.webp',
    alt: 'Видеоосмотр труб ревизионной камерой',
    caption: 'Видеоосмотр труб и скрытых полостей эндоскопом',
    category: 'diagnostika',
  },
  {
    src: '/images/works/vodolaz-1.webp',
    alt: 'Водолазные работы на водоёме',
    caption: 'Водолазные и подводные работы: обследование и очистка дна',
    category: 'voda',
  },
  {
    src: '/images/works/prud-1.webp',
    alt: 'Очистка берега водоёма',
    caption: 'Очистка пруда и берега «под ключ»',
    category: 'voda',
  },
];

export const galleryTabs: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'Все работы' },
  { id: 'beton', label: 'Бетон: бурение и резка' },
  { id: 'diagnostika', label: 'Поиск течи и обследование' },
  { id: 'voda', label: 'Водолазы, пруды и пляжи' },
];
