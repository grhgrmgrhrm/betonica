/**
 * Единый источник контактов и реквизитов.
 * ЗАГЛУШКИ: заменить телефоны, мессенджеры и юридические данные
 * перед публикацией сайта.
 */
export const siteConfig = {
  name: 'Бетоника Витебск',
  tagline: 'Алмазное бурение, резка бетона и сложные работы «под ключ»',
  domain: 'https://grhgrmgrhrm.github.io/betonica', // временно GH Pages; позже -> https://betonika-vitebsk.by

  phones: {
    display: '+375 (XX) XXX-XX-XX',
    href: 'tel:+375XXXXXXXXX',
    whatsapp: 'https://wa.me/375XXXXXXXXX',
  },

  messengers: {
    viber: 'https://viber://chat?number=%2B375XXXXXXXXX',
    telegram: 'https://t.me/USERNAME',
    whatsapp: 'https://wa.me/375XXXXXXXXX',
    max: 'https://max.ru/USERNAME',
  },

  // Живой статус в шапке (можно выключить)
  status: {
    enabled: true,
    text: 'Сегодня свободна 1 бригада — возможен выезд в течение 2 часов',
  },

  hours: {
    text: 'Ежедневно с 8:00 до 21:00 (без выходных)',
    opens: '08:00',
    closes: '21:00',
  },

  address: {
    text: 'Витебск, ул. XXX, д. X (уточнить адрес)',
    mapsUrl: 'https://yandex.by/maps/?text=%D0%92%D0%B8%D1%82%D0%B5%D0%B1%D1%81%D0%BA',
  },

  geo: {
    primary: 'Витебск и Витебская область',
    russia: 'а также выезд в регионы России по договорённости',
    cities: [
      'Полоцк', 'Новополоцк', 'Орша', 'Лепель', 'Глубокое', 'Поставы',
      'Бешенковичи', 'Улла', 'Сенно', 'Шарковщина', 'Миоры', 'Докшицы',
    ],
  },

  // Юридические данные — ОБЯЗАТЕЛЬНО заменить перед публикацией (требование РБ для .by)
  legal: {
    entity: 'ИП Иванов Иван Иванович',
    unp: 'УНП 000000000',
    reg: 'Свидетельство о регистрации № XXXXXX от XX.XX.XXXX',
    address: '210000, г. Витебск, ул. XXX, д. X',
  },

  priceNote: 'Минимальный выезд специалиста — от 80 BYN. Точную цену назовём за 5 минут по телефону или фото задачи.',
  firstOrderDiscount: 'Скидка 15% на первый заказ',

  analytics: {
    // ID счётчика Яндекс.Метрики — добавить после регистрации счётчика
    yandexMetrikaId: '',
  },
} as const;

export type SiteConfig = typeof siteConfig;
