'use client';

import { Navbar } from '@/components/Navbar';
import { HomeInfoblocksLayout } from '@/components/home-infoblocks-layout';
import styles from './page.module.scss';

export default function Home() {
  return (
    <div className={styles.shell}>
      <Navbar />
      <HomeInfoblocksLayout />
    </div>
  );
}