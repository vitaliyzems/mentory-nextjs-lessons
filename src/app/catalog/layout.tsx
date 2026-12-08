import styles from './layout.module.css';

export default function CatalogLayout({ children }: LayoutProps<'/catalog'>) {
  return (
    <div className={styles.section}>
      <h1>Каталог курсов</h1>
      {children}
    </div>
  );
}
