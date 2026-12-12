'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { type ChangeEvent } from 'react';

export function CategoryFilter({ categories }: { categories: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get('category');

  let selectedCategory;

  if (!currentCategory || !categories.includes(currentCategory)) {
    selectedCategory = 'all';
  } else {
    selectedCategory = currentCategory;
  }

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());

    if (e.target.value === 'all') {
      params.delete('category');
    } else {
      params.set('category', e.target.value);
    }

    const queryString = params.toString();
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname;

    router.push(newUrl, { scroll: false });
  };

  return (
    <label>
      Категория:
      <select value={selectedCategory} onChange={handleChange}>
        <option value={'all'}>Показать все</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}
