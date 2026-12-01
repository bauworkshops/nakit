'use client';

import { HOME_INFOBLOCKS } from '@/lib/homeInfoblocks';
import { HomeInfoblock } from '@/components/home-infoblock';
import styles from './index.module.scss';

export function HomeInfoblocksLayout() {
  return (
    <main className={styles.stack}>
      {HOME_INFOBLOCKS.map((block) => (
        <HomeInfoblock key={block.id} block={block} />
      ))}
    </main>
  );
}