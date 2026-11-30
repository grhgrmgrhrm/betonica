export type GalleryCategory = 'all' | 'beton' | 'diagnostika' | 'voda';

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
}

// ВНИМАНИЕ: сейчас в галерее стоковые фото (Pexels) — заменить на реальные
// снимки с объектов и прописать подписи «место + задача» по ТЗ.
// Оригиналы — в assets-src/works/, конвертация: `npm run images`.
export const galleryItems: GalleryItem[] = [
  {
    src: '/images/works/burenie-1.webp',
    alt: 'Бурение отверстия в стене',
    caption: 'Алмазное бурение: ровное отверстие под коммуникации',
    category: 'beton',
  },
  {
    src: '/images/works/rezka-1.webp',
    alt: 'Резка бетонного пола дисковой пилой',
    caption: 'Резка бетона без ударов — стена и потолок без трещин',
    category: 'beton',
  },
  {
    src: '/images/works/teplovizor-1.webp',
    alt: 'Тепловизор для поиска протечек',
    caption: 'Поиск протечки и теплопотерь тепловизором — без вскрытия пола',
    category: 'diagnostika',
  },
  {
    src: '/images/works/osmotr-1.webp',
    alt: 'Обследование помещения с прибором',
    caption: 'Видеоосмотр труб и скрытых полостей endоскопом',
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
  { id: 'diagnostika', label: 'Поиск течи, труб и обследование' },
  { id: 'voda', label: 'Водолазы, пруды и пляжи' },
];
