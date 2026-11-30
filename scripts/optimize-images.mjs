import sharp from 'sharp';
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Исходник логотипа — JPG с белым фоном (assets-src/logo.jpg).
// Обрезаем белые поля, дальше из него делаем все варианты.
const SRC = 'assets-src/logo.jpg';
const logo = sharp(SRC).trim({ threshold: 12 });
const meta = await logo.metadata();
console.log('logo trimmed size:', meta.width, 'x', meta.height);

// 1) Логотип для шапки сайта (webp, белый фон сохраняем)
await sharp(SRC)
  .trim({ threshold: 12 })
  .resize({ width: 520, withoutEnlargement: true })
  .webp({ quality: 90 })
  .toFile('public/logo.webp');
console.log('logo.webp done');

// 2) favicon.png 64×64 — белый фон, логотип по центру
{
  const l = await sharp(SRC).trim({ threshold: 12 }).resize({ width: 52 }).png().toBuffer();
  const lw = (await sharp(l).metadata()).width;
  const lh = (await sharp(l).metadata()).height;
  await sharp({ create: { width: 64, height: 64, channels: 4, background: '#ffffff' } })
    .composite([{ input: l, left: Math.round((64 - lw) / 2), top: Math.round((64 - lh) / 2) }])
    .png()
    .toFile('public/favicon.png');
}
console.log('favicon.png done');

// 3) Квадратные иконки PWA: белый фон, горизонтальный логотип по центру (~72% ширины)
async function makeIcon(size, logoWidth, out, bg = '#ffffff') {
  const l = await sharp(SRC).trim({ threshold: 12 }).resize({ width: logoWidth }).png().toBuffer();
  const { width: lw, height: lh } = await sharp(l).metadata();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: l, left: Math.round((size - lw) / 2), top: Math.round((size - lh) / 2) }])
    .png()
    .toFile(out);
}
await makeIcon(192, 138, 'public/icons/icon-192.png');
await makeIcon(512, 368, 'public/icons/icon-512.png');
await makeIcon(180, 130, 'public/icons/apple-touch-icon.png');
// maskable: логотип уже, безопасная зона ~80%
await makeIcon(512, 300, 'public/icons/icon-maskable-512.png');
console.log('icons done');

// 4) OG-обложка 1200×630: тёмный фон + логотип на белой плашке + текст
{
  const cardW = 560, cardH = 240;
  const logoW = 460;
  const l = await sharp(SRC).trim({ threshold: 12 }).resize({ width: logoW }).png().toBuffer();
  const { width: lw, height: lh } = await sharp(l).metadata();
  const card = await sharp({
    create: { width: cardW, height: cardH, channels: 4, background: '#ffffff' },
  })
    .composite([{ input: l, left: Math.round((cardW - lw) / 2), top: Math.round((cardH - lh) / 2) }])
    .png()
    .toBuffer();

  const textSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="300">
    <text x="0" y="60" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="800" fill="#fb923c">Алмазное бурение и резка бетона</text>
    <text x="0" y="125" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="800" fill="#fb923c">«под ключ» в Витебске</text>
    <text x="0" y="190" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#c3c7d1">Поиск течей · Тепловизор · Георадар · Водолазы</text>
    <text x="0" y="235" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#c3c7d1">Пруды и пляжи · выезд от 80 BYN</text>
  </svg>`;
  const text = await sharp(Buffer.from(textSvg), { density: 150 }).png().toBuffer();

  const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#171a21"/><stop offset="1" stop-color="#2b2f3a"/>
    </linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect width="1200" height="10" fill="#ea580c"/>
  </svg>`;

  await sharp(Buffer.from(bgSvg), { density: 150 })
    .composite([
      { input: card, left: 80, top: 195 },
      { input: text, left: 700, top: 175 },
    ])
    .png()
    .toFile('public/images/og/og-cover.png');
}
console.log('og done');

// 5) Фото работ: если положить jpg/png в assets-src/works/ — сконвертирует в webp
if (existsSync('assets-src/works')) {
  for (const file of readdirSync('assets-src/works')) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const name = file.replace(/\.(jpe?g|png)$/i, '');
    await sharp(join('assets-src/works', file))
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(join('public/images/works', `${name}.webp`));
    console.log(`work: ${name}.webp`);
  }
}
console.log('all done');
