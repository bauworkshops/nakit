'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getLocalizedField } from '@/lib/i18nUtils';
import {
  getHomeInfoblockImageSrc,
  getHomeInfoblockImageSrcSet,
  HomeInfoblockImage,
} from '@/lib/homeInfoblocks';
import styles from './index.module.scss';

interface InfoblockGalleryProps {
  blockId: string;
  images: HomeInfoblockImage[];
}

export function InfoblockGallery({ blockId, images }: InfoblockGalleryProps) {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (images.length === 0) {
    return <div className={styles.placeholder} aria-hidden />;
  }

  const current = images[currentIndex];
  const src = getHomeInfoblockImageSrc(blockId, current);
  const srcSet = getHomeInfoblockImageSrcSet(blockId, current);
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
        {/* eslint-disable-next-line @next/next/no-img-element -- свой srcset из подготовленных файлов */}
        <img
          src={src}
          srcSet={srcSet}
          sizes="(max-width: 900px) calc(100vw - 32px), calc((100vw - 88px) / 2)"
          alt={alt}
          width={current.width}
          height={current.height}
          className={styles.image}
          decoding="async"
          fetchPriority={currentIndex === 0 ? 'high' : 'auto'}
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