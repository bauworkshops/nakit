/**
 * Статические инфоблоки главной (формат близок к будущей коллекции PocketBase).
 */

import { getImageUrl } from '@/lib/pocketbase';

/** Типы файлов поля images в PB */
export type HomeInfoblockImageMimeType =
  | 'image/jpeg'
  | 'image/png'
  | 'image/svg+xml';

/** Вариант изображения для srcset (имена файлов как в PB thumbs / отдельные файлы). */
export interface HomeInfoblockImageVariant {
  filename: string;
  width: number;
  height: number;
  staticSrc?: string;
}

/** Элемент поля images — имя файла как в PB */
export interface HomeInfoblockImage {
  filename: string;
  mimeType: HomeInfoblockImageMimeType;
  /** Соотношение сторон / viewBox (для растра — эталонный кадр; для SVG — viewBox) */
  width: number;
  height: number;
  /** Только для растра: варианты по ширине */
  variants?: HomeInfoblockImageVariant[];
  /** Растровый fallback внутри <object>, если SVG ссылается на внешние файлы (как из PB) */
  fallbackFilename?: string;
  alt: string;
  alt_rus?: string;
  alt_srb?: string;
}

export interface HomeInfoblock {
  id: string;
  order: number;
  alias: string;
  alias_rus?: string;
  alias_srb?: string;
  title: string;
  title_rus?: string;
  title_srb?: string;
  description: string;
  description_rus?: string;
  description_srb?: string;
  link_text: string;
  link_text_rus?: string;
  link_text_srb?: string;
  link_address: string;
  images: HomeInfoblockImage[];
  created?: string;
  updated?: string;
}

/** Имя коллекции в PB (когда появится в pb_schema.json) */
export const HOME_INFOBLOCK_COLLECTION = 'home_infoblocks';

/**
 * Локальное зеркало /api/files/{collection}/{recordId}/{filename}
 * (файлы лежат в public/home_infoblocks/…)
 */
export const HOME_INFOBLOCK_STATIC_FILES_BASE = '/home_infoblocks';

/** Пока данные захардкожены; позже — true и fetch из PB */
export const HOME_INFOBLOCKS_USE_POCKETBASE = false;

/** Инкремент при смене файлов в /public, чтобы сбросить кэш браузера */
export const HOME_INFOBLOCK_ASSET_VERSION = 6;

function withStaticAssetVersion(src: string): string {
  const separator = src.includes('?') ? '&' : '?';
  return `${src}${separator}v=${HOME_INFOBLOCK_ASSET_VERSION}`;
}

export function isHomeInfoblockSvgImage(image: HomeInfoblockImage): boolean {
  return image.mimeType === 'image/svg+xml';
}

/**
 * URL файла инфоблока как после загрузки в PB admin.
 * Статика: public/home_infoblocks/{recordId}/{filename}
 */
export function getHomeInfoblockFileUrl(
  blockId: string,
  filename: string,
  options?: { fromPocketBase?: boolean }
): string {
  const fromPb = options?.fromPocketBase ?? HOME_INFOBLOCKS_USE_POCKETBASE;
  if (fromPb) {
    return getImageUrl(HOME_INFOBLOCK_COLLECTION, blockId, filename);
  }
  return withStaticAssetVersion(
    `${HOME_INFOBLOCK_STATIC_FILES_BASE}/${blockId}/${filename}`
  );
}

export function getHomeInfoblockVariantSrc(
  blockId: string,
  image: HomeInfoblockImage,
  variant: HomeInfoblockImageVariant
): string {
  if (variant.staticSrc) {
    return withStaticAssetVersion(variant.staticSrc);
  }
  return getHomeInfoblockFileUrl(blockId, variant.filename);
}

export function getHomeInfoblockImageSrc(
  blockId: string,
  image: HomeInfoblockImage
): string {
  if (isHomeInfoblockSvgImage(image)) {
    return getHomeInfoblockFileUrl(blockId, image.filename);
  }

  const variants = getHomeInfoblockImageVariants(image);
  const defaultVariant =
    variants.find((v) => v.width === image.width) ??
    variants[Math.floor(variants.length / 2)] ??
    variants[variants.length - 1];
  return getHomeInfoblockVariantSrc(blockId, image, defaultVariant);
}

