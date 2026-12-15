// Единый источник картинок услуг: hero-секции страниц услуг и кружки на главной.
// Файлы лежат в src/assets/images/services/ и оптимизируются Astro при сборке.

export interface ServiceImage {
  src: string;
  alt: string;
}

export const serviceImages: Record<string, ServiceImage> = {
  'almaznoe-burenie': {
    src: '~/assets/images/services/almaznoe-burenie.webp',
    alt: 'Алмазное бурение стены станком с вакуумной присоской и пылеудалением',
  },
  'rezka-i-demontazh': {
    src: '~/assets/images/services/rezka-i-demontazh.webp',
    alt: 'Алмазная резка бетонной стены швонарезной машиной',
  },
  'poisk-kommunikaciy-v-stenah': {
    src: '~/assets/images/services/poisk-kommunikaciy-v-stenah.jpg',
    alt: 'Поиск скрытых коммуникаций и пустот прибором с ноутбуком',
  },
  'poisk-protechek': {
    src: '~/assets/images/services/poisk-protechek.png',
    alt: 'Тепловизионная съёмка дома — жёлто-красные пятна утечек тепла',
  },
  videodiagnostika: {
    src: '~/assets/images/services/videodiagnostika.webp',
    alt: 'Видеоосмотр труб ревизионной камерой',
  },
  'otkachka-vody': {
    src: '~/assets/images/services/otkachka-vody.jpg',
    alt: 'Откачка воды из водоёма мотопомпой по шлангам',
  },
  georadar: {
    src: '~/assets/images/services/georadar.jpg',
    alt: 'Георадар «Зонд-12е» на тележке при обследовании участка',
  },
  'vodolaznye-raboty': {
    src: '~/assets/images/services/vodolaznye-raboty.webp',
    alt: 'Водолаз в снаряжении готов к погружению для подводных работ',
  },
  prudy: {
    src: '~/assets/images/services/prudy.webp',
    alt: 'Очистка и обустройство пруда — берега после обслуживания',
  },
  plyazhi: {
    src: '~/assets/images/services/plyazhi.jpg',
    alt: 'Обустройство пляжа — отсыпка песком береговой линии водоёма',
  },
  fontany: {
    src: '~/assets/images/services/fontany.jpg',
    alt: 'Декоративный водопад из камня, построенный у водоёма',
  },
  'burenie-skvazhin': {
    src: '~/assets/images/services/burenie-skvazhin.webp',
    alt: 'Шнековый бур в скважине — бурение скважины на воду',
  },
};
