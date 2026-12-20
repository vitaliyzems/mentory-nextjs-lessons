import { CourseCard } from './CourseCard';
import { type ICourse } from '../../entities/course/model/types';
import styles from './page.module.css';

interface Props {
  courses: ICourse[];
}

export function CourseList({ courses }: Props) {
  return (
    <ul className={styles.grid}>
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </ul>
  );
}
