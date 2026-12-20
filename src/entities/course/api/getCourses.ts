import 'server-only';
import { courseApiUrl } from '../../../shared/config';
import { validateCourses } from '../model/validation';

type CoursesMode = 'empty' | 'invalid' | 'error';

export const getCourses = async (mode?: CoursesMode) => {
  const params = new URLSearchParams();

  if (mode) {
    params.set('mode', mode);
  }

  const query = params.size ? `?${params}` : '';

  const response = await fetch(`${courseApiUrl}/courses${query}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch courses: ${response.status}`);
  }

  const data: unknown = await response.json();

  const validationResult = validateCourses(data);

  if (!validationResult.success) {
    throw new Error(
      `${validationResult.error.path}: ${validationResult.error.message}`,
    );
  }

  return validationResult.data;
};
