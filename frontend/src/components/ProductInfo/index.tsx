import { CURRENCY_SYMBOL } from '@/lib/constants';
import styles from './index.module.scss';

const LOCALE = 'en-US';

interface ProductInfoProps {
  title: string;
  productType?: string;
  price: number;
  description?: string;
}

export function ProductInfo({ title, productType, price, description }: ProductInfoProps) {
  return (
    <div className={styles.info}>
      <div className={styles.titleBlock}>
        <h1 className={styles.title}>{title}</h1>
        {productType && <p className={styles.productType}>{productType}</p>}
      </div>
      <p className={styles.price}>{price.toLocaleString(LOCALE)} {CURRENCY_SYMBOL}</p>
      {description && (
        <div>
          <p className={styles.description}>{description}</p>
        </div>
      )}
    </div>
  );
}

