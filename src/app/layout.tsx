import Link from 'next/link';
import styles from './layout.module.css';
import './globals.css';
import { type Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Каталог курсов',
    template: '%s | Каталог курсов',
  },
  description: 'Образовательные курсы по современным технологиям.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru">
      <body>
        <header className={styles.header}>
          <div className={styles.logo}>
            <Link href="/">Лого</Link>
          </div>
          <nav className={styles.nav}>
            <Link href="/catalog">Каталог курсов</Link>
            <Link href="/about">О нас</Link>
          </nav>
        </header>
        <main className={styles.main}>{children}</main>
      </body>
    </html>
  );
}
