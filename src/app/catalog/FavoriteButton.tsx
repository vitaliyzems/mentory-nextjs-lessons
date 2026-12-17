'use client';

import { useState } from 'react';
import styles from './page.module.css';

interface Props {
  id: string;
  title: string;
}

export function FavoriteButton({ id, title }: Props) {
  const [isFavorite, setIsFavorite] = useState(false);

  const favoriteToggle = () => {
    setIsFavorite((prev) => !prev);
  };

  return (
    <>
      <button className={styles.favoriteButton} onClick={favoriteToggle}>
        {isFavorite ? '★ Из избранного' : '☆ В избранное'}
      </button>{' '}
      <span>
        {id} {title}
      </span>
    </>
  );
}
