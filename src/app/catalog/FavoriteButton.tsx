'use client';

import { useState } from 'react';

interface Props {
  id: string;
  title: string;
}

export function FavoriteButton({ id, title }: Props) {
  const [isFavorite, setIsFavorite] = useState(false);

  const favoriteToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    setIsFavorite((prev) => !prev);
  };

  return (
    <>
      <button onClick={favoriteToggle}>{isFavorite ? '★' : '☆'}</button>{' '}
      <span>
        {id} {title}
      </span>
    </>
  );
}
