import styles from './page.module.css';
import courses from './data/courses.json';
import Link from 'next/link';
import { CategoryFilter } from './CategoryFilter';

interface Props {
  searchParams: Promise<{
    category?: string;
  }>;
}

export const instant = false;

export default async function CatalogPage({ searchParams }: Props) {
  const { category } = await searchParams;

  const categoriesList = Array.from(
    new Set(courses.map((course) => course.category)),
  );

  const isValidCategory = categoriesList.includes(category ?? '');

  const activeCategory = isValidCategory ? category : undefined;

  const filteredCourses = courses.filter(
    (course) => !activeCategory || course.category === activeCategory,
  );

  return (
    <div>
      <p>Здесь показан список доступных курсов.</p>
      <CategoryFilter categories={categoriesList} />
      <ul className={styles.grid}>
        {filteredCourses.map((course) => (
          <Link
            key={course.id}
            href={`/catalog/${course.id}`}
            className={styles.course}
          >
            <h2>{course.title}</h2>
            <p>Категория: {course.category}</p>
            <p>Места: {course.seats}</p>
          </Link>
        ))}
      </ul>
    </div>
  );
}
