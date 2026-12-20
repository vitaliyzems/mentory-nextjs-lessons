import { getCourses } from '@/entities/course/api/getCourses';

export const getCourseData = async (
  id: string,
  shouldFail: boolean = false,
) => {
  const timeout = new Promise((resolve) => setTimeout(resolve, 800));
  await timeout;

  if (shouldFail) {
    throw new Error('Failed to fetch course data');
  }

  const courses = await getCourses();

  const course = courses.find((c) => c.id === id);

  return course;
};
