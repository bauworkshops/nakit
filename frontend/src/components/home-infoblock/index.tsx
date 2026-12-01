'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { getLocalizedField } from '@/lib/i18nUtils';
import type { HomeInfoblock as HomeInfoblockData } from '@/lib/homeInfoblocks';
import { InfoblockGallery } from '@/components/infoblock-gallery';
import styles from './index.module.scss';

interface HomeInfoblockProps {
  block: HomeInfoblockData;
}

export function HomeInfoblock({ block }: HomeInfoblockProps) {
  const { language } = useLanguage();

  const alias = getLocalizedField(block, 'alias', language);
  const title = getLocalizedField(block, 'title', language);
  const description = getLocalizedField(block, 'description', language);
  const linkText = getLocalizedField(block, 'link_text', language);

  return (
    <section className={styles.section} aria-labelledby={`infoblock-title-${block.id}`}>
      <div className={styles.galleryColumn}>
        <InfoblockGallery blockId={block.id} images={block.images} />
      </div>
      <div className={styles.contentColumn}>
        <div className={styles.contentInner}>
          {alias && <p className={styles.alias}>{alias}</p>}
          <h1 id={`infoblock-title-${block.id}`} className={styles.title}>
            {title}
          </h1>
          {description && <p className={styles.description}>{description}</p>}
          <Link href={block.link_address} className={styles.link}>
            <span>{linkText}</span>
            <span className={styles.linkIcon} aria-hidden>
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}