import styles from './page.module.css';
import courses from './data/courses.json';
import Link from 'next/link';

export default function CatalogPage() {
  return (
    <div>
      <p>Здесь показан список доступных курсов.</p>
      <ul className={styles.grid}>
        {courses.map((course) => (
          <Link
            href={`catalog/${course.id}`}
            key={course.id}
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
