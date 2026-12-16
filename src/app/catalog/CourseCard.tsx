import Link from 'next/link';
import { type ICourse } from './data/types';
import { FavoriteButton } from './FavoriteButton';
import styles from './page.module.css';

interface Props {
  course: ICourse;
}

export function CourseCard({ course }: Props) {
  return (
    <Link href={`/catalog/${course.id}`} className={styles.course}>
      <h2>{course.title}</h2>
      <p>Категория: {course.category}</p>
      <p>Места: {course.seats}</p>
      <FavoriteButton id={course.id} title={course.title} />
    </Link>
  );
}