export function getHomeInfoblockImageVariants(
  image: HomeInfoblockImage
): HomeInfoblockImageVariant[] {
  if (image.variants?.length) {
    return [...image.variants].sort((a, b) => a.width - b.width);
  }
  return [
    {
      filename: image.filename,
      width: image.width,
      height: image.height,
    },
  ];
}

/** Строка srcset для растра (не используется для SVG) */
export function getHomeInfoblockImageSrcSet(
  blockId: string,
  image: HomeInfoblockImage
): string {
  return getHomeInfoblockImageVariants(image)
    .map(
      (v) => `${getHomeInfoblockVariantSrc(blockId, image, v)} ${v.width}w`
    )
    .join(', ');
}

/**
 * Загрузка инфоблоков (имитация PB).
 * Сейчас — статический массив; позже: getFullList + expand файлов.
 */
export async function fetchHomeInfoblocks(): Promise<HomeInfoblock[]> {
  if (HOME_INFOBLOCKS_USE_POCKETBASE) {
    // const records = await pb.collection(HOME_INFOBLOCK_COLLECTION).getFullList<HomeInfoblock>({ sort: 'order' });
    // return records;
  }
  return HOME_INFOBLOCKS;
}

/** Прежний растровый hero с multi-resolution JPG (оставлен для возврата) */
/*
const HOME_HERO_IMAGE_RASTER_LEGACY: HomeInfoblockImage = {
  filename: 'w682.jpg',
  mimeType: 'image/jpeg',
  width: 682,
  height: 906,
  variants: [
    { filename: 'w400.jpg', width: 400, height: 531, staticSrc: '/home-infoblock-hero/w400.jpg' },
    { filename: 'w682.jpg', width: 682, height: 906, staticSrc: '/home-infoblock-hero/w682.jpg' },
    { filename: 'w1024.jpg', width: 1024, height: 1360, staticSrc: '/home-infoblock-hero/w1024.jpg' },
    { filename: 'w1364.jpg', width: 1364, height: 1812, staticSrc: '/home-infoblock-hero/w1364.jpg' },
    { filename: 'w1706.jpg', width: 1706, height: 2266, staticSrc: '/home-infoblock-hero/w1706.jpg' },
    { filename: 'w2048.jpg', width: 2048, height: 2721, staticSrc: '/home-infoblock-hero/w2048.jpg' },
  ],
  alt: 'Jeweler at work',
  alt_rus: 'Ювелир за работой',
  alt_srb: 'Juvelir pri radu',
};
*/

/** Сортированный список блоков главной страницы */
export const HOME_INFOBLOCKS: HomeInfoblock[] = [
  {
    id: 'home-hero-001',
    order: 1,
    alias: 'Independent jewelry atelier',
    alias_rus: 'Независимая ювелирная мастерская',
    alias_srb: 'Nezavisni juvelirski atelje',
    title: 'Jewelry with character. Made by hand.',
    title_rus: 'Украшения с характером. Созданные вручную.',
    title_srb: 'Nakit sa karakterom. Ručno izrađen.',
    description:
      'Author jewelry atelier of natural stones and pearls. Belgrade, Serbia.',
    description_rus:
      'Авторское ателье украшений из натуральных камней и жемчуга. Белград, Сербия.',
    description_srb:
      'Autorski atelje nakita od prirodnih kamena i bisera. Beograd, Srbija.',
    link_text: 'Open catalogue',
    link_text_rus: 'Открыть каталог',
    link_text_srb: 'Otvorite katalog',
    link_address: '/catalogue',
    images: [
      {
        filename: 'bau-jeweler-illustration.svg',
        fallbackFilename: 'bau-jeweler-illustration.png',
        mimeType: 'image/svg+xml' as const,
        width: 682,
        height: 1024,
        alt: 'Jeweler at work',
        alt_rus: 'Ювелир за работой',
        alt_srb: 'Juvelir pri radu',
      },
      // images: [HOME_HERO_IMAGE_RASTER_LEGACY],
    ],
    created: '2026-12-01 00:00:00.000Z',
    updated: '2026-12-12 00:00:00.000Z',
  },
].sort((a, b) => a.order - b.order);