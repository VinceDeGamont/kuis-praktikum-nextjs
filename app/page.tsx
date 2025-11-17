import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Web Koleksi Resep Sederhana</h1>
          <p>
            Temukan dan bagikan resep masakan favoritmu.
          </p>
          <p>
            By Vincen Okta Ramadhan (535240064)
          </p>
          <div className={styles.ctas}>
            <Link href="/resep" className={styles.primary}>
              Lihat Resep
            </Link>
            <Link href="/resep/new" className={styles.secondary}>
              Tambah Resep
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
