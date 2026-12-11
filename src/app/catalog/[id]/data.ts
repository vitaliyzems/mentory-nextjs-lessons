import courses from '../data/courses.json';

export const getCourseData = async (
  id: string,
  shouldFail: boolean = false,
) => {
  const timeout = new Promise((resolve) => setTimeout(resolve, 800));
  await timeout;

  if (shouldFail) {
    throw new Error('Failed to fetch course data');
  }

  const course = courses.find((c) => c.id === id);

  return course;
};
