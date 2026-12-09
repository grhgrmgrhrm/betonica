import { getPermalink } from './utils/permalinks';
import { siteConfig } from './lib/siteConfig';
import { regions } from './data/regions';

const home = getPermalink('/');

export const headerData = {
  links: [
    { text: 'Услуги', href: getPermalink('/uslugi') },
    { text: 'Наши работы', href: `${home}#raboty` },
    { text: 'Цены', href: `${home}#akcii` },
    { text: 'Отзывы', href: getPermalink('/otzyvy') },
    { text: 'Вопросы', href: getPermalink('/faq') },
    { text: 'Контакты', href: getPermalink('/kontakty') },
  ],
  actions: [
    {
      text: siteConfig.phones.display,
      href: siteConfig.phones.href,
      icon: 'tabler:phone',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Услуги',
      links: [
        { text: 'Алмазное бурение', href: getPermalink('/uslugi/almaznoe-burenie') },
        { text: 'Резка и демонтаж бетона', href: getPermalink('/uslugi/rezka-i-demontazh') },
        { text: 'Поиск течей и теплопотерь', href: getPermalink('/uslugi/poisk-protechek') },
        { text: 'Все услуги', href: getPermalink('/uslugi') },
      ],
    },
    {
      title: 'Сайт',
      links: [
        { text: 'Наши работы', href: `${home}#raboty` },
        { text: 'Цены', href: `${home}#akcii` },
        { text: 'Отзывы', href: getPermalink('/otzyvy') },
        { text: 'Частые вопросы', href: getPermalink('/faq') },
        { text: 'Контакты', href: getPermalink('/kontakty') },
      ],
    },
    {
      title: 'География',
      links: [
        ...regions.map((r) => ({ text: r.city, href: getPermalink(`/geografiya/${r.slug}`) })),
        { text: 'Все регионы', href: getPermalink('/geografiya') },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'Viber', icon: 'tabler:brand-viber', href: siteConfig.messengers.viber },
    { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: siteConfig.messengers.whatsapp },
    ...(siteConfig.messengers.telegram
      ? [{ ariaLabel: 'Telegram', icon: 'tabler:brand-telegram', href: siteConfig.messengers.telegram }]
      : []),
    { ariaLabel: 'Позвонить', icon: 'tabler:phone', href: siteConfig.phones.href },
  ],
  footNote: [
    [siteConfig.legal.entity, siteConfig.legal.unp, siteConfig.legal.address].filter(Boolean).join(' · '),
    [siteConfig.legal.reg, siteConfig.hours.text].filter(Boolean).join(' · '),
  ]
    .filter(Boolean)
    .join('<br/>'),
};
