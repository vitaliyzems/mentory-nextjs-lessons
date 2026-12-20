import Link from 'next/link';
import { FavoriteButton } from './FavoriteButton';
import styles from './page.module.css';
import { type ICourse } from '@/entities/course/model/types';

interface Props {
  course: ICourse;
}

export function CourseCard({ course }: Props) {
  return (
    <li className={styles.course}>
      <Link href={`/catalog/${course.id}`} className={styles.courseLink}>
        <h2>{course.title}</h2>
        <p>Категория: {course.category}</p>
        <p>Места: {course.seats}</p>
      </Link>

      <FavoriteButton id={course.id} title={course.title} />
    </li>
  );
}
