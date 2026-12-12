'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getLocalizedField } from '@/lib/i18nUtils';
import {
  getHomeInfoblockFileUrl,
  getHomeInfoblockImageSrc,
  getHomeInfoblockImageSrcSet,
  isHomeInfoblockSvgImage,
  type HomeInfoblockImage,
} from '@/lib/homeInfoblocks';
import styles from './index.module.scss';

interface InfoblockGalleryProps {
  blockId: string;
  images: HomeInfoblockImage[];
}

interface InfoblockGalleryImageProps {
  blockId: string;
  image: HomeInfoblockImage;
  alt: string;
  isPriority: boolean;
}

/** SVG с PB/статики: один URL, масштабирование через CSS (без srcset) */
function InfoblockSvgImage({
  blockId,
  image,
  alt,
  isPriority,
}: InfoblockGalleryImageProps) {
  const src = getHomeInfoblockFileUrl(blockId, image.filename);
  const fallbackSrc = image.fallbackFilename
    ? getHomeInfoblockFileUrl(blockId, image.fallbackFilename)
    : undefined;

  return (
    // object — SVG из PB может ссылаться на вложенные файлы; <img> их не отрисует
    <object
      type="image/svg+xml"
      data={src}
      className={styles.image}
      role="img"
      aria-label={alt}
      tabIndex={-1}
    >
      {fallbackSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fallbackSrc}
          alt={alt}
          width={image.width}
          height={image.height}
          className={styles.image}
          decoding="async"
          fetchPriority={isPriority ? 'high' : 'auto'}
        />
      )}
    </object>
  );
}

/** Растр с подготовленными вариантами ширины (legacy) */
/*
function InfoblockRasterImage({
  blockId,
  image,
  alt,
  isPriority,
}: InfoblockGalleryImageProps) {
  const src = getHomeInfoblockImageSrc(blockId, image);
  const srcSet = getHomeInfoblockImageSrcSet(blockId, image);

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes="(max-width: 900px) calc(100vw - 32px), calc((100vw - 88px) / 2)"
      alt={alt}
      width={image.width}
      height={image.height}
      className={styles.image}
      decoding="async"
      fetchPriority={isPriority ? 'high' : 'auto'}
    />
  );
}
*/

function InfoblockGalleryImage(props: InfoblockGalleryImageProps) {
  if (isHomeInfoblockSvgImage(props.image)) {
    return <InfoblockSvgImage {...props} />;
  }

  const { blockId, image, alt, isPriority } = props;
  const src = getHomeInfoblockImageSrc(blockId, image);
  const srcSet = getHomeInfoblockImageSrcSet(blockId, image);

  return (
    // eslint-disable-next-line @next/next/no-img-element -- свой srcset из подготовленных файлов
    <img
      src={src}
      srcSet={srcSet}
      sizes="(max-width: 900px) calc(100vw - 32px), calc((100vw - 88px) / 2)"
      alt={alt}
      width={image.width}
      height={image.height}
      className={styles.image}
      decoding="async"
      fetchPriority={isPriority ? 'high' : 'auto'}
    />
  );
}

export function InfoblockGallery({ blockId, images }: InfoblockGalleryProps) {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (images.length === 0) {
    return <div className={styles.placeholder} aria-hidden />;
  }

  const current = images[currentIndex];
  const alt = getLocalizedField(current, 'alt', language);
  const showCarousel = images.length > 1;

  const goPrev = () => {
    setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const goNext = () => {
    setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className={styles.gallery}>
      <div className={styles.imageFrame}>
        <InfoblockGalleryImage
          blockId={blockId}
          image={current}
          alt={alt}
          isPriority={currentIndex === 0}
        />
        {showCarousel && (
          <>
            <button
              type="button"
              className={`${styles.navButton} ${styles.navPrev}`}
              onClick={goPrev}
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              type="button"
              className={`${styles.navButton} ${styles.navNext}`}
              onClick={goNext}
              aria-label="Next image"
            >
              ›
            </button>
            <div className={styles.dots} role="tablist" aria-label="Gallery images">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentIndex}
                  className={`${styles.dot} ${idx === currentIndex ? styles.dotActive : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}