import { getPermalink } from './utils/permalinks';
import { siteConfig } from './lib/siteConfig';

export const headerData = {
  links: [
    { text: 'Услуги', href: getPermalink('/uslugi') },
    { text: 'Наши работы', href: getPermalink('/#raboty') },
    { text: 'Акции', href: getPermalink('/#akcii') },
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
        { text: 'Наши работы', href: getPermalink('/#raboty') },
        { text: 'Акции', href: getPermalink('/#akcii') },
        { text: 'Частые вопросы', href: getPermalink('/faq') },
        { text: 'Контакты', href: getPermalink('/kontakty') },
      ],
    },
    {
      title: 'География',
      links: siteConfig.geo.cities.slice(0, 6).map((city) => ({
        text: city,
        href: getPermalink('/kontakty'),
      })),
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
