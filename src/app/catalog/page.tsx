import courses from './data/courses.json';
import { CategoryFilter } from './CategoryFilter';
import { CourseList } from './CourseList';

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
      <CourseList courses={filteredCourses} />
    </div>
  );
}
