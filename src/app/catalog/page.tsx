import { getCourses } from '@/entities/course/api/getCourses';
import { CategoryFilter } from './CategoryFilter';
import { CourseList } from './CourseList';
import { isCourseCategory } from '@/entities/course/model/isCourseCategory';
import { Suspense } from 'react';

type CoursesMode = 'empty' | 'invalid' | 'error';

const isCoursesMode = (mode: string | undefined): mode is CoursesMode => {
  return mode === 'empty' || mode === 'invalid' || mode === 'error';
};

interface Props {
  searchParams: Promise<{
    category?: string;
    mode?: string;
  }>;
}

export default function CatalogPage({ searchParams }: Props) {
  return (
    <div>
      <p>Здесь показан список доступных курсов.</p>

      <Suspense fallback={<p>Загружаем каталог...</p>}>
        <CatalogContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function CatalogContent({ searchParams }: Props) {
  const { category, mode } = await searchParams;

  const activeMode = isCoursesMode(mode) ? mode : undefined;

  const courses = await getCourses(activeMode);

  const categoriesList = Array.from(
    new Set(courses.map((course) => course.category)),
  );

  const activeCategory = isCourseCategory(category) ? category : undefined;

  const filteredCourses = courses.filter(
    (course) => !activeCategory || course.category === activeCategory,
  );

  return courses.length === 0 ? (
    <p>Список курсов пуст</p>
  ) : (
    <>
      <CategoryFilter categories={categoriesList} />
      <CourseList courses={filteredCourses} />
    </>
  );
}
